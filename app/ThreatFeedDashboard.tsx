"use client";

import React, { useState, useMemo } from "react";
import { Shield, AlertTriangle, Mail, Clock, Filter } from "lucide-react";
import { mockThreatData } from "./mockThreatData";

const formatTimestamp = (timestamp: string): string => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInHours = Math.floor(
    (now.getTime() - date.getTime()) / (1000 * 60 * 60)
  );

  if (diffInHours < 1) return "Just now";
  if (diffInHours < 24) return `${diffInHours} hours ago`;
  if (diffInHours < 48) return "Yesterday";

  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getRiskLevel = (
  score: number
): { level: string; color: string; bgColor: string } => {
  if (score >= 90)
    return { level: "Critical", color: "text-red-700", bgColor: "bg-red-100" };
  if (score >= 70)
    return {
      level: "High",
      color: "text-orange-700",
      bgColor: "bg-orange-100",
    };
  if (score >= 40)
    return {
      level: "Medium",
      color: "text-yellow-700",
      bgColor: "bg-yellow-100",
    };
  return { level: "Low", color: "text-green-700", bgColor: "bg-green-100" };
};

const getThreatTypeStyle = (type: string) => {
  switch (type) {
    case "Phishing":
      return { icon: "🎣", color: "text-red-600", bgColor: "bg-red-50" };
    case "Malware":
      return { icon: "🦠", color: "text-purple-600", bgColor: "bg-purple-50" };
    case "Spam":
      return { icon: "📧", color: "text-blue-600", bgColor: "bg-blue-50" };
    default:
      return { icon: "⚠️", color: "text-gray-600", bgColor: "bg-gray-50" };
  }
};

const ThreatFeedDashboard: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const sortedAndFilteredThreats = useMemo(() => {
    let filtered = mockThreatData.threats;

    if (selectedFilter !== "All") {
      filtered = filtered.filter((threat) => threat.type === selectedFilter);
    }

    return [...filtered].sort((a, b) => b.risk_score - a.risk_score);
  }, [selectedFilter]);

  const handleThreatClick = (id: string) => {
    console.log("Threat clicked:", id);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">
              Threat Feed Dashboard
            </h1>
          </div>
          <p className="text-gray-600">
            Real-time email threat monitoring and analysis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Emails Scanned
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-1">
                  {mockThreatData.summary.emails_scanned.toLocaleString()}
                </p>
              </div>
              <Mail className="w-10 h-10 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Threats Detected
                </p>
                <p className="text-3xl font-bold text-orange-600 mt-1">
                  {mockThreatData.summary.threats_detected}
                </p>
              </div>
              <AlertTriangle className="w-10 h-10 text-orange-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Quarantined Items
                </p>
                <p className="text-3xl font-bold text-red-600 mt-1">
                  {mockThreatData.summary.quarantined_items}
                </p>
              </div>
              <Shield className="w-10 h-10 text-red-500" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-5 h-5 text-gray-500" />
            <span className="text-sm font-medium text-gray-700 mr-2">
              Filter by type:
            </span>
            {["All", "Phishing", "Malware", "Spam"].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedFilter === filter
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              Active Threats ({sortedAndFilteredThreats.length})
            </h2>
            <span className="text-sm text-gray-500">Sorted by risk level</span>
          </div>

          {sortedAndFilteredThreats.map((threat) => {
            const riskInfo = getRiskLevel(threat.risk_score);
            const typeStyle = getThreatTypeStyle(threat.type);

            return (
              <div
                key={threat.id}
                onClick={() => handleThreatClick(threat.id)}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 hover:shadow-md transition-all cursor-pointer hover:border-blue-300"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className={`flex items-center gap-2 px-3 py-1 rounded-full ${typeStyle.bgColor}`}
                      >
                        <span className="text-lg">{typeStyle.icon}</span>
                        <span
                          className={`text-sm font-semibold ${typeStyle.color}`}
                        >
                          {threat.type}
                        </span>
                      </div>

                      <div className="px-3 py-1 bg-gray-100 rounded-full">
                        <span className="text-xs font-medium text-gray-700">
                          {threat.status}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-base font-semibold text-gray-900 mb-2 truncate">
                      {threat.details.subject}
                    </h3>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <span className="font-medium">From:</span>
                        <span className="truncate">
                          {threat.details.sender}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{formatTimestamp(threat.timestamp)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 min-w-fit">
                    <div className={`px-4 py-2 rounded-lg ${riskInfo.bgColor}`}>
                      <div className="text-center">
                        <div className={`text-2xl font-bold ${riskInfo.color}`}>
                          {threat.risk_score}
                        </div>
                        <div
                          className={`text-xs font-semibold ${riskInfo.color}`}
                        >
                          {riskInfo.level}
                        </div>
                      </div>
                    </div>

                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          threat.risk_score >= 90
                            ? "bg-red-600"
                            : threat.risk_score >= 70
                            ? "bg-orange-500"
                            : threat.risk_score >= 40
                            ? "bg-yellow-500"
                            : "bg-green-500"
                        }`}
                        style={{ width: `${threat.risk_score}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {sortedAndFilteredThreats.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No threats found
            </h3>
            <p className="text-gray-600">
              No {selectedFilter.toLowerCase()} threats detected in this filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThreatFeedDashboard;
