import { Linking } from 'react-native';
import { request, authenticated, getAccessToken, BASE_API, WEB_APP_URL } from './client';
import {
  ApiEnvelope,
  DestinationRecord,
  RuleRegulation,
  UploadedFileData,
} from './types';
import {
  SeasonVariant,
  TourPackageDetail,
  TourPackageSummary,
  Review,
  PersonPricing,
} from '../types';
import CONTACTS from '../config/contacts.json';
import { getTrackedVisitorId } from './visitors';

export const OFFICIAL_WHATSAPP = CONTACTS.whatsapp[0]?.number || '';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function getTourWebUrl(slug: string): string {
  return `${WEB_APP_URL}/${encodeURIComponent(slug)}`;
}

function textValue(value: any): string {
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  if (!value || typeof value !== 'object') return '';

  for (const key of ['text', 'title', 'name', 'label', 'description', 'value']) {
    const text = textValue(value[key]);
    if (text) return text;
  }

  return Array.isArray(value.items)
    ? value.items.map(textValue).filter(Boolean).join('\n')
    : '';
}

function imageValue(value: any): string {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return '';
  return String(value.url || value.src || value.image || value.image_url || value.imageUrl || '');
}

function listValue(value: any): any[] {
  if (Array.isArray(value)) return value;
  return Array.isArray(value?.items) ? value.items : [];
}

function unwrapVariantDetail(payload: any): any {
  const data = payload?.data ?? payload ?? {};
  return data?.variant || data?.details || data?.tour_detail || data?.tour_details || data;
}

function durationValue(value: unknown, source: unknown, suffix: string): number {
  const values = Array.isArray(value) ? value : [value];
  for (const candidate of values) {
    const number = Number(candidate);
    if (candidate != null && candidate !== '' && Number.isFinite(number) && number > 0) return number;
  }
  const unit = suffix === 'D' ? '(?:days?|d)' : '(?:nights?|n)';
  const match = textValue(source).match(new RegExp(`(\\d+)\\s*${unit}\\b`, 'i'));
  return match ? Number(match[1]) : 0;
}

function regulationValue(value: unknown): string[] | string | null {
  if (value == null) return null;
  if (Array.isArray(value)) return value.map(textValue).filter(Boolean);
  if (typeof value === 'object' && Array.isArray((value as { items?: unknown }).items)) {
    return ((value as { items: unknown[] }).items).map(textValue).filter(Boolean);
  }
  return textValue(value);
}

function formatVariant(v: any, i = 0): SeasonVariant {
  const realId = v.variant_id || v.id;
  const variantSlug = v.slug || v.variant_slug || '';
  const price = v.selling_price ?? v.price ?? v.starting_price ?? v.list_price ?? 0;
  const route = listValue(v.route);
  const itinerary = listValue(v.itinerary);
  const routeNights = route.reduce((total, stop) => total + (Number(stop?.nights) || 0), 0);
  const durationSource = v.duration || v.travel_duration;
  const durationDays = durationValue([v.duration_days, v.duration_day, v.travel_duration_day], durationSource, 'D')
    || itinerary.length
    || (routeNights ? routeNights + 1 : 0);
  const durationNights = durationValue([v.duration_nights, v.duration_night, v.travel_duration_night], durationSource, 'N')
    || routeNights
    || Math.max(itinerary.length - 1, 0);
  const personPricingByKey = new Map<string, PersonPricing>();
  listValue(v.person_pricing)
    .map((row: any) => ({
      persons: Number(row?.persons) || 1,
      occupancy_type: textValue(row?.occupancy_type) || 'Double/Twin/Triple sharing',
      list_price: Number(row?.list_price) || 0,
      selling_price: Number(row?.selling_price) || 0,
      list_price_usd: Number(row?.list_price_usd) || 0,
      selling_price_usd: Number(row?.selling_price_usd) || 0,
    }))
    .filter(row => row.list_price > 0 || row.selling_price > 0 || row.list_price_usd > 0 || row.selling_price_usd > 0)
    .forEach(row => personPricingByKey.set(`${row.persons}-${row.occupancy_type}`, row));
  const personPricing = [...personPricingByKey.values()]
    .sort((left, right) => left.persons - right.persons);
  const resolvedPrice = Number(price || 0);
  const resolvedListPrice = Number(v.list_price ?? 0) || 0;
  const resolvedSellingPrice = Number(v.selling_price ?? resolvedPrice) || 0;
  const hasSeatInfo = v.available_seats != null || v.seats != null;
  const availableSeats = Number(v.available_seats ?? v.seats ?? 0);
  if (personPricing.length === 0 && resolvedSellingPrice > 0) {
    personPricing.push({
      persons: 1,
      occupancy_type: textValue(v.occupancy_type) || 'Double/Twin/Triple sharing',
      list_price: resolvedListPrice,
      selling_price: resolvedSellingPrice,
      list_price_usd: 0,
      selling_price_usd: 0,
    });
  }
  return {
    id: realId || `variant-${i}`,
    key: variantSlug,
    display_order: i,
    variant_code: variantSlug,
    name: textValue(v.name || v.season_name),
    badge: textValue(v.badge),
    season_type: textValue(v.season_type),
    season_name: textValue(v.season_name),
    cover_image: v.banner?.image || v.cover_image || '',
    image_alt: v.banner?.image_alt || v.image_alt || '',
    banner_video: v.banner?.video || v.banner_video || '',
    video_alt: v.banner?.video_alt || v.video_alt || '',
    valid_from: v.valid_from || '',
    valid_to: v.valid_to || '',
    duration: textValue(durationSource) || (
      durationDays || durationNights ? `${durationNights}N | ${durationDays}D` : ''
    ),
    duration_days: durationDays,
    duration_nights: durationNights,
    price: resolvedSellingPrice,
    occupancy_type: textValue(v.occupancy_type) || 'Twin sharing',
    pricing_basis: textValue(v.pricing_basis) || 'Per person',
    list_price: resolvedListPrice,
    selling_price: resolvedSellingPrice,
    person_pricing: personPricing,
    currency: textValue(v.currency) || 'INR',
    starting_price: Number(price || 0),
    seats: availableSeats,
    availability: v.availability || (
      hasSeatInfo ? (availableSeats > 0 ? 'AVAILABLE' : 'SOLD_OUT') : 'AVAILABLE'
    ),
    is_active: true,
    is_default: i === 0,
    route: route.map((x: any) => ({
      id: String(x.id || ''),
      place: textValue(x.city) || textValue(x.place),
      nights: Number(x.nights || 0),
    })),
    highlights: listValue(v.highlights).map((highlight: any, index: number) => {
      const photos = [
        ...(Array.isArray(highlight?.photos) ? highlight.photos : []),
        ...(Array.isArray(highlight?.images) ? highlight.images : []),
        ...(Array.isArray(highlight?.pictures) ? highlight.pictures : []),
      ];
      return {
        id: String(highlight?.id || index),
        title: textValue(highlight?.title || highlight?.text || highlight),
        description: textValue(highlight?.description || highlight?.subtitle),
        image: imageValue(highlight?.image || photos[0]),
      };
    }),
    dates: listValue(v.departure_dates || v.dates).map((x: any) => ({
      id: String(x.id || ''),
      date: x.departure_date || x.date || '',
      departure_date: x.departure_date || x.date || '',
      return_date: x.return_date || '',
      total_seats: x.total_seats != null ? Number(x.total_seats) : undefined,
      available_seats: x.available_seats != null ? Number(x.available_seats) : undefined,
    })),
    gallery: listValue(v.gallery).filter((x: any) => Boolean(x?.url)).map((x: any) => ({
      id: String(x.id || ''),
      photoId: x.url || '',
      url: x.url,
      alt: x.alt,
      type: x.type,
      display_order: x.display_order,
    })),
    itinerary: itinerary.map((x: any) => ({
      id: String(x.id || ''),
      day: String(x.day || ''),
      title: textValue(x.title),
      description: textValue(x.description),
    })),
    inclusions: listValue(v.inclusions).map(textValue).filter(Boolean),
    exclusions: listValue(v.exclusions).map(textValue).filter(Boolean),
    brochure_url: v.brochure_url || '',
    faqs: listValue(v.faqs)
      .filter((faq: any) => faq?.question && faq?.answer)
      .map((faq: any) => ({
        id: faq.id ? String(faq.id) : undefined,
        question: textValue(faq.question),
        answer: textValue(faq.answer),
      })),
    travel_memories: listValue(v.travel_memories)
      .filter((memory: any) => Boolean(memory?.url))
      .map((memory: any) => ({
        id: String(memory.id || ''),
        photoId: memory.url,
        url: memory.url,
        alt: textValue(memory.alt),
        caption: textValue(memory.caption),
        type: memory.type,
      })),
  };
}

function formatSummary(x: any): TourPackageSummary {
  const packageSlug = x.slug || x.tour_slug || x.package_slug || '';
  const defaultVariant = x.default_variant || {};
  const sellingPrice = Number(
    x.selling_price
      ?? x.starting_price
      ?? x.price
      ?? defaultVariant.selling_price
      ?? defaultVariant.starting_price
      ?? defaultVariant.price
      ?? 0,
  );
  const listPrice = Number(x.list_price ?? defaultVariant.list_price ?? 0);
  const durationSource = x.duration || defaultVariant.duration;
  const packageRoute = listValue(x.route || defaultVariant.route);
  const packageItinerary = listValue(x.itinerary || defaultVariant.itinerary);
  const routeNights = packageRoute.reduce((total, stop) => total + (Number(stop?.nights) || 0), 0);
  const durationDays = durationValue(
    [x.duration_days, x.duration_day, x.travel_duration_day, defaultVariant.duration_days, defaultVariant.duration_day],
    durationSource,
    'D',
  ) || packageItinerary.length || (routeNights ? routeNights + 1 : 0);
  const durationNights = durationValue(
    [x.duration_nights, x.duration_night, x.travel_duration_night, defaultVariant.duration_nights, defaultVariant.duration_night],
    durationSource,
    'N',
  ) || routeNights || Math.max(packageItinerary.length - 1, 0);
  return {
    ...x,
    tour_code: textValue(x.tour_code) || textValue(x.code),
    slug: packageSlug,
    title: textValue(x.title),
    destination: textValue(x.destination_name) || textValue(x.destination),
    description: textValue(x.description),
    variant_count: Number(x.variant_count || 0),
    starting_price: sellingPrice,
    selling_price: sellingPrice,
    list_price: listPrice,
    currency: textValue(x.currency || defaultVariant.currency) || 'INR',
    duration_days: durationDays,
    duration_nights: durationNights,
    duration: textValue(durationSource) || `${durationNights}N | ${durationDays}D`,
    cover_image: x.cover_image || x.banner?.image || '',
    image_alt: x.banner?.image_alt || x.image_alt || '',
    banner_video: x.banner_video || x.banner?.video || '',
    video_alt: x.banner?.video_alt || x.video_alt || '',
    season_name: x.season_name || '',
    is_featured: Boolean(x.is_featured || x.featured),
    is_active: x.is_active !== false,
    is_wishlist: Boolean(x.is_wishlist),
  };
}

export async function fetchTourPackages(
  page = 1,
  pageSize = 10,
  sortBy = 'created_at',
  sortOrder = 'desc',
  filters: {
    destination?: string;
    type?: string;
    season?: string;
    is_featured?: boolean;
    badge?: string;
    min_price?: number;
    max_price?: number;
    search?: string;
  } = {}
): Promise<TourPackageSummary[]> {
  const params = new URLSearchParams({
    page: String(page),
    page_size: String(pageSize),
    sort_by: sortBy,
    sort_order: sortOrder,
  });
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') params.set(key, String(value));
  });
  const r = await request<ApiEnvelope<any[]>>(`/api/v1/tour-packages?${params.toString()}`);
  return (Array.isArray(r.data) ? r.data : []).map(formatSummary);
}

export async function fetchRecommendedTourPackages(
  currentSlug: string,
  limit = 6
): Promise<TourPackageSummary[]> {
  const params = new URLSearchParams({
    current_slug: currentSlug,
    limit: String(limit),
  });
  const visitorId = await getTrackedVisitorId();
  if (visitorId && UUID_PATTERN.test(visitorId)) {
    params.set('visitor_id', visitorId);
  }

  const response = await request<ApiEnvelope<any[]>>(
    `/api/v1/tour-packages/recommendations?${params.toString()}`
  );
  if (!Array.isArray(response.data)) {
    throw new Error('The tour recommendations response was invalid.');
  }
  return response.data.map(formatSummary);
}

export async function fetchDestinations(
  page = 1,
  pageSize = 20
): Promise<DestinationRecord[]> {
  const params = new URLSearchParams({
    page: String(page),
    page_size: String(pageSize),
  });
  const response = await request<ApiEnvelope<DestinationRecord[]>>(
    `/api/v1/destinations?${params.toString()}`
  );
  return Array.isArray(response.data) ? response.data : [];
}

export async function fetchRulesRegulations(
  type: 'dom' | 'int'
): Promise<RuleRegulation[]> {
  const params = new URLSearchParams({ type });
  const response = await request<ApiEnvelope<RuleRegulation[]>>(
    `/api/v1/rules-regulations?${params.toString()}`
  );
  const rules = Array.isArray(response.data)
    ? response.data
    : listValue(response.data);
  return rules
    .filter(rule => rule?.is_active !== false)
    .map(rule => ({
      ...rule,
      id: String(rule.id || ''),
      rule_title: textValue(rule.rule_title),
      regulations: regulationValue(rule.regulations),
    }));
}

export async function fetchAllDestinations(pageSize = 100): Promise<DestinationRecord[]> {
  const destinations: DestinationRecord[] = [];
  let page = 1;

  while (true) {
    const params = new URLSearchParams({ page: String(page), page_size: String(pageSize) });
    const response = await request<ApiEnvelope<DestinationRecord[]>>(
      `/api/v1/destinations?${params.toString()}`
    );
    const items = Array.isArray(response.data) ? response.data : [];
    if (!items.length) break;
    destinations.push(...items);

    const pagination = response.pagination as { current_page?: number; total_pages?: number; has_next?: boolean } | undefined;
    const totalPages = Number(pagination?.total_pages || 0);
    if (totalPages ? page >= totalPages : pagination?.has_next === false || items.length < pageSize) break;
    page += 1;
  }

  return destinations;
}

export async function fetchTourPackageVariants(
  tourSlug: string,
  page = 1,
  pageSize = 10
): Promise<{ variants: SeasonVariant[]; pagination?: any }> {
  if (!tourSlug || UUID_PATTERN.test(tourSlug)) {
    throw new Error('A tour slug is required to load package variants');
  }
  const r = await request<ApiEnvelope<any[]>>(
    `/api/v1/tour-packages/${encodeURIComponent(tourSlug)}/variants?page=${page}&page_size=${pageSize}`
  );
  return {
    variants: listValue(r.data).map(formatVariant),
    pagination: (r as any).pagination,
  };
}

export async function fetchTourDetail(
  slug: string,
  initialTour?: TourPackageSummary | null
): Promise<TourPackageDetail> {
  let d: any;
  if (initialTour) {
    d = formatSummary({ ...initialTour, id: initialTour.id, slug: initialTour.slug || slug });
  } else {
    // The end-user API exposes package lists and variant details, not a
    // singular /tour-packages/{slug} route.
    const r = await request<ApiEnvelope<any[]>>(
      `/api/v1/tour-packages?page=1&page_size=100&search=${encodeURIComponent(slug)}`
    );
    const items = Array.isArray(r.data) ? r.data : [];
    d = items.map(formatSummary).find(item => item.slug === slug) || items.map(formatSummary)[0];
    if (!d) throw new Error('Tour package was not found');
  }
  const packageSlug = d.slug || d.tour_slug || d.package_slug || slug;
  const embeddedVariants = [d.default_variant, ...(d.other_variants || [])].filter(Boolean);
  let seasons = embeddedVariants.map(formatVariant);
  if (!seasons.length || Number(d.variant_count || 0) > seasons.length) {
    const listedVariants = await fetchTourPackageVariants(packageSlug, 1, 100).catch(() => null);
    if (listedVariants?.variants?.length) seasons = listedVariants.variants;
  }
  const defaultVariant = embeddedVariants.find(v => v.is_default) || embeddedVariants[0];
  const defaultSeason = seasons.find(v => v.is_default) || seasons[0];
  const defaultVariantKey = defaultVariant?.slug || defaultVariant?.variant_slug
    || defaultSeason?.key || defaultSeason?.id;
  if (defaultVariantKey) {
    const detailedDefault = await fetchTourVariant(packageSlug, defaultVariantKey, seasons).catch(() => null);
    if (detailedDefault?.variant) {
      const responseVariants = listValue(detailedDefault.other_variants).map(formatVariant);
      if (responseVariants.length > 0) {
        seasons = [detailedDefault.variant, ...responseVariants.filter(v => v.key !== detailedDefault.variant.key)];
      } else {
        seasons = seasons.map(item => (
          item.id === detailedDefault.variant.id || item.key === detailedDefault.variant.key
            ? detailedDefault.variant
            : item
        ));
      }
    }
  }
  return {
    ...d,
    title: textValue(d.title),
    destination: textValue(d.destination_name) || textValue(d.destination),
    is_featured: Boolean(d.is_featured),
    is_active: d.is_active !== false,
    seasons,
    reviews: listValue(d.reviews).map((review: any) => ({
      ...review,
      name: textValue(review.name) || textValue(review.reviewer_by) || 'Verified Traveler',
      reviewer_by: textValue(review.reviewer_by),
      review: textValue(review.review),
      is_verified: true,
      review_gallery: listValue(review.review_gallery).map((item: any) => ({
        id: item.id,
        url: item.url,
        alt: item.alt,
        type: item.type,
        photoId: item.url,
      })),
    })),
  };
}

export async function fetchTourVariant(slug: string, variantSlug: string, listedVariants?: SeasonVariant[]) {
  const variants = listedVariants ? { variants: listedVariants } : { variants: [] as SeasonVariant[] };
  const listedVariant = variants.variants.find(v => v.id === variantSlug || v.key === variantSlug);
  const resolvedVariantSlug = listedVariant?.key || variantSlug || '';
  if (!slug || UUID_PATTERN.test(slug) || !resolvedVariantSlug) {
    throw new Error('Tour and variant slugs are required to load tour details');
  }
  const r = await request<ApiEnvelope<any>>(
    `/api/v1/tour-packages/${encodeURIComponent(slug)}/variants/${encodeURIComponent(resolvedVariantSlug)}/details`
  );
  const detail = unwrapVariantDetail(r);
  if (!detail) throw new Error('Tour variant was not found');
  return {
    variant: formatVariant({ ...listedVariant, ...detail }),
    details: detail,
    other_variants: listValue(r.data?.other_variants || detail?.other_variants).length > 0
      ? listValue(r.data?.other_variants || detail?.other_variants)
      : variants.variants.filter(v => v.id !== listedVariant?.id),
  };
}

export async function fetchPackageReviews(
  slug: string,
  page = 1,
  pageSize = 10
): Promise<{ reviews: Review[]; pagination?: any }> {
  try {
    const r = await request<ApiEnvelope<any>>(
      `/api/v1/reviews/package/${encodeURIComponent(slug)}?page=${page}&page_size=${pageSize}`
    );
    const items = listValue(r.data);
    const reviews: Review[] = items.map((review: any) => ({
      id: review.id,
      review_code: review.review_code || '',
      name: textValue(review.name) || textValue(review.reviewer_by) || 'Verified Traveler',
      rating: Number(review.rating || 5),
      review: textValue(review.review),
      is_verified: Boolean(review.is_verified ?? true),
      is_published: Boolean(review.is_published ?? true),
      reviewer_by: textValue(review.reviewer_by),
      reviewer_pic: review.reviewer_pic,
      review_gallery: listValue(review.review_gallery).map((item: any) => ({
        id: item.id || item.url,
        url: item.url,
        alt: item.alt,
        type: item.type,
        photoId: item.url,
      })),
      created_at: review.created_at || new Date().toISOString(),
    }));
    return { reviews, pagination: (r as any).pagination };
  } catch {
    return { reviews: [] };
  }
}

export async function fetchReviewEligibility(
  slug: string
): Promise<{ can_review: boolean; has_reviewed: boolean; review?: any } | null> {
  try {
    const r = await authenticated<
      ApiEnvelope<{ package_id: string; can_review: boolean; has_reviewed: boolean; review?: any }>
    >(`/api/v1/reviews/eligibility/${encodeURIComponent(slug)}`);
    return r.data || null;
  } catch {
    return null;
  }
}

export async function submitReviewApi(payload: {
  package_id: string;
  rating: number;
  review: string;
  review_gallery?: any[];
}): Promise<ApiEnvelope<unknown>> {
  return authenticated<ApiEnvelope<unknown>>('/api/v1/reviews', {
    method: 'POST',
    body: JSON.stringify({ ...payload, review_gallery: payload.review_gallery || [] }),
  });
}

export async function updateReviewApi(
  reviewId: string,
  payload: {
    rating?: number;
    review?: string;
    review_gallery?: any[];
  }
): Promise<ApiEnvelope<unknown>> {
  return authenticated<ApiEnvelope<unknown>>(`/api/v1/reviews/${encodeURIComponent(reviewId)}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function deleteReviewApi(reviewId: string): Promise<ApiEnvelope<unknown>> {
  return authenticated<ApiEnvelope<unknown>>(`/api/v1/reviews/${encodeURIComponent(reviewId)}`, {
    method: 'DELETE',
  });
}

export async function uploadFileApi(
  file: { uri: string; name?: string; type?: string } | FormData | any,
  signal?: AbortSignal
): Promise<ApiEnvelope<UploadedFileData>> {
  const token = await getAccessToken();
  let body: any;

  if (file instanceof FormData) {
    body = file;
  } else if (file && typeof file === 'object' && file.uri) {
    const formData = new FormData();
    const uri = file.uri;
    const filename = file.name || uri.split('/').pop() || 'upload_file';
    let mimeType = file.type;
    if (!mimeType) {
      const ext = filename.split('.').pop()?.toLowerCase();
      if (ext === 'jpg' || ext === 'jpeg') mimeType = 'image/jpeg';
      else if (ext === 'png') mimeType = 'image/png';
      else if (ext === 'gif') mimeType = 'image/gif';
      else if (ext === 'webp') mimeType = 'image/webp';
      else if (ext === 'mp4') mimeType = 'video/mp4';
      else if (ext === 'pdf') mimeType = 'application/pdf';
      else if (ext === 'doc') mimeType = 'application/msword';
      else if (ext === 'docx') mimeType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      else mimeType = 'application/octet-stream';
    }
    formData.append('file', {
      uri,
      name: filename,
      type: mimeType,
    } as any);
    body = formData;
  } else {
    body = file;
  }

  const res = await fetch(`${BASE_API}/api/v1/public/files/upload`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body,
    signal,
  });

  const resBody = await res.json().catch(() => ({}));
  if (!res.ok || resBody?.success === false) {
    throw new Error(resBody?.message || `File upload failed (${res.status})`);
  }
  return resBody as ApiEnvelope<UploadedFileData>;
}

export function openWhatsAppChat(text: string, phone = OFFICIAL_WHATSAPP) {
  const encoded = encodeURIComponent(text);
  const app = `whatsapp://send?phone=${phone}&text=${encoded}`;
  Linking.canOpenURL(app)
    .then(ok => Linking.openURL(ok ? app : `https://wa.me/${phone}?text=${encoded}`))
    .catch(() => Linking.openURL(`https://wa.me/${phone}?text=${encoded}`));
}
