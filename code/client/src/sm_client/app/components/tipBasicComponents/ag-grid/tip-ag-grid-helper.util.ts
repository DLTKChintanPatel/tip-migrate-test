import { GridApi, IServerSideGetRowsParams } from "ag-grid-community";
import { TipAgGridComponent } from "./tip-ag-grid.component";
import {
    TipAgGridColumn,
    TipAgGridCustomStoreParams,
    TipAgGridServerSideDatasource,
    TipAgGridExportParams,
} from "./tip-ag-grid.types";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { isNullOrEmpty, isNullOrUndefined } from "../../../utils/objectUtils";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { dateToFrmtDateYyyyMmDd } from "src/sm_client/app/utils/dateUtils";
import { ColumnMappingUtil } from "../grid/columnMappingUtil.util";
import lodash from "lodash";

/**
 * Helper utility class for TIP AG Grid
 * Provides common functionality for grid operations, state management, and data handling
 */
export class TipAgGridHelper {
    gridApi?: GridApi;
    genericConfigName: string;
    gridContainer: string;
    angularDataService: AngularDataService;

    constructor(
        angularDataService: AngularDataService,
        gridContainer: string,
        genericConfigName: string
    ) {
        this.angularDataService = angularDataService;
        this.gridContainer = gridContainer;
        this.genericConfigName = genericConfigName;
    }

    /**
     * Initialize grid APIs after grid is ready
     */
    onGridReady(gridApi: GridApi): void {
        this.gridApi = gridApi;
    }

    /**
     * Save grid state to session storage
     */
    saveGridState(): void {
        if (!this.gridApi || !this.genericConfigName) {
            return;
        }

        const state = {
            columnState: this.gridApi.getColumnState(),
            filterModel: this.gridApi.getFilterModel(),
            sortModel: this.gridApi.getState()?.sort,
        };

        sessionStorage.setItem(this.genericConfigName, JSON.stringify(state));
    }

    /**
     * Restore grid state from session storage
     */
    restoreGridState(): void {
        if (!this.gridApi || !this.genericConfigName) {
            return;
        }

        const stateJson = sessionStorage.getItem(this.genericConfigName);
        if (!stateJson) {
            return;
        }

        try {
            const state = JSON.parse(stateJson);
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
        } catch (error) {
            console.error("Error restoring grid state:", error);
        }
    }

    /**
     * Clear grid state from session storage
     */
    clearGridState(): void {
        if (this.genericConfigName) {
            sessionStorage.removeItem(this.genericConfigName);
        }
    }

    /**
     * Initialize grid state storing for paginated grids
     */
    initGridStateStoringForPagination() {
        return {
            enabled: true,
            type: "sessionStorage" as const,
            storageKey: this.genericConfigName,
            savingTimeout: 2000,
        };
    }

    /**
     * Get grid layout from session storage
     */
    async getGridLayout(): Promise<any> {
        if (!this.genericConfigName) {
            return null;
        }

        const stateJson = sessionStorage.getItem(this.genericConfigName);
        if (!stateJson) {
            return null;
        }

        try {
            return JSON.parse(stateJson);
        } catch (error) {
            console.error("Error parsing grid layout:", error);
            return null;
        }
    }

    /**
     * Flash (clear) selected grid configuration
     */
    flashSelectedGridConfig(): void {
        this.clearGridState();
        if (this.gridApi) {
            this.gridApi.setFilterModel(null);
            // Clear sorting by resetting column state
            this.gridApi.applyColumnState({ defaultState: { sort: null } });
        }
    }

    /**
     * Scroll to a specific row and page
     */
    static scrollToSelectedListRowAndPage(
        gridApi: GridApi,
        rowIndex: number,
        rowKey?: any
    ): void {
        if (rowIndex >= 0 && gridApi) {
            gridApi.ensureIndexVisible(rowIndex, "middle");
            if (rowKey) {
                const rowNode = gridApi.getRowNode(rowKey);
                if (rowNode) {
                    rowNode.setSelected(true, true);
                }
            }
        }
    }

    /**
     * Scroll to selected row
     */
    static scrollToSelectedListRowStandard(
        gridApi: GridApi,
        rowKey?: any
    ): void {
        if (!gridApi) {
            return;
        }

        const selectedNodes = gridApi.getSelectedNodes();
        if (selectedNodes && selectedNodes.length > 0) {
            const rowNode = rowKey
                ? gridApi.getRowNode(rowKey)
                : selectedNodes[0];
            if (rowNode) {
                gridApi.ensureNodeVisible(rowNode, "middle");
            }
        }
    }

    /**
     * Check if new filter or sort has been applied
     */
    static isNewFilterOrSortApplied(
        previousFilter: any,
        newFilter: any,
        previousSortOption: any,
        newSortOption: any
    ): boolean {
        if (!previousFilter && !newFilter) {
            newFilter = null;
            previousFilter = null;
        }
        if (!previousSortOption && !newSortOption) {
            newSortOption = null;
            previousSortOption = null;
        }
        const isFilterChanged = !lodash.isEqual(previousFilter, newFilter);
        const isSortChanged = !lodash.isEqual(
            previousSortOption,
            newSortOption
        );
        return isFilterChanged || isSortChanged;
    }

    /**
     * Get additional grid columns from dynamic fields
     */
    static getAdditionalGridColumns(
        lang: Map<string, string>,
        gridDataList: any[],
        gridColumns: TipAgGridColumn[],
        fieldsToIgnore: string[]
    ): TipAgGridColumn[] {
        if (!fieldsToIgnore) {
            fieldsToIgnore = [];
        }

        let addon;
        if (
            gridDataList &&
            gridDataList[0] &&
            gridDataList[0].additionalFields
        ) {
            addon = gridDataList[0].additionalFields;
        }
        if (listNullOrEmpty(addon)) {
            return gridColumns;
        }

        for (let i = 0; i < addon.length; i++) {
            if (fieldsToIgnore.includes(addon[i].displayName)) {
                continue;
            }
            const name = "AD-" + addon[i].displayName;
            const field = "additionalFields[" + i + "].customValue";
            const display =
                lang && lang[addon[i].displayName]
                    ? lang[addon[i].displayName]
                    : addon[i].displayName.trim();
            let type: "text" | "number" | "date" | "dateTime" = "text";

            if (
                addon[i].name.includes("DATE_TIME_VALUE") &&
                addon[i].displayName !== "DATE_CODE"
            ) {
                type = "dateTime";
            } else if (
                addon[i].name.includes("DATE_VALUE") &&
                addon[i].displayName !== "DATE_CODE"
            ) {
                type = "date";
            } else if (addon[i].name.includes("NUMBER")) {
                type = "number";
            }

            const column: TipAgGridColumn = {
                field: field,
                headerName: display,
                id: name,
                filter:
                    type === "number"
                        ? "agNumberColumnFilter"
                        : type === "date" || type === "dateTime"
                        ? "agDateColumnFilter"
                        : "agTextColumnFilter",
                sortable: true,
                resizable: true,
            };

            gridColumns.push(column);
            ColumnMappingUtil.setMapping(field, {
                name: addon[i].displayName,
                type: type as any,
            });
        }

        return gridColumns;
    }

    /**
     * Update grid columns dynamically
     */
    static updateGridColumns(
        gridComponent: TipAgGridComponent,
        columns: TipAgGridColumn[]
    ): void {
        if (gridComponent && gridComponent.gridApi) {
            gridComponent.gridApi.setGridOption("columnDefs", columns);
        }
    }

    /**
     * Scroll to top and select first record
     */
    static scrollToTopAndSelectFirstRecord(gridApi: GridApi): void {
        if (!gridApi) {
            return;
        }

        setTimeout(() => {
            gridApi.ensureIndexVisible(0, "top");
            const firstRowNode = gridApi.getDisplayedRowAtIndex(0);
            if (firstRowNode) {
                firstRowNode.setSelected(true, true);
            }
        }, 100);
    }

    /**
     * Handle grid exporting to Excel
     */
    static async handleExporting(
        gridApi: GridApi,
        params: TipAgGridExportParams,
        isExportingCallback: (value: boolean) => void,
        shouldCancelExporting?: () => boolean
    ): Promise<void> {
        isExportingCallback(true);

        try {
            const fileName = params.fileName || "DataFile";
            const workbook = new Workbook();
            const worksheet = workbook.addWorksheet(fileName);

            // Get data to export
            const rowData: any[] = [];
            const columnDefs = gridApi.getColumnDefs() || [];
            const visibleColumns = columnDefs.filter(
                (col: any) => col.field && !col.hide
            );

            if (params.selectedOnly) {
                const selectedRows = gridApi.getSelectedRows();
                rowData.push(...selectedRows);
            } else {
                gridApi.forEachNode((node) => {
                    if (node.data) {
                        rowData.push(node.data);
                    }
                });
            }

            if (rowData.length === 0) {
                isExportingCallback(false);
                return;
            }

            // Add header row
            const headers = visibleColumns.map(
                (col: any) => col.headerName || col.field
            );
            worksheet.addRow(headers);

            // Add data rows
            rowData.forEach((row) => {
                const rowValues = visibleColumns.map((col: any) => {
                    let value = row[col.field];
                    // Handle dates
                    if (value instanceof Date) {
                        value = dateToFrmtDateYyyyMmDd(value);
                    }
                    return value;
                });
                worksheet.addRow(rowValues);
            });

            // Auto-size columns
            worksheet.columns.forEach((column) => {
                let maxLength = 0;
                column.eachCell({ includeEmpty: true }, (cell) => {
                    const columnLength = cell.value
                        ? cell.value.toString().length
                        : 10;
                    if (columnLength > maxLength) {
                        maxLength = columnLength;
                    }
                });
                column.width =
                    maxLength < 10 ? 10 : maxLength > 50 ? 50 : maxLength;
            });

            if (shouldCancelExporting?.()) {
                isExportingCallback(false);
                return;
            }

            // Save file
            const buffer = await workbook.xlsx.writeBuffer();
            saveAs(
                new Blob([buffer], { type: "application/octet-stream" }),
                fileName + ".xlsx"
            );
            isExportingCallback(false);
        } catch (error) {
            console.error("Error exporting grid:", error);
            isExportingCallback(false);
        }
    }

    /**
     * Clear sort and filter from grid
     */
    clearSortAndFilter(): void {
        if (this.gridApi) {
            this.gridApi.setFilterModel(null);
            // Clear sorting by resetting column state
            this.gridApi.applyColumnState({ defaultState: { sort: null } });
            this.flashSelectedGridConfig();
        }
    }

    /**
     * Process sort selectors for additional fields
     */
    static processSortSelectors(sortModel: any[]): any[] {
        if (!sortModel || !Array.isArray(sortModel)) {
            return sortModel;
        }

        return sortModel.map((sortOption) => {
            if (
                sortOption.colId &&
                sortOption.colId.startsWith("additionalFields")
            ) {
                const mapping = ColumnMappingUtil.getMapping(sortOption.colId);
                if (
                    mapping &&
                    mapping.name &&
                    typeof mapping.name === "string"
                ) {
                    return { ...sortOption, colId: mapping.name };
                }
            }
            return sortOption;
        });
    }

    /**
     * Process filter model for additional fields
     */
    static processFilterModel(filterModel: any): any {
        if (!filterModel || typeof filterModel !== "object") {
            return filterModel;
        }

        const processedFilter: any = {};
        for (const key in filterModel) {
            if (key.startsWith("additionalFields")) {
                const mapping = ColumnMappingUtil.getMapping(key);
                if (
                    mapping &&
                    mapping.name &&
                    typeof mapping.name === "string"
                ) {
                    processedFilter[mapping.name] = filterModel[key];
                } else {
                    processedFilter[key] = filterModel[key];
                }
            } else {
                processedFilter[key] = filterModel[key];
            }
        }

        return processedFilter;
    }

    /**
     * Create server-side datasource for AG Grid
     */
    static createServerSideDatasource(
        params: TipAgGridCustomStoreParams
    ): TipAgGridServerSideDatasource {
        return {
            getRows: async (gridParams: IServerSideGetRowsParams) => {
                try {
                    const { queryParams, queryFunc, onDataLoaded } = params;

                    // Build load options from AG Grid params
                    const loadOptions: any = {
                        skip: gridParams.request.startRow,
                        take:
                            gridParams.request.endRow! -
                            gridParams.request.startRow!,
                        requireTotalCount: true,
                    };

                    // Add sorting
                    if (
                        gridParams.request.sortModel &&
                        gridParams.request.sortModel.length > 0
                    ) {
                        loadOptions.sort = TipAgGridHelper.processSortSelectors(
                            gridParams.request.sortModel
                        );
                    }

                    // Add filtering
                    if (gridParams.request.filterModel) {
                        loadOptions.filter = TipAgGridHelper.processFilterModel(
                            gridParams.request.filterModel
                        );
                    }

                    // Update query params
                    queryParams.loadOptions = loadOptions;
                    queryParams.requireTotalCount = true;

                    // Execute query
                    const response = await queryFunc(queryParams);

                    // Notify data loaded
                    if (onDataLoaded) {
                        const pageIndex = Math.floor(
                            (gridParams.request.startRow || 0) /
                                loadOptions.take
                        );
                        onDataLoaded(response, pageIndex);
                    }

                    // Return results to AG Grid
                    gridParams.success({
                        rowData: response.data || [],
                        rowCount: response.totalCount || 0,
                    });
                } catch (error) {
                    console.error("Error loading server-side data:", error);
                    gridParams.fail();
                }
            },
        };
    }

    /**
     * Get selected rows data
     */
    static getSelectedRowsData<T>(gridApi: GridApi): T[] {
        if (!gridApi) {
            return [];
        }
        return gridApi.getSelectedRows() || [];
    }

    /**
     * Process date objects in filter for server queries
     */
    static processDateObjectsInFilter(filterModel: any): any {
        if (!filterModel || typeof filterModel !== "object") {
            return filterModel;
        }

        const processedFilter: any = {};
        for (const key in filterModel) {
            const filter = filterModel[key];
            if (filter && typeof filter === "object") {
                if (filter.dateFrom instanceof Date) {
                    filter.dateFrom = dateToFrmtDateYyyyMmDd(filter.dateFrom);
                }
                if (filter.dateTo instanceof Date) {
                    filter.dateTo = dateToFrmtDateYyyyMmDd(filter.dateTo);
                }
                if (filter.filter instanceof Date) {
                    filter.filter = dateToFrmtDateYyyyMmDd(filter.filter);
                }
            }
            processedFilter[key] = filter;
        }

        return processedFilter;
    }
}
