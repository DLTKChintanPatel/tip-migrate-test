import {
    Component,
    Input,
    ViewChild,
    OnInit,
    OnChanges,
    SimpleChanges,
    inject,
} from "@angular/core";
import { CommonModule } from "@angular/common";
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
    SideBarDef,
} from "ag-grid-community";

// Register AG Grid modules
ModuleRegistry.registerModules([
    AllCommunityModule,
    SelectEditorModule,
]);

import {
    TipAgGridConfig,
    TipAgGridColumn,
    TipAgGridRowClickTrackerType,
    TipPaginatedAgGridStateInfo,
} from "./tip-ag-grid.types";
import { TipAgGridHelper } from "./tip-ag-grid-helper.util";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import * as ExcelJS from 'exceljs';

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
    standalone: true,
    imports: [CommonModule, AgGridAngular],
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
    rowGroupPanelShow = 'always';

    // Pagination
    paginationPageSize = 20;
    cacheBlockSize = 20;
    pagination = false;

    // Row click tracking for double-click detection
    rowClickTracker?: TipAgGridRowClickTrackerType;

    // Selection tracking
    shouldTriggerGridSelectionChange = true;

    // Filter tracking
    activeFilterCount = 0;
    hasActiveFilters = false;

    // Auto-edit on tab navigation
    enableAutoEditOnTab = false;

    statusBar = {
    statusPanels: [
      { statusPanel: 'agTotalRowCountComponent' },
      { statusPanel: 'agFilteredRowCountComponent' },
      { statusPanel: 'agSelectedRowCountComponent' },
      { statusPanel: 'agAggregationComponent' },
        ],
    };

      sideBar: SideBarDef | string | string[] | boolean | null = {
    toolPanels: [
      {
        id: 'columns',
        labelDefault: 'Columns',
        labelKey: 'columns',
        iconKey: 'columns',
        toolPanel: 'agColumnsToolPanel',
        toolPanelParams: {
          suppressValues: true,
        },
      },
    ],
  };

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
     * Setup grid configuration from input config
     */
    private setupGridConfiguration(): void {

        if (!this.gridConfig) {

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
                resizable: this.gridConfig.allowColumnResizing !== false,
                editable: true,
                enableRowGroup: true,
                singleClickEdit: true,
                floatingFilter: true,
                filter: "agTextColumnFilter",
                spanRows: true,
                wrapHeaderText: true,
                autoHeaderHeight: true,
                // wrapText: true,
                // autoHeight: true,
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

            // Auto-edit on tab navigation
            this.enableAutoEditOnTab = this.gridConfig.enableAutoEditOnTab || false;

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
                const colGroupDef: ColGroupDef = {
                    headerName: col.headerName,
                    headerClass: col.headerClass,
                    children: this.buildColumnDefs(col.children as TipAgGridColumn[]),
                };
                return colGroupDef;
            }

            // This is a regular column - cast to ColDef for type safety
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
                cellStyle: column.cellStyle,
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
                checkboxSelection: column.checkboxSelection,
                headerCheckboxSelection: column.headerCheckboxSelection,
                rowDrag: column.rowDrag,
                columnGroupShow: column.columnGroupShow,
                wrapText: column.wrapText,
                autoHeight: column.autoHeight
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
     * Handle filter changed event
     * Updates the filter count badge when filters are applied or removed
     */
    onFilterChanged(event: any): void {
        if (this.gridApi) {
            const filterModel = this.gridApi.getFilterModel();
            this.activeFilterCount = Object.keys(filterModel).length;
            this.hasActiveFilters = this.activeFilterCount > 0;
        }
    }

    /**
     * Handle Tab key navigation - automatically start editing the next cell
     * This provides Excel-like behavior where Tab moves and enters edit mode
     */
    tabToNextCell = (params: any): any => {
        const nextCell = params.nextCellPosition;

        if (nextCell && this.enableAutoEditOnTab && this.gridApi) {
            setTimeout(() => {
                const colDef = nextCell.column.colDef;
                let isEditable = colDef.editable;

                // Evaluate editable function if needed
                if (typeof isEditable === 'function') {
                    const node = this.gridApi.getDisplayedRowAtIndex(nextCell.rowIndex);
                    if (node) {
                        isEditable = colDef.editable({
                            data: node.data,
                            node: node,
                            column: nextCell.column,
                            colDef: colDef,
                            api: this.gridApi
                        });
                    }
                }

                // Start editing if cell is editable
                if (isEditable) {
                    this.gridApi.setFocusedCell(nextCell.rowIndex, nextCell.column);
                    this.gridApi.startEditingCell({
                        rowIndex: nextCell.rowIndex,
                        colKey: nextCell.column.colId,
                        key: null
                    });
                }
            }, 50);
        }

        return nextCell;
    };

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
     * Clear all active filters on the grid
     * This method only clears filters, leaving sorting and other settings intact
     */
    clearAllFilters(): void {
        if (this.gridApi) {
            this.gridApi.setFilterModel(null);
        }
    }

    /**
     * Export grid data to Excel with styling, cell merging, and formatting
     */
    async exportToExcel(): Promise<void> {
        if (!this.rowData || this.rowData.length === 0) {
            alert('No data to export');
            return;
        }

        // Get visible columns (exclude checkbox, rowDrag)
        const columns = this.columnDefs.filter((col: any) => {
            if (!col.field) return true;
            if (col.field === 'checkbox' || col.field === 'rowDrag') return false;
            return true;
        });

        // Flatten column groups and prepare headers
        const { flatColumns, firstHeaderRow, secondHeaderRow, columnGroups } = this.prepareHeaders(columns);

        if (!flatColumns || flatColumns.length === 0) {
            alert('No valid columns to export');
            return;
        }

        const workbook = new ExcelJS.Workbook();
        const sheetName = this.gridConfig?.export?.fileName || 'Grid Export';
        const worksheet = workbook.addWorksheet(sheetName);

        // Add first header row with styling
        const headerRow1 = worksheet.addRow(firstHeaderRow);
        headerRow1.eachCell((cell) => {
            cell.font = { bold: true, size: 11 };
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FFCCCCCC' }
            };
            cell.alignment = { horizontal: 'center', vertical: 'middle' };
            cell.border = {
                top: { style: 'thin' },
                bottom: { style: 'thin' },
                left: { style: 'thin' },
                right: { style: 'thin' }
            };
        });

        // Add second header row with styling
        const headerRow2 = worksheet.addRow(secondHeaderRow);
        headerRow2.eachCell((cell) => {
            cell.font = { bold: true, size: 11 };
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FFCCCCCC' }
            };
            cell.alignment = { horizontal: 'center', vertical: 'middle' };
            cell.border = {
                top: { style: 'thin' },
                bottom: { style: 'thin' },
                left: { style: 'thin' },
                right: { style: 'thin' }
            };
        });

        // Merge header cells for column groups
        columnGroups.forEach((group: any) => {
            if (group.start < group.end) {
                worksheet.mergeCells(1, group.start + 1, 1, group.end + 1);
            }
        });

        // Merge non-grouped headers vertically
        const groupedColumns = new Set<number>();
        columnGroups.forEach((group: any) => {
            for (let i = group.start; i <= group.end; i++) {
                groupedColumns.add(i);
            }
        });

        flatColumns.forEach((col: any, index: number) => {
            if (!groupedColumns.has(index)) {
                worksheet.mergeCells(1, index + 1, 2, index + 1);
            }
        });

        // Add data rows
        this.rowData.forEach((row: any) => {
            const dataRow: any[] = [];
            flatColumns.forEach((col: any) => {
                let cellValue = this.getCellValue(row, col);

                if (typeof cellValue === 'string' && cellValue.includes('__SPAN__')) {
                    const parts = cellValue.split('__SPAN__');
                    cellValue = parts.length > 1 ? parts[1] : parts[0];
                }

                if (cellValue instanceof Date) {
                    cellValue = cellValue.toLocaleDateString('en-US', {
                        month: '2-digit',
                        day: '2-digit',
                        year: 'numeric',
                    });
                }

                cellValue = this.sanitizeCellValue(cellValue);

                dataRow.push(cellValue);
            });

            const excelRow = worksheet.addRow(dataRow);
            excelRow.eachCell((cell) => {
                cell.alignment = { horizontal: 'center', vertical: 'top' };
                cell.border = {
                    top: { style: 'thin' },
                    bottom: { style: 'thin' },
                    left: { style: 'thin' },
                    right: { style: 'thin' }
                };
            });
        });

        // Apply cell merging for spanning columns
        try {
            this.applyCellMergingExcelJS(worksheet, flatColumns);
        } catch (error) {
            console.warn('Cell merging skipped due to error:', error);
        }

        // Set column widths (AutoFit)
        flatColumns.forEach((col: any, colIndex: number) => {
            let maxWidth = (col.headerName || col.field || '').length;

            this.rowData.forEach((row: any) => {
                let cellValue = this.getCellValue(row, col);

                if (typeof cellValue === 'string' && cellValue.includes('__SPAN__')) {
                    const parts = cellValue.split('__SPAN__');
                    cellValue = parts.length > 1 ? parts[1] : parts[0];
                }

                if (cellValue instanceof Date) {
                    cellValue = cellValue.toLocaleDateString('en-US', {
                        month: '2-digit',
                        day: '2-digit',
                        year: 'numeric',
                    });
                }

                const cellLength = (cellValue?.toString() || '').length;
                if (cellLength > maxWidth) {
                    maxWidth = cellLength;
                }
            });

            worksheet.getColumn(colIndex + 1).width = Math.max(10, Math.min(maxWidth + 2, 50));
        });

        // Generate and download file
        const filename = `${sheetName}.xlsx`;
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        const url = window.URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = filename;
        anchor.click();
        window.URL.revokeObjectURL(url);
    }

    /**
     * Prepare headers for export (flatten column groups)
     */
    private prepareHeaders(columns: any[]): any {
        const flatColumns: any[] = [];
        const firstHeaderRow: string[] = [];
        const secondHeaderRow: string[] = [];
        const columnGroups: any[] = [];

        columns.forEach((col: any) => {
            if (col.children && Array.isArray(col.children)) {
                // Column group
                const groupStart = flatColumns.length;
                col.children.forEach((child: any) => {
                    if (child.field) {
                        flatColumns.push(child);
                        firstHeaderRow.push(col.headerName || '');
                        secondHeaderRow.push(child.headerName || child.field);
                    }
                });
                const groupEnd = flatColumns.length - 1;
                if (groupEnd >= groupStart) {
                    columnGroups.push({
                        headerName: col.headerName,
                        start: groupStart,
                        end: groupEnd,
                    });
                }
            } else if (col.field) {
                // Regular column
                flatColumns.push(col);
                firstHeaderRow.push(col.headerName || col.field);
                secondHeaderRow.push(col.headerName || col.field);
            }
        });

        return { flatColumns, firstHeaderRow, secondHeaderRow, columnGroups };
    }

    /**
     * Get cell value from row data using column definition
     */
    private getCellValue(row: any, col: any): any {
        if (col.valueGetter && typeof col.valueGetter === 'function') {
            return col.valueGetter({ data: row });
        }
        return row[col.field];
    }

    /**
     * Sanitize cell value for Excel export
     */
    private sanitizeCellValue(cellValue: any): any {
        if (cellValue === null || cellValue === undefined || cellValue === '') {
            return '';
        }

        // Handle strings
        if (typeof cellValue === 'string') {
            // Remove control characters and invalid XML characters
            let sanitized = cellValue.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();

            // Limit length to Excel's cell limit
            if (sanitized.length > 32767) {
                sanitized = sanitized.substring(0, 32767);
            }

            // Try to convert to number if it looks like a number
            const numValue = Number(sanitized);
            if (!isNaN(numValue) && sanitized !== '') {
                return numValue;
            }

            return sanitized;
        }

        // Handle numbers
        if (typeof cellValue === 'number') {
            // Ensure number is valid (not Infinity or NaN)
            return isFinite(cellValue) ? cellValue : '';
        }

        // Handle objects (convert to string)
        if (typeof cellValue === 'object') {
            return String(cellValue);
        }

        return cellValue;
    }

    /**
     * Apply cell merging for spanning columns
     */
    private applyCellMergingExcelJS(worksheet: any, flatColumns: any[]): void {
        // Track merge ranges for each column
        const mergeCandidates: { [key: number]: { start: number; end: number; value: any }[] } = {};

        // Only skip columns that explicitly have spanRows: false
        flatColumns.forEach((col: any, colIndex: number) => {
            if (col.spanRows === false) {
                return;
            }
            mergeCandidates[colIndex] = [];
        });

        // Identify consecutive rows with same values for merging
        this.rowData.forEach((row: any, rowIndex: number) => {
            const dataRowIndex = rowIndex + 3; // +3 for two header rows (1-based indexing in ExcelJS)

            flatColumns.forEach((col: any, colIndex: number) => {
                if (mergeCandidates[colIndex] === undefined) {
                    return;
                }

                let value = this.getCellValue(row, col);

                // Handle __SPAN__ delimiter - extract the spanning key
                let spanKey = value;
                if (typeof value === 'string' && value.includes('__SPAN__')) {
                    const parts = value.split('__SPAN__');
                    spanKey = parts[0];
                }

                const lastMerge = mergeCandidates[colIndex][mergeCandidates[colIndex].length - 1];

                const canExtendMerge =
                    lastMerge &&
                    lastMerge.value === spanKey &&
                    lastMerge.end === dataRowIndex - 1;

                if (canExtendMerge) {
                    lastMerge.end = dataRowIndex;
                } else {
                    mergeCandidates[colIndex].push({
                        start: dataRowIndex,
                        end: dataRowIndex,
                        value: spanKey,
                    });
                }
            });
        });

        // Apply merges to worksheet
        Object.keys(mergeCandidates).forEach((key: any) => {
            const colIndex = parseInt(key);

            mergeCandidates[colIndex].forEach((range: any) => {
                // Only merge if there are at least 2 consecutive rows
                if (range.start < range.end) {
                    worksheet.mergeCells(range.start, colIndex + 1, range.end, colIndex + 1);
                }
            });
        });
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
