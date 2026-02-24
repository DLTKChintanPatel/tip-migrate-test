import {
    ColDef,
    ColGroupDef,
    GridOptions,
    RowClickedEvent,
    CellClickedEvent,
    SelectionChangedEvent,
    CellValueChangedEvent,
    CellEditingStartedEvent,
    RowSelectedEvent,
    GridReadyEvent,
    FirstDataRenderedEvent,
    ColumnResizedEvent,
    ColumnMovedEvent,
    SortChangedEvent,
    FilterChangedEvent,
    PaginationChangedEvent,
    IServerSideGetRowsParams,
} from "ag-grid-community";
import { TipAgGridHelper } from "./tip-ag-grid-helper.util";
import { QueryBuilderQueryType } from "../query-builder/query-builder.types";
import { LoadResultObject } from "devextreme/common/data/custom-store";

/**
 * Column definition for TIP AG Grid
 * Can be either a regular column or a column group
 * Extends AG Grid ColDef/ColGroupDef with TIP-specific properties
 */
export type TipAgGridColumn = (ColDef | ColGroupDef) & {
    id?: string;
    name?: string;
    customCellRenderer?: string;
};

/**
 * Selection configuration
 */
export type TipAgGridSelectionConfig = {
    mode?: "single" | "multiple";
    enableClickSelection?: boolean;
    headerCheckbox?: boolean;
    checkboxes?: boolean;
};

/**
 * Pagination configuration
 */
export type TipAgGridPagingConfig = {
    enabled?: boolean;
    pageSize?: number;
    pageSizeOptions?: number[];
};

/**
 * Export configuration
 */
export type TipAgGridExportConfig = {
    enabled?: boolean;
    fileName?: string;
    allowExportSelectedData?: boolean;
    showExportButton?: boolean;
};

/**
 * Filtering configuration
 */
export type TipAgGridFilterConfig = {
    enableFloatingFilter?: boolean;
    enableHeaderFilter?: boolean;
    enableFilterRow?: boolean;
    showClearFilterButton?: boolean;
};

/**
 * Sorting configuration
 */
export type TipAgGridSortingConfig = {
    multiColumnSort?: boolean;
    sortingOrder?: ("asc" | "desc" | null)[];
};

/**
 * State storing configuration
 */
export type TipAgGridStateStoringConfig = {
    enabled?: boolean;
    type?: "localStorage" | "sessionStorage" | "custom";
    storageKey?: string;
    savingTimeout?: number;
};

/**
 * Row dragging configuration
 */
export type TipAgGridRowDraggingConfig = {
    enabled?: boolean;
    onRowDragEnd?: (params: any) => void;
};

/**
 * Scrolling configuration
 */
export type TipAgGridScrollingConfig = {
    infiniteScroll?: boolean;
    scrollbarWidth?: number;
};

/**
 * Remote operations configuration for server-side data
 */
export type TipAgGridRemoteOperationsConfig = {
    paging?: boolean;
    filtering?: boolean;
    sorting?: boolean;
};

/**
 * Main configuration interface for TIP AG Grid
 * Maps DevExtreme TipGridConfig to AG Grid equivalents
 */
export type TipAgGridConfig<TRowData = any> = {
    // Data and columns
    rowData?: TRowData[];
    columns?: TipAgGridColumn[];

    // Grid behavior
    allowColumnReordering?: boolean;
    allowColumnResizing?: boolean;
    columnAutoWidth?: boolean;
    rowHeight?: number;
    headerHeight?: number;
    height?: number | string;
    width?: number | string;

    // Display
    rowAlternationEnabled?: boolean;
    wordWrapEnabled?: boolean;
    showBorders?: boolean;
    hoverStateEnabled?: boolean;

    // Features
    selection?: TipAgGridSelectionConfig;
    paging?: TipAgGridPagingConfig;
    export?: TipAgGridExportConfig;
    filtering?: TipAgGridFilterConfig;
    sorting?: TipAgGridSortingConfig;
    stateStoring?: TipAgGridStateStoringConfig;
    rowDragging?: TipAgGridRowDraggingConfig;
    scrolling?: TipAgGridScrollingConfig;
    remoteOperations?: TipAgGridRemoteOperationsConfig;

    // Navigation behavior
    enableAutoEditOnTab?: boolean;

    // Key expression for row identification
    keyExpr?: string | string[];

    // Custom store for server-side data
    dataSource?: any;

    // Event handlers
    onRowClick?: (event: RowClickedEvent<TRowData>) => void;
    onCellClick?: (event: CellClickedEvent<TRowData>) => void;
    onSelectionChanged?: (event: SelectionChangedEvent<TRowData>) => void;
    onCellEditingStarted?: (event: CellEditingStartedEvent<TRowData>) => void;
    onCellValueChanged?: (event: CellValueChangedEvent<TRowData>) => void;
    onRowSelected?: (event: RowSelectedEvent<TRowData>) => void;
    onGridReady?: (event: GridReadyEvent<TRowData>) => void;
    onFirstDataRendered?: (event: FirstDataRenderedEvent<TRowData>) => void;
    onColumnResized?: (event: ColumnResizedEvent<TRowData>) => void;
    onColumnMoved?: (event: ColumnMovedEvent<TRowData>) => void;
    onSortChanged?: (event: SortChangedEvent<TRowData>) => void;
    onFilterChanged?: (event: FilterChangedEvent<TRowData>) => void;
    onPaginationChanged?: (event: PaginationChangedEvent<TRowData>) => void;
    onExporting?: (params: TipAgGridExportParams) => void;
    onContentReady?: () => void;
    onRowDragEnd?: (event: any) => void;

    // Advanced AG Grid options passthrough
    gridOptions?: GridOptions<TRowData>;
};

/**
 * Export parameters
 */
export type TipAgGridExportParams = {
    fileName: string;
    selectedOnly: boolean;
    cancel: boolean;
};

/**
 * Configuration preparation parameters
 */
export type TipAgGridConfigPreparationParams = {
    dataSource: any;
    gridContainer?: string;
    gridHelper?: TipAgGridHelper;
    isListGrid?: boolean;
    performTaskAfterQueryFunc?: () => void;
    onHeaderSelectionChangedFunc?: (
        data: any,
        navigateToRecord: boolean
    ) => void;
    isMultiSelect?: boolean;
};

/**
 * Paginated grid state information
 */
export type TipPaginatedAgGridStateInfo = {
    loadOptions?: { [key: string]: string };
    currentPageIndex?: number;
    pageSize?: number;
    pageCount?: number;
    totalCount?: number;
    pageData?: Map<number, any[]>;
    shouldUpdateSelectionOnNextLoad?: boolean;
    allSelectedRows?: TipPaginatedAgGridRowMetaData[];
    selectedHeaderRow?: TipPaginatedAgGridRowMetaData;
    listQueryInitiated?: boolean;
    selectedRowIndexesInPage?: Map<number, number[]>;
    selectedHeaderRowIndex?: number;
    selectedHeaderRowPageIndex?: number;
    rowKeyProperty?: string;
    compositeKeyProperty?: string | string[];
    isGridRowDeletionPerformed?: boolean;
    deletedRowMetaData?: TipPaginatedAgGridRowMetaData;
};

/**
 * Row metadata for paginated grids
 */
export type TipPaginatedAgGridRowMetaData = {
    rowKey?: any;
    rowIndex?: number;
    pageIndex?: number;
    rowData?: any;
};

/**
 * Row click tracker for double-click detection
 */
export type TipAgGridRowClickTrackerType = {
    clickTimerId?: number;
    lastRowClickedId?: any;
};

/**
 * Pagination query function type
 */
export type TipAgGridPaginationQueryFunction = (
    params: QueryBuilderQueryType
) => Promise<LoadResultObject>;

/**
 * Server-side datasource for AG Grid
 */
export type TipAgGridServerSideDatasource = {
    getRows: (params: IServerSideGetRowsParams) => void;
};

/**
 * Custom store adapter parameters
 */
export type TipAgGridCustomStoreParams = {
    key: string;
    queryParams: QueryBuilderQueryType;
    queryFunc: TipAgGridPaginationQueryFunction;
    isListGrid?: boolean;
    onDataLoaded?: (response: LoadResultObject, pageIndex: number) => void;
};
