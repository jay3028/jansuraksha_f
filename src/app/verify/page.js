/**
 * Agent Verification Page - QR scan and phone lookup
 */
'use client';

import { useState } from 'react';
import Layout from '@/components/Layout';
import ProtectedRoute from '@/components/ProtectedRoute';
import api from '@/services/api';

export default function VerifyPage() {
  const [verificationMethod, setVerificationMethod] = useState('qr'); // qr, phone, manual
  const [qrData, setQrData] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [universalAgentId, setUniversalAgentId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const verificationData = {
        verification_method: verificationMethod,
      };

      if (verificationMethod === 'qr') {
        verificationData.qr_data = qrData;
      } else if (verificationMethod === 'phone') {
        verificationData.mobile = phoneNumber;
      } else {
        verificationData.universal_agent_id = universalAgentId;
      }

      const response = await api.verifyAgent(verificationData);
      setResult(response);
    } catch (err) {
      setError(err.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (color) => {
    const colors = {
      green: 'bg-green-100 text-green-800 border-green-300',
      yellow: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      red: 'bg-red-100 text-red-800 border-red-300',
      gray: 'bg-gray-100 text-gray-800 border-gray-300',
    };
    return colors[color] || colors.gray;
  };

  return (
    <ProtectedRoute allowedRoles={['citizen']}>
      <Layout title="Verify Agent">
        <div className="px-4 py-6 sm:px-0">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Verify Agent Identity</h2>

              <form onSubmit={handleVerify} className="space-y-4">
                {/* Method Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Verification Method
                  </label>
                  <select
                    value={verificationMethod}
                    onChange={(e) => {
                      setVerificationMethod(e.target.value);
                      setResult(null);
                      setError('');
                    }}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                  >
                    <option value="qr">QR Code Scan</option>
                    <option value="phone">Phone Number Lookup</option>
                    <option value="manual">Universal Agent ID</option>
                  </select>
                </div>

                {/* QR Code Input */}
                {verificationMethod === 'qr' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      QR Code Data
                    </label>
                    <input
                      type="text"
                      value={qrData}
                      onChange={(e) => setQrData(e.target.value)}
                      placeholder="Scan QR code or paste QR data"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                    />
                    <p className="mt-1 text-xs text-gray-500">
                      Use your phone camera to scan the agent's QR code
                    </p>
                  </div>
                )}

                {/* Phone Number Input */}
                {verificationMethod === 'phone' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+91XXXXXXXXXX"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                    />
                  </div>
                )}

                {/* Universal Agent ID Input */}
                {verificationMethod === 'manual' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Universal Agent ID
                    </label>
                    <input
                      type="text"
                      value={universalAgentId}
                      onChange={(e) => setUniversalAgentId(e.target.value)}
                      placeholder="JS-YYYYMMDD-XXXXXX"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                    />
                  </div>
                )}

                {error && (
                  <div className="rounded-md bg-red-50 p-4">
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  {loading ? 'Verifying...' : 'Verify Agent'}
                </button>
              </form>

              {/* Verification Result */}
              {result && (
                <div className={`mt-6 p-4 rounded-lg border ${getStatusColor(result.status_color)}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold">
                      {result.verified ? '✓ Verified' : '✗ Not Verified'}
                    </h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(result.status_color)}`}>
                      {result.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <p><strong>Name:</strong> {result.name}</p>
                    <p><strong>Universal Agent ID:</strong> {result.universal_agent_id}</p>
                    <p><strong>Risk Score:</strong> {result.risk_score}/100</p>
                    <p><strong>Police Verification:</strong> {result.police_verification_status}</p>
                    {result.providers && result.providers.length > 0 && (
                      <p>
                        <strong>Providers:</strong>{' '}
                        {result.providers.map((p) => p.company_name).join(', ')}
                      </p>
                    )}
                    <p className="mt-2 font-medium">{result.message}</p>
                  </div>

                  {result.photo_url && (
                    <div className="mt-4">
                      <img
                        src={result.photo_url}
                        alt={result.name}
                        className="w-24 h-24 rounded-full object-cover"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </Layout>
    </ProtectedRoute>
  );
}

