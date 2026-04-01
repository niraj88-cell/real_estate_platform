import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Home, 
  User, 
  Heart, 
  Bed, 
  Waves, 
  Ruler, 
  MapPin, 
  DollarSign, 
  X 
} from 'lucide-react';

interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  imageUrl?: string;
}

interface Favorite {
  id: string;
  propertyId: string;
  property: Property;
}

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface DashboardPageProps {
  token: string;
  onLogout: () => void;
}

export function DashboardPage({ token, onLogout }: DashboardPageProps) {
  const [user, setUser] = useState<User | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchProperties = async () => {
    try {
      const response = await axios.get('/api/properties');
      setProperties(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch properties');
    }
  };

  const fetchFavorites = async () => {
    try {
      const response = await axios.get('/api/favorites', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFavorites(response.data);

      const decoded = JSON.parse(atob(token.split('.')[1]));
      setUser(decoded);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch favorites');
    }
  };

  useEffect(() => {
    fetchProperties();
    fetchFavorites();
  }, [token]);

  const addFavorite = async (propertyId: string) => {
    setLoading(true);
    try {
      await axios.post('/api/favorites', { propertyId }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await fetchFavorites();
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to add favorite');
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (propertyId: string) => {
    setLoading(true);
    try {
      await axios.delete(`/api/favorites/${propertyId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await fetchFavorites();
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to remove favorite');
    } finally {
      setLoading(false);
    }
  };

  const isFavorited = (propertyId: string) => {
    return favorites.some((fav) => fav.propertyId === propertyId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Home className="w-8 h-8 text-indigo-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Real Estate Portal</h1>
              {user && (
                <p className="text-gray-600 text-sm mt-1 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Welcome, <span className="font-semibold">{user.name}</span> ({user.role})
                </p>
              )}
            </div>
          </div>
          <button
            onClick={onLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition font-medium"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Properties section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Home className="w-6 h-6 text-indigo-600" />
              <h2 className="text-xl font-bold text-gray-900">Available Properties</h2>
            </div>

            <div className="grid gap-6">
              {properties.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No properties available</p>
              ) : (
                properties.map((property) => (
                  <div
                    key={property.id}
                    className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
                  >
                    <div className="flex">
                      {property.imageUrl && (
                        <img
                          src={property.imageUrl}
                          alt={property.title}
                          className="w-32 h-32 object-cover"
                        />
                      )}
                      <div className="flex-1 p-4">
                        <h3 className="text-lg font-semibold text-gray-900">{property.title}</h3>
                        <p className="text-gray-600 text-sm mb-2 flex items-center gap-1">
                          <MapPin className="text-red-600" size={16} /> {property.location}
                        </p>
                        <p className="text-gray-700 text-sm mb-3">{property.description}</p>

                        <div className="flex flex-wrap gap-4 mb-3 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <DollarSign className="text-green-600" size={16} />${property.price.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Bed className="text-blue-600" size={16} />{property.bedrooms} bed
                          </span>
                          <span className="flex items-center gap-1">
                            <Waves className="text-blue-600" size={16} />{property.bathrooms} bath
                          </span>
                          <span className="flex items-center gap-1">
                            <Ruler className="text-purple-600" size={16} />{property.squareFeet.toLocaleString()} sqft
                          </span>
                        </div>

                        <button
                          onClick={() => isFavorited(property.id) ? removeFavorite(property.id) : addFavorite(property.id)}
                          disabled={loading}
                          className={`px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
                            isFavorited(property.id)
                              ? 'bg-red-100 text-red-600 hover:bg-red-200'
                              : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                          } disabled:opacity-50`}
                        >
                          {isFavorited(property.id) ? (
                            <>
                              <Heart className="w-4 h-4 fill-current" /> Remove from Favorites
                            </>
                          ) : (
                            <>
                              <Heart className="w-4 h-4" /> Add to Favorites
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Favorites sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-4">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-6 h-6 text-red-600 fill-current" />
                <h2 className="text-xl font-bold text-gray-900">
                  My Favorites ({favorites.length})
                </h2>
              </div>

              {favorites.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No favorites yet</p>
              ) : (
                <div className="space-y-4">
                  {favorites.map((favorite) => (
                    <div
                      key={favorite.id}
                      className="border border-gray-200 rounded-lg p-3 hover:border-red-300 transition"
                    >
                      <h4 className="font-semibold text-gray-900 text-sm">{favorite.property.title}</h4>
                      <p className="text-gray-600 text-xs mb-2">{favorite.property.location}</p>
                      <p className="text-red-600 font-semibold text-sm mb-3">
                        ${favorite.property.price.toLocaleString()}
                      </p>
                      <button
                        onClick={() => removeFavorite(favorite.propertyId)}
                        disabled={loading}
                        className="w-full bg-red-50 text-red-600 hover:bg-red-100 px-2 py-1 rounded text-xs font-medium transition disabled:opacity-50 flex items-center justify-center gap-1"
                      >
                        <X className="w-4 h-4" /> Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}