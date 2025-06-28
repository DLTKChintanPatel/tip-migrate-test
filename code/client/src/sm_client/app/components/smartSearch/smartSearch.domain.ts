// LINT_TAG SmartSearchDomain_NLS_Implementation
"use strict";

import { Injectable } from '@angular/core';

/**
 * Domain class for SmartSearch component
 * Handles business logic and data management following TIP patterns
 * 
 * @author Agent 1 - Project Structure Analyzer
 * @version 1.0.0
 */
@Injectable()
export class SmartSearchDomain {
  
  // Configuration constants
  private readonly MAX_QUERY_LENGTH = 500;
  private readonly MAX_RECENT_QUERIES = 10;
  private readonly SEARCH_TIMEOUT_MS = 30000;
  
  // Module-specific configuration
  private readonly moduleConfigs = {
    'NC': {
      name: 'Nonconformance',
      fields: [
        'ncNumber', 'ncStatus', 'ncType', 'nc_pn', 'ncSummary', 
        'nc_date_creat', 'nc_date_cls', 'ncWhoResp', 'ncInspector',
        'ncPriority', 'ncSupplier', 'siteCode', 'workOrder'
      ],
      exampleQueries: [
        'Show all high priority NCs created last week',
        'Find NCs assigned to me with status NEW',
        'What NCs are there for part number A12345?',
        'Show open NCs with due date in the next 3 days'
      ]
    },
    'IP': {
      name: 'Inspection Process',
      fields: [
        'ipNumber', 'ipStatus', 'ipType', 'ip_pn', 'ipSummary',
        'ip_date_creat', 'ip_date_cls', 'ipWhoResp', 'ipInspector'
      ],
      exampleQueries: [
        'Show inspections for part A12345',
        'Find failed inspections from last week',
        'Show my pending inspections'
      ]
    },
    'DM': {
      name: 'Document Management',
      fields: [
        'dmNumber', 'dmStatus', 'dmType', 'dmTitle', 'dmSummary',
        'dm_date_creat', 'dm_date_mod', 'dmOwner', 'dmApprover'
      ],
      exampleQueries: [
        'Show documents modified this week',
        'Find documents assigned to me',
        'Show pending approval documents'
      ]
    }
  };

  constructor() {}

  /**
   * Get configuration for a specific module
   */
  getModuleConfig(moduleType: string): any {
    return this.moduleConfigs[moduleType] || {
      name: 'Unknown Module',
      fields: [],
      exampleQueries: ['Show records created today', 'Find records assigned to me']
    };
  }

  /**
   * Get example queries for a module
   */
  getExampleQueries(moduleType: string): string[] {
    const config = this.getModuleConfig(moduleType);
    return config.exampleQueries || [];
  }

  /**
   * Get searchable fields for a module
   */
  getSearchableFields(moduleType: string): string[] {
    const config = this.getModuleConfig(moduleType);
    return config.fields || [];
  }

  /**
   * Validate a search query
   */
  validateQuery(query: string): { isValid: boolean; errorMessage?: string } {
    if (!query || !query.trim()) {
      return {
        isValid: false,
        errorMessage: 'Search query cannot be empty'
      };
    }

    if (query.length > this.MAX_QUERY_LENGTH) {
      return {
        isValid: false,
        errorMessage: `Query too long (maximum ${this.MAX_QUERY_LENGTH} characters)`
      };
    }

    // Check for potentially malicious content
    const maliciousPatterns = [
      /<script/i,
      /javascript:/i,
      /on\w+\s*=/i,
      /eval\s*\(/i,
      /expression\s*\(/i
    ];

    for (const pattern of maliciousPatterns) {
      if (pattern.test(query)) {
        return {
          isValid: false,
          errorMessage: 'Invalid characters detected in search query'
        };
      }
    }

    return { isValid: true };
  }

  /**
   * Sanitize a search query
   */
  sanitizeQuery(query: string): string {
    return query
      .trim()
      .replace(/[<>\"']/g, '') // Remove HTML/script injection chars
      .replace(/\s+/g, ' '); // Normalize whitespace
  }

  /**
   * Format recent queries for display
   */
  formatRecentQueries(queries: string[]): Array<{ query: string; displayText: string }> {
    return queries.slice(0, this.MAX_RECENT_QUERIES).map(query => ({
      query,
      displayText: query.length > 50 ? query.substring(0, 47) + '...' : query
    }));
  }

  /**
   * Get placeholder text for a module
   */
  getPlaceholderText(moduleType: string): string {
    const moduleMap = {
      'NC': 'Ask about nonconformances... (e.g., "Show high priority NCs created last week")',
      'IP': 'Ask about inspections... (e.g., "Show failed inspections for part A12345")',
      'DM': 'Ask about documents... (e.g., "Show documents modified this week")',
      'CA': 'Ask about corrective actions... (e.g., "Show overdue corrective actions")',
      'AM': 'Ask about audits... (e.g., "Show audits scheduled for next week")'
    };

    return moduleMap[moduleType] || 'Ask a question in plain English...';
  }

  /**
   * Get search tips for a module
   */
  getSearchTips(moduleType: string): string[] {
    const commonTips = [
      'Use natural language like "Show high priority items from last week"',
      'Specify time ranges like "last week", "yesterday", "next month"',
      'Mention specific people like "assigned to John" or "created by Sarah"',
      'Include status information like "open", "closed", "pending"'
    ];

    const moduleTips = {
      'NC': [
        ...commonTips,
        'Search by part numbers, NC types, or suppliers',
        'Use priority levels like "high priority" or "critical"'
      ],
      'IP': [
        ...commonTips,
        'Search by inspection types or test results',
        'Mention pass/fail status or inspection criteria'
      ],
      'DM': [
        ...commonTips,
        'Search by document types or approval status',
        'Mention version numbers or revision dates'
      ]
    };

    return moduleTips[moduleType] || commonTips;
  }

  /**
   * Check if a module supports smart search
   */
  isModuleSupported(moduleType: string): boolean {
    return Object.keys(this.moduleConfigs).includes(moduleType);
  }

  /**
   * Get supported modules list
   */
  getSupportedModules(): string[] {
    return Object.keys(this.moduleConfigs);
  }

  /**
   * Format search result for display
   */
  formatSearchResult(result: any): any {
    return {
      ...result,
      querySource: 'NLS',
      timestamp: new Date().toISOString(),
      formattedCost: result.cost ? `$${result.cost.toFixed(4)}` : null,
      formattedTokens: result.tokens ? 
        `${result.tokens.prompt + result.tokens.completion} tokens` : null
    };
  }

  /**
   * Get error message for search failures
   */
  getErrorMessage(error: any): string {
    if (typeof error === 'string') {
      return error;
    }

    if (error.status) {
      switch (error.status) {
        case 400:
          return 'Invalid search query. Please check your input and try again.';
        case 401:
          return 'Authentication required. Please log in and try again.';
        case 403:
          return 'You do not have permission to perform this search.';
        case 429:
          return 'Too many requests. Please wait a moment and try again.';
        case 500:
        case 502:
        case 503:
          return 'Server error. Please try again later.';
        default:
          return 'Search failed. Please try again.';
      }
    }

    return error.message || 'An unexpected error occurred. Please try again.';
  }

  /**
   * Generate query ID for tracking
   */
  generateQueryId(): string {
    return 'nls-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Check if caching should be used for a query
   */
  shouldUseCache(query: string): boolean {
    // Don't cache very short queries or queries with time-sensitive terms
    if (query.length < 10) {
      return false;
    }

    const timeSensitiveTerms = [
      'today', 'yesterday', 'now', 'current', 'latest', 'recent'
    ];

    const queryLower = query.toLowerCase();
    return !timeSensitiveTerms.some(term => queryLower.includes(term));
  }

  /**
   * Get maximum query length
   */
  getMaxQueryLength(): number {
    return this.MAX_QUERY_LENGTH;
  }

  /**
   * Get search timeout in milliseconds
   */
  getSearchTimeout(): number {
    return this.SEARCH_TIMEOUT_MS;
  }

  /**
   * Get maximum number of recent queries to store
   */
  getMaxRecentQueries(): number {
    return this.MAX_RECENT_QUERIES;
  }
}