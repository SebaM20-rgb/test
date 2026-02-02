import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { GeneratedContent } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';

const History = () => {
  const [contents, setContents] = useState<GeneratedContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      const response = await api.getContent(50, 0);
      setContents(response.contents);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this content?')) {
      return;
    }

    try {
      await api.deleteContent(id);
      setContents(contents.filter(c => c.id !== id));
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to delete content');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Content History</h1>
            <p className="mt-2 text-sm text-gray-600">
              View and manage your generated content
            </p>
          </div>
          <Link
            to="/generate"
            className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-md"
          >
            Generate New
          </Link>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {contents.length === 0 ? (
          <div className="bg-white shadow sm:rounded-lg p-8 text-center">
            <p className="text-gray-500">No content generated yet.</p>
            <Link
              to="/generate"
              className="mt-4 inline-block text-primary-600 hover:text-primary-700 font-medium"
            >
              Create your first content →
            </Link>
          </div>
        ) : (
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200">
              {contents.map((content) => (
                <li key={content.id}>
                  <div className="px-4 py-4 sm:px-6 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-medium text-gray-900 truncate">
                          {content.title || 'Untitled'}
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          {new Date(content.created_at).toLocaleDateString()} at{' '}
                          {new Date(content.created_at).toLocaleTimeString()}
                        </p>
                        {content.content_type && (
                          <span className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                            {content.content_type}
                          </span>
                        )}
                        <p className="mt-2 text-sm text-gray-700 line-clamp-2">
                          {content.content}
                        </p>
                      </div>
                      <div className="ml-4 flex-shrink-0 flex space-x-2">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(content.content);
                            alert('Content copied to clipboard!');
                          }}
                          className="text-primary-600 hover:text-primary-900 text-sm font-medium"
                        >
                          Copy
                        </button>
                        <button
                          onClick={() => handleDelete(content.id)}
                          className="text-red-600 hover:text-red-900 text-sm font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
