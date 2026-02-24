import React, { useState } from 'react'
import { Send, Loader2, CheckCircle2, AlertTriangle, XCircle, FileText, ExternalLink } from 'lucide-react'
import { validateAnswer } from '../utils/api'

export default function ValidatorPage() {
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleValidate = async () => {
    if (!answer.trim()) {
      setError('Please enter an answer to validate')
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const result = await validateAnswer(answer, {
        use_vector_search: true,
        top_k: 5,
      })
      setResult(result)
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Validation failed')
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'grounded':
        return <CheckCircle2 className="h-5 w-5 text-green-600" />
      case 'partial':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'hallucinated':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return null
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'grounded':
        return 'bg-green-50 border-green-200 text-green-900'
      case 'partial':
        return 'bg-yellow-50 border-yellow-200 text-yellow-900'
      case 'hallucinated':
        return 'bg-red-50 border-red-200 text-red-900'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  const getActionColor = (action) => {
    switch (action) {
      case 'allow':
        return 'text-green-700 bg-green-100'
      case 'warn':
        return 'text-yellow-700 bg-yellow-100'
      case 'block':
        return 'text-red-700 bg-red-100'
      default:
        return 'text-gray-700 bg-gray-100'
    }
  }

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'low':
        return 'text-green-700 bg-green-100'
      case 'medium':
        return 'text-yellow-700 bg-yellow-100'
      case 'high':
        return 'text-red-700 bg-red-100'
      default:
        return 'text-gray-700 bg-gray-100'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Validate RAG Response</h1>
          <p className="text-gray-600">
            Enter a generated answer to verify its grounding against source documents
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label htmlFor="answer" className="block text-sm font-medium text-gray-700 mb-3">
                Generated Answer
              </label>
              <textarea
                id="answer"
                rows="12"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Paste the generated answer here to validate its grounding..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus-visible:ring-2 focus-visible:ring-primary-500 resize-none font-mono text-sm"
              />
              <button
                onClick={handleValidate}
                disabled={loading || !answer.trim()}
                className="mt-4 w-full bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Validating...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    <span>Validate Answer</span>
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <XCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900 mb-1">Error</h3>
                    <p className="text-red-700 text-sm">{error}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {result && (
              <>
                {/* Summary Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Validation Results</h2>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-3xl font-bold text-gray-900 mb-1">
                        {Math.round((result.grounding_score ?? 0) * 100)}
                      </div>
                      <div className="text-sm text-gray-600">Grounding Score</div>
                    </div>
                    <div className={`text-center p-4 rounded-lg ${getRiskColor(result.risk_level)}`}>
                      <div className="text-lg font-semibold mb-1 capitalize">{result.risk_level}</div>
                      <div className="text-sm opacity-80">Risk Level</div>
                    </div>
                    <div className={`text-center p-4 rounded-lg ${getActionColor(result.action)}`}>
                      <div className="text-lg font-semibold mb-1 capitalize">{result.action}</div>
                      <div className="text-sm opacity-80">Action</div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${
                        (result.grounding_score ?? 0) * 100 >= 85
                          ? 'bg-green-500'
                          : (result.grounding_score ?? 0) * 100 >= 70
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${(result.grounding_score ?? 0) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Claims Breakdown */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Claim Analysis</h2>
                  <div className="space-y-4">
                    {result.claims.map((claim, index) => (
                      <div
                        key={index}
                        className={`border rounded-lg p-4 ${getStatusColor(claim.status)}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-start space-x-2 flex-1">
                            {getStatusIcon(claim.status)}
                            <div className="flex-1">
                              <div className="font-medium mb-1">{claim.claim}</div>
                              <div className="text-xs opacity-75 capitalize mb-2">
                                Status: {claim.status} • Confidence: {(claim.entailment * 100).toFixed(1)}%
                              </div>
                            </div>
                          </div>
                          <span className="text-xs font-medium px-2 py-1 bg-white bg-opacity-50 rounded capitalize">
                            {claim.status}
                          </span>
                        </div>
                        {claim.best_evidence && (
                          <div className="mt-3 pt-3 border-t border-current border-opacity-20">
                            <div className="flex items-start space-x-2">
                              <FileText className="h-4 w-4 mt-0.5 flex-shrink-0" />
                              <div className="flex-1">
                                <div className="text-xs font-medium mb-1">Best Evidence:</div>
                                <div className="text-xs opacity-90 leading-relaxed">{claim.best_evidence.text}</div>
                                {claim.best_evidence.source_uri && (
                                  <div className="text-xs opacity-75 mt-1 flex items-center space-x-1">
                                    <ExternalLink className="h-3 w-3" />
                                    <span>{claim.best_evidence.source_uri}</span>
                                    {claim.best_evidence.page && <span> • Page {claim.best_evidence.page}</span>}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {!result && !loading && !error && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Validation results will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
