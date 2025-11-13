import {
    Component,
    Input,
    ViewChild,
    OnInit,
    OnChanges,
    SimpleChanges,
    inject,
} from "@angular/core";
import { AgGridAngular } from "ag-grid-angular";
import {
    GridApi,
    GridReadyEvent,
    RowClickedEvent,
    CellClickedEvent,
    SelectionChangedEvent,
    CellValueChangedEvent,
    FirstDataRenderedEvent,
    ColDef,
    ColGroupDef,
    ProcessDataFromClipboardParams,
    ProcessCellForExportParams,
    ModuleRegistry,
    AllCommunityModule,
    SelectEditorModule,
    ITextFilterParams,
} from "ag-grid-community";

import {
    CellSelectionModule,
    AllEnterpriseModule,
    LicenseManager,
    IntegratedChartsModule,
    RowGroupingModule,
    RowGroupingPanelModule,
    ColumnsToolPanelModule,
    SetFilterModule,
    NumberFilterModule,
    AdvancedFilterModule,
    CellSpanModule,
} from "ag-grid-enterprise";

// Register AG Grid modules
ModuleRegistry.registerModules([
    AllCommunityModule,
    AllEnterpriseModule,
    CellSelectionModule,
    CellSpanModule,
    SelectEditorModule,
]);
import {
    TipAgGridConfig,
    TipAgGridColumn,
    TipAgGridRowClickTrackerType,
    TipPaginatedAgGridStateInfo,
    TipPaginatedAgGridRowMetaData,
    TipAgGridConfigPreparationParams,
    TipAgGridPaginationQueryFunction,
    TipAgGridExportParams,
} from "./tip-ag-grid.types";
import { TipAgGridHelper } from "./tip-ag-grid-helper.util";
import {
    isNullOrEmpty,
    isNullOrUndefined,
} from "src/sm_client/app/utils/objectUtils";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { MESSAGE_DIALOG_BOX } from "../../common/enums-angular";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import lodash from "lodash";

LicenseManager.setLicenseKey(
    "[TRIAL]_this_{AG_Charts_and_AG_Grid}_Enterprise_key_{AG-104792}_is_granted_for_evaluation_only___Use_in_production_is_not_permitted___Please_report_misuse_to_legal@ag-grid.com___For_help_with_purchasing_a_production_key_please_contact_info@ag-grid.com___You_are_granted_a_{Single_Application}_Developer_License_for_one_application_only___All_Front-End_JavaScript_developers_working_on_the_application_would_need_to_be_licensed___This_key_will_deactivate_on_{14 November 2025}____[v3]_[0102]_MTc2MzA3ODQwMDAwMA==4ecc55839c14ac311390c0d41b27422a"
);

/**
 * TIP AG Grid Component
 *
 * Reusable AG Grid component that replaces DevExtreme grids across the TipQA application.
 * Maintains TIP's default grid behaviors and feature parity with existing grids.
 */
@Component({
    selector: "tip-ag-grid",
    templateUrl: "./tip-ag-grid.component.html",
    styleUrls: ["./tip-ag-grid.component.css"],
})
export class TipAgGridComponent implements OnInit, OnChanges {
    @Input() rowData: any[];
    @Input() gridConfig: TipAgGridConfig<any>;
    @Input() gridContainer: string;
    @Input() stateGenericName: string;
    @Input() lang: any;
    @Input() gridHelper?: TipAgGridHelper;
    @Input() currentGridState?: TipPaginatedAgGridStateInfo;

    @ViewChild(AgGridAngular) agGrid!: AgGridAngular;

    gridApi!: GridApi;
    columnDefs: (ColDef | ColGroupDef)[] = [];
    defaultColDef: ColDef = {};
    rowSelection: "single" | "multiple" = "single";

    // Pagination
    paginationPageSize = 20;
    cacheBlockSize = 20;
    pagination = false;

    // Export
    isExporting = false;
    shouldCancelExporting = false;

    // Row click tracking for double-click detection
    rowClickTracker?: TipAgGridRowClickTrackerType;

    // Selection tracking
    shouldTriggerGridSelectionChange = true;
    selectionOnGoing = false;
    onHeaderSelectionChangedFunc?: Function;
    performTaskAfterQueryFunc?: Function;
    isListGrid = false;

    readonly messageDialogBoxService = inject(MessageDialogBoxService);

    constructor() {}

    ngOnInit(): void {
        // Initialize gridConfig first to prevent undefined errors
        if (!this.gridConfig) {
            this.gridConfig = TipAgGridComponent.getGridDefaultConfig<any>(
                this.gridContainer
            );
        }

        // Ensure rowData is initialized
        if (!this.rowData) {
            this.rowData = [];
        }

        this.rowClickTracker = {};
        this.shouldTriggerGridSelectionChange = true;

        // Use setTimeout to ensure DOM is ready
        setTimeout(() => {
            this.setupGridConfiguration();
        }, 0);
    }

    ngOnChanges(changes: SimpleChanges): void {

        // Setup configuration whenever gridConfig or rowData changes
        if (changes["gridConfig"] || changes["rowData"]) {
            this.setupGridConfiguration();
        }
    }

    /**
     * Get default grid configuration for TIP application
     * Provides standard settings matching DevExtreme grid defaults
     */
    static getGridDefaultConfig<T>(
        gridContainer?: string,
        showRecordNum?: boolean
    ): TipAgGridConfig<T> {
        const config: TipAgGridConfig<T> = {
            columns: [],
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: false,
            rowAlternationEnabled: true,
            showBorders: true,
            height: 500,
            wordWrapEnabled: true,

            selection: {
                mode: "single",
                enableClickSelection: true,
            },

            filtering: {
                enableFloatingFilter: true,
                enableHeaderFilter: true,
            },

            sorting: {
                multiColumnSort: true,
            },

            paging: {
                enabled: false,
            },

            export: {
                enabled: true,
                fileName: "DataFile",
                allowExportSelectedData: true,
            },

            scrolling: {
                infiniteScroll: false,
            },

            // Event handlers
            onCellClick: (event: CellClickedEvent) => {
                // Handle date cell double-click to set today's date
                if (
                    event.data &&
                    event.colDef.field &&
                    event.colDef.filter === "agDateColumnFilter"
                ) {
                    // Double-click detection would go here
                }
            },

            onContentReady: () => {
                // Apply filtered header styling
                // This will be implemented in the component
            },
        };

        return config;
    }

    /**
     * Get default grid configuration with pagination support
     * Used for list grids with server-side data
     */
    getDefaultGridConfigWithPagination<T>(
        params: TipAgGridConfigPreparationParams
    ): TipAgGridConfig<T> {
        const {
            dataSource,
            gridContainer,
            gridHelper,
            isListGrid,
            isMultiSelect,
        } = params;
        this.isListGrid = isListGrid || false;

        if (params.onHeaderSelectionChangedFunc) {
            this.onHeaderSelectionChangedFunc =
                params.onHeaderSelectionChangedFunc;
        }
        if (params.performTaskAfterQueryFunc) {
            this.performTaskAfterQueryFunc = params.performTaskAfterQueryFunc;
        }

        const config: TipAgGridConfig<T> = {
            ...TipAgGridComponent.getGridDefaultConfig<T>(gridContainer, false),
            dataSource: dataSource,
            columnAutoWidth: true,
            wordWrapEnabled: true,
            height: 500,

            remoteOperations: {
                paging: true,
                filtering: true,
                sorting: true,
            },

            paging: {
                enabled: true,
                pageSize: 20,
                pageSizeOptions: [20, 50, 100],
            },

            scrolling: {
                infiniteScroll: false,
            },

            onGridReady: (event) => {
                if (gridHelper) {
                    gridHelper.getGridLayout().then((state) => {
                        if (!isNullOrUndefined(state)) {
                            this.restoreGridState(state);
                        }
                    });
                }
            },

            onExporting: (params) => {
                const selectedRows = this.gridApi.getSelectedRows();
                const hasData = this.gridApi.getDisplayedRowCount() > 0;

                if (
                    params.selectedOnly &&
                    (!selectedRows || selectedRows.length === 0)
                ) {
                    this.messageDialogBoxService.show(
                        "RECORD_SELECTION_REQUIRED_TO_EXPORT",
                        MESSAGE_DIALOG_BOX.OK
                    );
                    params.cancel = true;
                } else if (!hasData) {
                    const msg = params.selectedOnly
                        ? "RECORD_SELECTION_REQUIRED_TO_EXPORT"
                        : "NO_DATA_TO_EXPORT";
                    this.messageDialogBoxService.show(
                        msg,
                        MESSAGE_DIALOG_BOX.OK
                    );
                    params.cancel = true;
                } else {
                    this.shouldCancelExporting = false;
                    TipAgGridHelper.handleExporting(
                        this.gridApi,
                        params,
                        (value) => (this.isExporting = value),
                        () => this.shouldCancelExporting
                    );
                }
            },
        };

        if (isMultiSelect) {
            config.selection = {
                mode: "multiple",
                enableClickSelection: true,
                checkboxes: true,
                headerCheckbox: true,
            };
        }

        if (gridHelper) {
            this.gridHelper = gridHelper;
            config.stateStoring =
                gridHelper.initGridStateStoringForPagination();
        }

        return config;
    }

    /**
     * Setup grid configuration from input config
     */
    private setupGridConfiguration(): void {
        console.log("setupGridConfiguration called");

        if (!this.gridConfig) {
            console.warn("Grid configuration is not defined");
            return;
        }

        try {
            // Column definitions
            this.columnDefs = this.buildColumnDefs(
                this.gridConfig.columns || []
            );

            // Default column definition
            const defaultColDef: ColDef = {
                sortable: true,
                filter: "agMultiColumnFilter",
                // filter: 'agTextColumnFilter',
                filterParams: {
                    // applyMiniFilterWhileTyping: true,
                    filters: [
                        {
                            filter: "agTextColumnFilter",
                        },
                        {
                            filter: "agSetColumnFilter",
                        },
                    ],
                } as ITextFilterParams,
                resizable: this.gridConfig.allowColumnResizing !== false,
                // floatingFilter:
                //     this.gridConfig.filtering?.enableFloatingFilter !== false,
                editable: true,
                singleClickEdit: true,
                floatingFilter: true,
            };

            // Only set flex if columnAutoWidth is enabled
            if (this.gridConfig.columnAutoWidth) {
                defaultColDef.flex = 1;
            }

            this.defaultColDef = defaultColDef;

            // Selection mode
            this.rowSelection = this.gridConfig.selection?.mode || "single";

            // Pagination
            this.pagination = this.gridConfig.paging?.enabled || false;
            this.paginationPageSize = this.gridConfig.paging?.pageSize || 20;
            this.cacheBlockSize = this.gridConfig.paging?.pageSize || 20;
            
        } catch (error) {
            console.error("Error setting up grid configuration:", error);
        }
    }

    /**
     * Build AG Grid column definitions from TIP config
     */
    private buildColumnDefs(columns: TipAgGridColumn[]): (ColDef | ColGroupDef)[] {
        return columns.map((col) => {
            // Check if this is a column group (has children property)
            if ('children' in col && col.children) {
                // This is a column group
                const colGroupDef: ColGroupDef = {
                    headerName: col.headerName,
                    headerClass: col.headerClass,
                    children: this.buildColumnDefs(col.children as TipAgGridColumn[]),
                };
                console.log('Created column group:', colGroupDef.headerName, 'with', colGroupDef.children.length, 'children');
                return colGroupDef;
            }

            // This is a regular column - cast to ColDef for type safety
            // Create a new object and explicitly exclude the children property
            const column = col as any;

            const colDef: ColDef = {
                field: column.field,
                headerName: column.headerName || column.field,
                hide: column.hide,
                width: column.width,
                minWidth: column.minWidth,
                maxWidth: column.maxWidth,
                pinned: column.pinned,
                sortable: column.sortable === true ? true : false,
                filter: column.filter !== false ? (column.filter || undefined) : false,
                resizable: column.resizable !== false,
                editable: column.editable !== undefined ? column.editable : undefined,
                cellClass: column.cellClass,
                cellClassRules: column.cellClassRules,
                headerClass: column.headerClass,
                valueGetter: column.valueGetter,
                valueFormatter: column.valueFormatter,
                valueSetter: column.valueSetter,
                cellRenderer: column.cellRenderer,
                cellRendererParams: column.cellRendererParams,
                cellEditor: column.cellEditor,
                cellEditorParams: column.cellEditorParams,
                filterParams: column.filterParams,
                spanRows: column.spanRows,
                singleClickEdit: column.singleClickEdit,
                suppressHeaderMenuButton: column.suppressHeaderMenuButton,
                suppressHeaderFilterButton: column.suppressHeaderFilterButton,
                // Checkbox selection properties
                checkboxSelection: column.checkboxSelection,
                headerCheckboxSelection: column.headerCheckboxSelection,
                // Row drag properties
                rowDrag: column.rowDrag,
                // Column group show property
                columnGroupShow: column.columnGroupShow,
            };

            // Explicitly ensure children property is not passed through
            // This prevents AG Grid from seeing a children property on regular columns
            delete (colDef as any).children;
            return colDef;
        });
    }

    /**
     * Handle grid ready event
     */
    onGridReady(params: GridReadyEvent): void {
        if (!params || !params.api) {
            return;
        }

        this.gridApi = params.api;

        if (this.gridHelper) {
            this.gridHelper.onGridReady(this.gridApi);
        }

        // Call user-defined onGridReady
        if (this.gridConfig && this.gridConfig.onGridReady) {
            this.gridConfig.onGridReady(params);
        }

        // Setup server-side datasource if using remote operations
        if (
            this.gridConfig &&
            this.gridConfig.remoteOperations?.paging &&
            this.gridConfig.dataSource
        ) {
            this.setupServerSideDatasource();
        }
    }

    /**
     * Setup server-side datasource for pagination
     */
    private setupServerSideDatasource(): void {
        // This would integrate with the custom store pattern
        // Implementation depends on the specific query function setup
        console.log(
            "Server-side datasource setup - to be implemented based on query builder"
        );
    }

    /**
     * Handle first data rendered
     */
    onFirstDataRendered(params: FirstDataRenderedEvent): void {
        if (!params || !params.api) {
            return;
        }

        // Auto-size columns if configured
        if (this.gridConfig && this.gridConfig.columnAutoWidth) {
            try {
                params.api.sizeColumnsToFit();
            } catch (error) {
                console.warn("Could not size columns to fit:", error);
            }
        }

        // Call user-defined handler
        if (this.gridConfig && this.gridConfig.onFirstDataRendered) {
            this.gridConfig.onFirstDataRendered(params);
        }

        // Apply TIP-specific styling
        this.applyTipStyling();
    }

    /**
     * Apply TIP-specific styling to grid
     */
    private applyTipStyling(): void {
        if (!this.gridApi) {
            return;
        }

        // Apply filtered column header colors
        setTimeout(() => {
            try {
                const filterModel = this.gridApi.getFilterModel();
                const hasFilters = Object.keys(filterModel).length > 0;

                if (hasFilters) {
                    // Mark filtered columns with TIP color (#FAD6D3)
                    const headers =
                        document.querySelectorAll(".ag-header-cell");
                    headers.forEach((header) => {
                        const colId = header.getAttribute("col-id");
                        if (colId && filterModel[colId]) {
                            (header as HTMLElement).style.backgroundColor =
                                "#FAD6D3";
                            (header as HTMLElement).style.color = "#000000";
                        }
                    });
                }
            } catch (error) {
                console.warn("Could not apply TIP styling:", error);
            }
        }, 0);
    }

    /**
     * Handle row click event
     */
    onRowClicked(event: RowClickedEvent): void {
        if (!event.data) {
            return;
        }

        // Double-click detection
        if (
            this.rowClickTracker?.clickTimerId &&
            this.rowClickTracker.lastRowClickedId ===
                event.data[this.getKeyExpr()]
        ) {
            clearTimeout(this.rowClickTracker.clickTimerId);
            this.rowClickTracker = {};
            // Double-click detected
            if (this.gridConfig.onRowClick) {
                this.gridConfig.onRowClick({
                    ...event,
                    type: "doubleClick",
                } as any);
            }
        } else {
            this.rowClickTracker.lastRowClickedId =
                event.data[this.getKeyExpr()];
            this.rowClickTracker.clickTimerId = window.setTimeout(() => {
                // Single click
                if (this.gridConfig.onRowClick) {
                    this.gridConfig.onRowClick(event);
                }
                this.rowClickTracker = {};
            }, 350);
        }
    }

    /**
     * Handle cell click event
     */
    onCellClicked(event: CellClickedEvent): void {
        if (this.gridConfig.onCellClick) {
            this.gridConfig.onCellClick(event);
        }
    }

    /**
     * Handle selection changed event
     */
    onSelectionChanged(event: SelectionChangedEvent): void {
        if (this.gridConfig.onSelectionChanged) {
            this.gridConfig.onSelectionChanged(event);
        }
    }

    /**
     * Handle cell editing started event
     */
    onCellEditingStarted(event: any): void {
        if (this.gridConfig.onCellEditingStarted) {
            this.gridConfig.onCellEditingStarted(event);
        }
    }

    /**
     * Handle cell value changed event
     */
    onCellValueChanged(event: CellValueChangedEvent): void {
        // Save scroll position before updating
        const scrollTop = this.getScrollPosition();

        // Call user-defined handler
        if (this.gridConfig.onCellValueChanged) {
            this.gridConfig.onCellValueChanged(event);
        }

        // Restore scroll position after update
        setTimeout(() => {
            this.setScrollPosition(scrollTop);
        }, 0);
    }

    /**
     * Handle row drag end event
     */
    onRowDragEnd(event: any): void {
        // Call user-defined handler
        if (this.gridConfig.onRowDragEnd) {
            this.gridConfig.onRowDragEnd(event);
        }
    }

    /**
     * Get current scroll position
     */
    private getScrollPosition(): number {
        const viewport = document.querySelector(".ag-body-viewport");
        return viewport ? viewport.scrollTop : 0;
    }

    /**
     * Set scroll position
     */
    private setScrollPosition(scrollTop: number): void {
        const viewport = document.querySelector(".ag-body-viewport");
        if (viewport) {
            viewport.scrollTop = scrollTop;
        }
    }

    /**
     * Process data from clipboard for paste operations
     * Handles full row paste and cell-based paste
     */
    processDataFromClipboard = (
        params: ProcessDataFromClipboardParams
    ): string[][] | null => {
        const data = params.data;
        const focusedCell = params.api.getFocusedCell();

        // Full row paste: when pasting a full row (12+ columns indicates row copy from checkbox selection)
        if (focusedCell && data[0] && data[0].length >= 12) {
            const selectedNodes = params.api.getSelectedNodes();
            if (selectedNodes && selectedNodes.length > 0) {
                const columnDefs = params.api.getColumnDefs() || [];
                const fields = columnDefs
                    .map((col: any) => col.field)
                    .filter((f) => f);

                selectedNodes.forEach((node, nodeIndex) => {
                    if (node.data && data[nodeIndex]) {
                        const rowData = data[nodeIndex];
                        fields.forEach((field, index) => {
                            if (rowData[index] !== undefined) {
                                let processedValue: any = rowData[index];

                                // Extract actual values from composite values with __SPAN__
                                if (
                                    typeof processedValue === "string" &&
                                    processedValue.includes("__SPAN__")
                                ) {
                                    const parts =
                                        processedValue.split("__SPAN__");
                                    processedValue =
                                        parts.length > 1
                                            ? parts[1]
                                            : processedValue;
                                }

                                // Convert numeric fields
                                const numericFields = [
                                    "severity",
                                    "occurrence",
                                    "detection",
                                    "rpn",
                                ];
                                if (numericFields.includes(field)) {
                                    processedValue =
                                        Number(processedValue) || 1;
                                }

                                node.setDataValue(field, processedValue);
                            }
                        });
                    }
                });
                return null; // Prevent default paste
            }
        }

        // Standard cell-based paste
        return data;
    };

    /**
     * Process cell from clipboard for single cell paste
     * Extracts values from composite __SPAN__ format
     */
    processCellFromClipboard = (params: ProcessCellForExportParams): any => {
        let value = params.value;

        // Extract actual values from composite values with __SPAN__
        if (typeof value === "string" && value.includes("__SPAN__")) {
            const parts = value.split("__SPAN__");
            value = parts.length > 1 ? parts[1] : value;
        }

        return value;
    };

    /**
     * Get key expression for row identification
     */
    private getKeyExpr(): string {
        const keyExpr = this.gridConfig.keyExpr;
        if (Array.isArray(keyExpr)) {
            return keyExpr[0]; // Use first key for composite keys
        }
        return keyExpr || "id";
    }

    /**
     * Get grid API instance
     */
    getGridApi(): GridApi {
        return this.gridApi;
    }

    /**
     * Restore grid state from saved state object
     */
    private restoreGridState(state: any): void {
        if (!state || !this.gridApi) {
            return;
        }

        try {
            if (state.columnState) {
                this.gridApi.applyColumnState({
                    state: state.columnState,
                    applyOrder: true,
                });
            }
            if (state.filterModel) {
                this.gridApi.setFilterModel(state.filterModel);
            }
            // Sort model is restored via columnState in AG Grid v34
            if (state.pageSize) {
                this.paginationPageSize = state.pageSize;
            }
        } catch (error) {
            console.error("Error restoring grid state:", error);
        }
    }

    /**
     * Export grid to Excel
     */
    exportToExcel(selectedOnly: boolean = false): void {
        const params: TipAgGridExportParams = {
            fileName: this.gridConfig.export?.fileName || "DataFile",
            selectedOnly: selectedOnly,
            cancel: false,
        };

        if (this.gridConfig.onExporting) {
            this.gridConfig.onExporting(params);
        }

        if (!params.cancel) {
            TipAgGridHelper.handleExporting(
                this.gridApi,
                params,
                (value) => (this.isExporting = value),
                () => this.shouldCancelExporting
            );
        }
    }

    /**
     * Clear grid settings (filters, sorting, grouping)
     */
    clearGridSettings(): void {
        if (this.gridApi) {
            this.gridApi.setFilterModel(null);
            // Clear sorting by resetting column state
            this.gridApi.applyColumnState({ defaultState: { sort: null } });

            if (this.gridHelper && this.gridHelper.genericConfigName) {
                sessionStorage.removeItem(this.gridHelper.genericConfigName);
            }

            this.gridApi.refreshCells();
        }
    }

    /**
     * Refresh grid data
     */
    refreshGrid(): void {
        if (this.gridApi) {
            this.gridApi.refreshCells();
        }
    }

    /**
     * Get selected rows
     */
    getSelectedRows<T>(): T[] {
        if (this.gridApi) {
            return this.gridApi.getSelectedRows();
        }
        return [];
    }

    /**
     * Set selected rows by keys
     */
    setSelectedRows(keys: any[]): void {
        if (!this.gridApi) {
            return;
        }

        this.gridApi.forEachNode((node) => {
            const nodeKey = node.data[this.getKeyExpr()];
            if (keys.includes(nodeKey)) {
                node.setSelected(true);
            }
        });
    }

    /**
     * Get DevExtreme-compatible grid instance wrapper
     * This provides a compatibility layer for existing DevExtreme code
     */
    getGridInstance(): any {
        const gridApi = this.gridApi;
        const keyExpr = this.getKeyExpr();

        return {
            // Basic DevExtreme API compatibility
            getSelectedRowsData: () => {
                return gridApi ? gridApi.getSelectedRows() : [];
            },
            getVisibleRows: () => {
                const rows: any[] = [];
                if (gridApi) {
                    gridApi.forEachNodeAfterFilterAndSort((node, index) => {
                        rows.push({
                            data: node.data,
                            rowIndex: index,
                            key: node.data[keyExpr],
                        });
                    });
                }
                return rows;
            },
            selectRowsByIndexes: (indexes: number[]) => {
                if (!gridApi) return Promise.resolve();
                gridApi.deselectAll();
                indexes.forEach((index) => {
                    const node = gridApi.getDisplayedRowAtIndex(index);
                    if (node) {
                        node.setSelected(true);
                    }
                });
                return Promise.resolve();
            },
            selectRows: (keys: any[], preserve: boolean) => {
                if (!gridApi) return;
                if (!preserve) {
                    gridApi.deselectAll();
                }
                gridApi.forEachNode((node) => {
                    if (keys.includes(node.data[keyExpr])) {
                        node.setSelected(true);
                    }
                });
            },
            clearSelection: () => {
                if (gridApi) {
                    gridApi.deselectAll();
                }
            },
            getRowIndexByKey: (key: any) => {
                let rowIndex = -1;
                if (gridApi) {
                    gridApi.forEachNode((node, index) => {
                        if (
                            node.data[keyExpr] === key ||
                            node.data[keyExpr] === key[keyExpr]
                        ) {
                            rowIndex = index;
                        }
                    });
                }
                return rowIndex;
            },
            getKeyByRowIndex: (index: number) => {
                if (!gridApi) return null;
                const node = gridApi.getDisplayedRowAtIndex(index);
                return node ? node.data : null;
            },
            saveEditData: () => {
                // AG Grid doesn't need explicit save for cell editing
                return Promise.resolve();
            },
            focus: (element: any) => {
                // Placeholder for focus functionality
                console.log("Focus called (AG Grid compatibility layer)");
            },
            editCell: (rowIndex: number, field: string) => {
                if (gridApi) {
                    gridApi.startEditingCell({ rowIndex, colKey: field });
                }
            },
            getCellElement: (rowIndex: number, field: string) => {
                // Return a placeholder element
                return document.createElement("div");
            },
            cellValue: (rowIndex: number, field: string, value?: any) => {
                if (!gridApi) return;
                const node = gridApi.getDisplayedRowAtIndex(rowIndex);
                if (node && value !== undefined) {
                    node.setDataValue(field, value);
                }
            },
            getSelectedRowKeys: () => {
                const selectedRows = gridApi ? gridApi.getSelectedRows() : [];
                return selectedRows.map((row: any) => row[keyExpr]);
            },
            cancelEditData: () => {
                if (gridApi) {
                    gridApi.stopEditing(true);
                }
            },
            // Add gridApi reference for direct access
            _gridApi: gridApi,
            api: gridApi, // Expose gridApi as 'api' for AG Grid compatibility
        };
    }
}
