/**
 * @fileoverview Query factory for related context API calls.
 *
 * Creates query functions for fetching related context data using
 * Fusion Framework HTTP client with proper endpoint construction.
 *
 */

import type { IHttpClient } from '@equinor/fusion-framework-react-app/http';
import { relatedContextResponseSelector } from './selectors';

export interface RelatedContextQueryOptions {
  filter?: string;
  signal?: AbortSignal;
}

/**
 * Creates a query function for fetching related contexts.
 *
 * @param httpClient - The Fusion Framework HTTP client instance
 * @returns Function that fetches related contexts for a given context ID
 *
 */
export const createRelatedContextQuery = (httpClient: IHttpClient) => {
  return (contextId: string, options?: RelatedContextQueryOptions) => {
    const endpoint = `/contexts/${contextId}/relations${options?.filter ? `?$filter=${encodeURIComponent(options.filter)}` : ''}`;

    return httpClient.json(endpoint, {
      selector: relatedContextResponseSelector,
      signal: options?.signal,
    });
  };
};
