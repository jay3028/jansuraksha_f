/**
 * Admin Dashboard
 */
'use client';

import { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import api from '@/services/api';
import Link from 'next/link';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await api.getAdminDashboard();
      setStats(data);
    } catch (err) {
      console.error('Failed to load stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={['admin']}>
        <Layout title="Admin Dashboard">
          <div className="text-center py-12">Loading...</div>
        </Layout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <Layout title="Admin Dashboard">
        <div className="px-4 py-6 sm:px-0">
          {stats && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-sm font-medium text-gray-500">Total Users</h3>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stats.users?.total || 0}</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-sm font-medium text-gray-500">Total Providers</h3>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stats.providers?.total || 0}</p>
                <p className="text-sm text-gray-600 mt-1">
                  {stats.providers?.pending || 0} pending approval
                </p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-sm font-medium text-gray-500">Total Workers</h3>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stats.workers?.total || 0}</p>
                <p className="text-sm text-gray-600 mt-1">
                  {stats.workers?.active || 0} active
                </p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-sm font-medium text-gray-500">Unresolved Incidents</h3>
                <p className="text-2xl font-bold text-red-600 mt-2">{stats.incidents?.unresolved || 0}</p>
                <p className="text-sm text-gray-600 mt-1">
                  {stats.incidents?.critical || 0} critical
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/dashboard/admin/users"
              className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Manage Users
              </h3>
              <p className="text-sm text-gray-600">
                View and manage all users, suspend/activate accounts
              </p>
            </Link>

            <Link
              href="/dashboard/admin/audit"
              className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Audit Logs
              </h3>
              <p className="text-sm text-gray-600">
                View system audit logs and verification history
              </p>
            </Link>

            <div className="p-6 bg-white rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                System Settings
              </h3>
              <p className="text-sm text-gray-600">
                Configure system parameters and settings
              </p>
            </div>
          </div>
        </div>
      </Layout>
    </ProtectedRoute>
  );
}

