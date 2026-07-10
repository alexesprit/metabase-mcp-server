/**
 * Shared slim/trim utilities for reducing Metabase API response payload sizes.
 * Strip heavy metadata that LLMs don't need (creator objects, result_metadata,
 * fingerprints, permission flags, embedding config, timestamps, stats, etc.)
 */

/**
 * Whitelist only the fields an LLM needs from a card response.
 * Strips creator, collection object, result_metadata, fingerprints,
 * permission flags, embedding config, timestamps, stats, internal IDs, etc.
 */
export function slimCard(card: any): any {
  if (!card) return card

  return {
    id: card.id,
    name: card.name,
    description: card.description,
    display: card.display,
    database_id: card.database_id,
    collection_id: card.collection_id,
    query_type: card.query_type,
    dataset_query: card.dataset_query,
    visualization_settings: card.visualization_settings,
    archived: card.archived,
    parameters: card.parameters,
    parameter_mappings: card.parameter_mappings,
  }
}

/**
 * Strip heavy nested data from a full dashboard response to reduce payload size.
 * Removes result_metadata and fingerprints from nested card objects inside dashcards,
 * which are the main contributors to 200K+ character responses.
 */
export function slimDashboard(dashboard: any): any {
  if (!dashboard?.dashcards) return dashboard

  return {
    id: dashboard.id,
    name: dashboard.name,
    description: dashboard.description,
    archived: dashboard.archived,
    collection_id: dashboard.collection_id,
    parameters: dashboard.parameters,
    tabs: dashboard.tabs?.map((t: any) => ({
      id: t.id,
      name: t.name,
      position: t.position,
    })),
    dashcards: dashboard.dashcards.map((dc: any) => ({
      id: dc.id,
      card_id: dc.card_id,
      card_name: dc.card?.name ?? null,
      dashboard_tab_id: dc.dashboard_tab_id,
      row: dc.row,
      col: dc.col,
      size_x: dc.size_x,
      size_y: dc.size_y,
      parameter_mappings: dc.parameter_mappings,
      visualization_settings: dc.visualization_settings,
    })),
  }
}
