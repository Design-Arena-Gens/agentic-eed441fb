'use client';

import { useState, useMemo } from 'react';
import { dataCategories, Category, DataSource } from './data';
import { Search, ExternalLink, Download, TrendingUp, Filter, ChevronDown, ChevronUp } from 'lucide-react';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<string>('all');

  // Get unique providers
  const providers = useMemo(() => {
    const providerSet = new Set<string>();
    dataCategories.forEach(cat => {
      cat.sources.forEach(source => providerSet.add(source.provider));
    });
    return ['all', ...Array.from(providerSet).sort()];
  }, []);

  // Filter data
  const filteredCategories = useMemo(() => {
    return dataCategories
      .map(category => ({
        ...category,
        sources: category.sources.filter(source => {
          const matchesSearch =
            searchTerm === '' ||
            source.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            source.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            source.provider.toLowerCase().includes(searchTerm.toLowerCase());

          const matchesProvider = selectedProvider === 'all' || source.provider === selectedProvider;

          return matchesSearch && matchesProvider;
        })
      }))
      .filter(category => {
        if (selectedCategory === 'all') return category.sources.length > 0;
        return category.id === selectedCategory && category.sources.length > 0;
      });
  }, [searchTerm, selectedCategory, selectedProvider]);

  const totalSources = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.sources.length, 0);
  }, [filteredCategories]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                US Macro Data Catalog
              </h1>
              <p className="text-slate-400 mt-1">High-frequency data sources for FX/indices/gold trading</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              <span className="text-slate-300 font-semibold">{totalSources} sources</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search data sources, providers, or descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-400">Category:</span>
            </div>
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              All
            </button>
            {dataCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat.icon} {cat.title}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400">Provider:</span>
            </div>
            {providers.map(provider => (
              <button
                key={provider}
                onClick={() => setSelectedProvider(provider)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  selectedProvider === provider
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {provider === 'all' ? 'All Providers' : provider}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="space-y-6">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-slate-400 text-lg">No data sources found matching your criteria.</p>
            </div>
          ) : (
            filteredCategories.map(category => (
              <div key={category.id} className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-800/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{category.icon}</span>
                    <div className="text-left">
                      <h2 className="text-xl font-bold text-cyan-400">{category.title}</h2>
                      <p className="text-slate-400 text-sm mt-0.5">{category.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-slate-500 bg-slate-800 px-3 py-1 rounded-full">
                      {category.sources.length} sources
                    </span>
                    {expandedCategory === category.id ? (
                      <ChevronUp className="w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </button>

                {expandedCategory === category.id && (
                  <div className="px-6 pb-6 space-y-4">
                    {category.sources.map((source, idx) => (
                      <DataSourceCard key={idx} source={source} />
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>Built for professional FX/indices/gold traders • All sources are free and publicly available</p>
          <p className="mt-2">Data sources as of 2025 • Always verify source availability and terms of use</p>
        </footer>
      </main>
    </div>
  );
}

function DataSourceCard({ source }: { source: DataSource }) {
  return (
    <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-5 hover:border-cyan-500/50 transition-all group">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-lg font-semibold text-slate-100 group-hover:text-cyan-400 transition-colors">
              {source.name}
            </h3>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white text-sm rounded-md transition-colors"
            >
              <span>Visit</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-slate-300 text-sm mb-3">{source.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="bg-slate-900/50 px-3 py-2 rounded">
              <span className="text-slate-500">Provider</span>
              <p className="text-slate-200 font-medium mt-0.5">{source.provider}</p>
            </div>
            <div className="bg-slate-900/50 px-3 py-2 rounded">
              <span className="text-slate-500">Frequency</span>
              <p className="text-slate-200 font-medium mt-0.5">{source.frequency}</p>
            </div>
            <div className="bg-slate-900/50 px-3 py-2 rounded">
              <span className="text-slate-500">Format</span>
              <p className="text-slate-200 font-medium mt-0.5">{source.format}</p>
            </div>
            <div className="bg-slate-900/50 px-3 py-2 rounded flex items-center justify-center">
              <Download className="w-4 h-4 text-green-400" />
            </div>
          </div>

          {source.notes && (
            <div className="mt-3 p-3 bg-blue-900/20 border border-blue-800/30 rounded text-xs text-blue-300">
              <span className="font-semibold">Note:</span> {source.notes}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
