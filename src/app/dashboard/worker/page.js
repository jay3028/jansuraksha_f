/**
 * Worker Dashboard
 */
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import api from '@/services/api';

export default function WorkerDashboard() {
  const [worker, setWorker] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadWorkerProfile();
  }, []);

  const loadWorkerProfile = async () => {
    try {
      const data = await api.getMyWorker();
      setWorker(data);
    } catch (err) {
      setError(err.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      suspended: 'bg-red-100 text-red-800',
      blacklisted: 'bg-red-100 text-red-800',
      pending: 'bg-yellow-100 text-yellow-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={['worker']}>
        <Layout title="My Profile">
          <div className="text-center py-12">Loading...</div>
        </Layout>
      </ProtectedRoute>
    );
  }

  if (error) {
    return (
      <ProtectedRoute allowedRoles={['worker']}>
        <Layout title="My Profile">
          <div className="bg-red-50 p-4 rounded-md">
            <p className="text-red-800">{error}</p>
          </div>
        </Layout>
      </ProtectedRoute>
    );
  }

  if (!worker) {
    return (
      <ProtectedRoute allowedRoles={['worker']}>
        <Layout title="My Profile">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Complete Your Profile</h2>
            <p className="text-gray-600 mb-4">
              You need to onboard as a worker to access your profile.
            </p>
            <Link
              href="/workers/onboard"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Onboard Now
            </Link>
          </div>
        </Layout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['worker']}>
      <Layout title="My Profile">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{worker.name}</h2>
                <p className="text-sm text-gray-600 mt-1">Universal Agent ID: {worker.universal_agent_id}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(worker.status)}`}>
                {worker.status.toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Profile Information</h3>
                <dl className="space-y-2">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Mobile</dt>
                    <dd className="text-sm text-gray-900">{worker.mobile}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Risk Score</dt>
                    <dd className="text-sm text-gray-900">{worker.risk_score}/100</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Police Verification</dt>
                    <dd className="text-sm text-gray-900">{worker.police_verification_status}</dd>
                  </div>
                  {worker.police_verification_expiry && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500">Verification Expiry</dt>
                      <dd className="text-sm text-gray-900">
                        {new Date(worker.police_verification_expiry).toLocaleDateString()}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">QR Code</h3>
                {worker.qr_code_url && (
                  <div className="flex flex-col items-center">
                    <img
                      src={worker.qr_code_url}
                      alt="QR Code"
                      className="w-48 h-48 border-2 border-gray-300 rounded"
                    />
                    <p className="mt-2 text-xs text-gray-500">
                      Show this QR code to customers for verification
                    </p>
                  </div>
                )}
              </div>
            </div>

            {worker.providers && worker.providers.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-4">Associated Providers</h3>
                <div className="space-y-2">
                  {worker.providers.map((provider) => (
                    <div key={provider.id} className="p-3 bg-gray-50 rounded-md">
                      <p className="font-medium">{provider.company_name}</p>
                      <p className="text-sm text-gray-600">
                        Joined: {new Date(provider.joined_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Layout>
    </ProtectedRoute>
  );
}

