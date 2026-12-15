/**
 * @fileoverview Related context page component for the basic Fusion Framework template.
 *
 * Displays related contexts and their relationships using data from the API.
 * Shows a list of related context items with the ability to view details.
 *
 */

import { Typography } from '@equinor/eds-core-react';
import { tokens } from '@equinor/eds-tokens';
import { useCurrentContext } from '@equinor/fusion-framework-react-app/context';
import {
  type ErrorElementProps,
  type LoaderFunctionArgs,
  type RouteComponentProps,
  useNavigate,
} from '@equinor/fusion-framework-react-router';
import { useState } from 'react';
import styled from 'styled-components';

import {
  createRelatedContextQuery,
  type RelatedContext,
} from '@/api/related-context';
import type { RelatedContextSchema } from '@/api/related-context/models';
import { AppPageContainer } from '@/components/AppPageContainer';
import { ContextDetailSideSheet } from '@/components/ContextDetailSideSheet';
import { RelatedContextItem } from '@/components/RelatedContextItem';

// Styled component for the related contexts grid layout
const Styled = {
  // Grid container for displaying related context items
  // Uses a 2-column responsive grid with consistent spacing
  RelatedContextsGrid: styled.div({
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: tokens.spacings.comfortable.medium,
  }),
};

/**
 * Route loader for fetching related contexts before rendering the page.
 *
 * Uses the Fusion Framework HTTP module provided via router context to fetch
 * related contexts for the active `:contextId` route parameter.
 */
export const clientLoader = async ({
  params,
  request,
  fusion,
}: LoaderFunctionArgs<{ contextId: string }>): Promise<RelatedContext[]> => {
  if (!params.contextId) {
    return [];
  }

  const httpClient = fusion.modules.http.createClient('context');
  const queryRelatedContexts = createRelatedContextQuery(httpClient);
  return queryRelatedContexts(params.contextId, { signal: request.signal });
};

/**
 * Fallback shown while `clientLoader` resolves during initial hydration.
 */
export const HydrateFallback = () => <div>Loading...</div>;

/**
 * Route error boundary for related context loading or rendering failures.
 */
export const ErrorElement = ({ error }: ErrorElementProps) => {
  const message = error instanceof Error ? error.message : String(error);
  return <div>Error: {message}</div>;
};

/**
 * Related context page with route-level data loading and display.
 *
 * Displays related contexts loaded via `clientLoader` for the `:contextId`
 * route parameter, with context switching and detail viewing capabilities.
 *
 * @returns JSX element containing the related context page content
 *
 * @component
 */
export const RelatedContextPage = ({
  loaderData: data,
}: RouteComponentProps<RelatedContext[]>) => {
  const { setCurrentContext } = useCurrentContext();
  const navigate = useNavigate();

  // State for the selected context in the detail side sheet
  const [selectedContext, setSelectedContext] =
    useState<RelatedContextSchema | null>(null);

  if (!data) {
    return <div>No data</div>;
  }

  return (
    <AppPageContainer>
      {/* Page header */}
      <Typography variant="h2">Related Contexts</Typography>

      {/* Side sheet for showing detailed context information */}
      <ContextDetailSideSheet
        context={selectedContext}
        isOpen={!!selectedContext}
        onClose={() => setSelectedContext(null)}
      />

      {/* Grid layout for related context items */}
      <Styled.RelatedContextsGrid>
        {/* Render each related context as a card */}
        {data.map((context) => (
          <RelatedContextItem
            key={context.id}
            context={context}
            // Update both the active Fusion context and URL so clientLoader refetches
            onClick={(context) => {
              setCurrentContext(context.id);
              navigate(`/${context.id}/related`);
            }}
            // Handle showing detailed information about this context
            onShowDetails={(context) => {
              setSelectedContext(context.$_raw);
            }}
          />
        ))}
      </Styled.RelatedContextsGrid>
    </AppPageContainer>
  );
};

export default RelatedContextPage;
