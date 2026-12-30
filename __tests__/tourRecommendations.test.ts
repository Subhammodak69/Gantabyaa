import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchRecommendedTourPackages } from '../src/api/tours';

const VISITOR_SERVER_ID_KEY = '@gantabyaa/visitor_server_id';

describe('tour recommendations API', () => {
  afterEach(async () => {
    jest.restoreAllMocks();
    await AsyncStorage.removeItem(VISITOR_SERVER_ID_KEY);
  });

  test('includes visitor and current tour context and formats returned packages', async () => {
    const visitorId = '550e8400-e29b-41d4-a716-446655440000';
    await AsyncStorage.setItem(VISITOR_SERVER_ID_KEY, visitorId);
    const fetchSpy = jest.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        data: [{
          id: 'recommended-trip-id',
          slug: 'recommended-trip',
          tour_code: 'TP-1',
          title: 'Recommended Trip',
          destination_name: 'Himachal',
          type: 'DOMESTIC',
          duration: '4N | 5D',
          banner: { image: 'https://cdn.example.com/recommended.jpg' },
          selling_price: 2299,
        }],
      }),
    } as Response);

    const recommendations = await fetchRecommendedTourPackages('current-trip', 3);
    const requestedUrl = new URL(fetchSpy.mock.calls[0][0] as string);

    expect(requestedUrl.pathname).toBe('/api/v1/tour-packages/recommendations');
    expect(requestedUrl.searchParams.get('visitor_id')).toBe(visitorId);
    expect(requestedUrl.searchParams.get('current_slug')).toBe('current-trip');
    expect(requestedUrl.searchParams.get('limit')).toBe('3');
    expect(recommendations[0]).toMatchObject({
      slug: 'recommended-trip',
      destination: 'Himachal',
      duration: '4N | 5D',
      cover_image: 'https://cdn.example.com/recommended.jpg',
      starting_price: 2299,
    });
  });
});
