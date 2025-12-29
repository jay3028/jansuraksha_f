/**
 * Police Dashboard
 */
'use client';

import { useState } from 'react';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import api from '@/services/api';
import Link from 'next/link';

export default function PoliceDashboard() {
  return (
    <ProtectedRoute allowedRoles={['police']}>
      <Layout title="Police Dashboard">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/dashboard/police/search"
              className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Search Agent
              </h3>
              <p className="text-sm text-gray-600">
                Search for agents by QR code, phone number, or Universal Agent ID
              </p>
            </Link>

            <div className="p-6 bg-white rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Verify Agent
              </h3>
              <p className="text-sm text-gray-600">
                Create or update police verification records for agents
              </p>
            </div>

            <div className="p-6 bg-white rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Log Incident
              </h3>
              <p className="text-sm text-gray-600">
                Report incidents and suspicious activities
              </p>
            </div>
          </div>
        </div>
      </Layout>
    </ProtectedRoute>
  );
}

