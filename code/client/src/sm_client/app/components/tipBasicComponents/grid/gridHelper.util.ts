
import dxDataGrid, { Column, ExportingEvent, ToolbarItem } from 'devextreme/ui/data_grid';
import { TipDxListHelper } from "../abstracts/tip-dx-list-helper";
import lodash from "lodash";
import { TipGridColumn } from "./grid.types";
import { GridComponent } from "./grid.component";
import { TipPivotGridComponent } from "../tip-pivot-grid/tip-pivot-grid.component";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';
import { exportDataGrid } from 'devextreme/excel_exporter';
import { ColumnMappingUtil } from './columnMappingUtil.util';
import { isNullOrEmpty, isNullOrUndefined } from '../../../utils/objectUtils';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

export class GridHelper extends TipDxListHelper{
  
   
    constructor(angularDataService: AngularDataService, gridContainer: string, genericConfigName: string, gridInstance: dxDataGrid) {
        super(angularDataService, gridContainer, genericConfigName, gridInstance)
       
    }
    static scrollToSelectedListRowAndPage (dataGrid: dxDataGrid, rowIndex: number, rowKey?: any) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex ).then(() => {
                    setTimeout(() => {
                        this.scrollToSelectedListRowStandard(dataGrid, rowKey);
                    }, 0);
                })
            } else {
                this.scrollToSelectedListRowStandard(dataGrid);
            }
        }
    }

    static scrollToSelectedListRowStandard (dataGrid: dxDataGrid, rowKey?: any) {
        if(!rowKey) {
            rowKey = dataGrid.getSelectedRowKeys()[0]
        }
        dataGrid.navigateToRow(rowKey);
    }

    static isNewFilterOrSortApplied(previousFilter, newFilter, previousSortOption, newSortOption) {
        if (!previousFilter && !newFilter) { // why? because, lodash says null != undefined
            newFilter = null;
            previousFilter = null;
        }
        if (!previousSortOption && !newSortOption) { // why? because, lodash says null != undefined
            newSortOption = null;
            previousSortOption = null;
        }
        let isFilterChanged = !lodash.isEqual(previousFilter, newFilter);
        let isSortChanged = !lodash.isEqual(previousSortOption, newSortOption);
        return isFilterChanged || isSortChanged;
    }
    
    static getAdditionalGridColumns(lang: Map<string, string>, dataGrid: dxDataGrid, gridDataList: any[], gridColumns: TipGridColumn[], fieldsToIgnore: string[]) {
        if (!fieldsToIgnore) {
            fieldsToIgnore = [];
        }

        let addon;
        if (gridDataList && gridDataList[0] && gridDataList[0].additionalFields) {
            addon = gridDataList[0].additionalFields;
        }
        if (listNullOrEmpty(addon)) {
            return gridColumns;
        }

        let state = dataGrid.state();

        for (let i = 0; i < addon.length; i++) {
            if (fieldsToIgnore.includes(addon[i].displayName)) {
                continue;
            }
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
            let display =  this && lang[addon[i].displayName] ? lang[addon[i].displayName] : addon[i].displayName.trim();
            let type: Column["dataType"] = "string";
            if (addon[i].name.includes("DATE_TIME_VALUE") && addon[i].displayName !== "DATE_CODE") {
                type = "datetime";
            } else if (addon[i].name.includes("DATE_VALUE") && addon[i].displayName !== "DATE_CODE") { 
                type = "date";
            } else if (addon[i].name.includes("NUMBER")) {
                type = "number";
            }
            let column: TipGridColumn = {
                "name":      name,
                "alignment": 'center',
                "dataField": field,
                "dataType":  type,
                "caption":   display
            };
            gridColumns.push(column);
            ColumnMappingUtil.setMapping(field, {name: addon[i].displayName, type: type});             
        }

        dataGrid.option("columns", gridColumns as Column[]);
        dataGrid.state(state);

        for (let i = 0; i < addon.length; i++) {
            if (fieldsToIgnore.includes(addon[i].displayName)) {
                continue;
            }
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";

            let colopt = dataGrid.columnOption(name);
            if (colopt) {
                let index = colopt.index;
                dataGrid.columnOption(index, 'dataField', field);
            }
            if(isNullOrEmpty(ColumnMappingUtil.getMapping(field))){
                ColumnMappingUtil.setMapping(field, {name: addon[i].displayName, type: ''});
            }
        }
        return gridColumns;
    }

    static updateGridColumns(gridComponent: GridComponent, columns: TipGridColumn[]) {
        let dataGrid = gridComponent.getGridInstance();
        if (dataGrid) {
            dataGrid.beginUpdate();
            dataGrid.option('columns', columns as Column[]);
            dataGrid.endUpdate();
            dataGrid.refresh();
            dataGrid.repaint();
        }
    }

    static activatePivotGrid(lang: Map<string, string>, component?: TipPivotGridComponent, onClickCallBackFunc?: Function): ToolbarItem {
        return {
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":    lang["PIVOT_GRID"],
                "icon":    "toolbox",
                "onClick": () => {
                    if (onClickCallBackFunc) {
						onClickCallBackFunc();
					}
					component.showPivotGrid();
                }
            }
        };
    }

    static getConditionFormatConfig(lang: Map<string, string>, openConditionFormat?: Function, initializeConditionFormat?: Function): ToolbarItem {
        return {
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":     lang["CONDITIONAL_FORMATTING"],
                "disabled": false,
                "icon":     "fa fa-dashboard",
                "onClick":  () => {
                    openConditionFormat();
                },
                "onInitialized": (e) => {
                    if(initializeConditionFormat) {
                        initializeConditionFormat(e);
                    }
                },
            }
        };
    }

    static getRefreshConfig(lang: Map<string, string>, refreshData?: Function): ToolbarItem {
        return {
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":    lang["REFRESH"],
                "icon":    "refresh",
                "onClick": () => {
                    refreshData();
                }
            }
        };
    }

    static getSfeQueryBuilderConfig(lang: Map<string, string>, openQueryPopup: Function): ToolbarItem {
        return {
            "location": "before",
            "widget":   "dxButton",
            "options":  {
                "hint":        lang["QUERY_BUILDER"],
                "stylingMode": "contained",
                "text":        lang["QUERY_BUILDER"],
                "type":        "default",
                "width":       120,
                "onClick":     () => {
                    openQueryPopup();
                },
            },
           
        };
    }


    static getSfeShowRouteOperationCheckboxConfig(lang: Map<string, string>, showRouteOperations: boolean, onValueChangedFunction: Function): ToolbarItem {
        return {
            "location": "after",
            "widget":   "dxCheckBox",
            "options":  {
                "value":          showRouteOperations,
                "text":           lang["SHOW_ROUTING_STEPS"],// Previously it was named Show Route Opearations
                "checkOnClick":   true,
                "onValueChanged":  (data) => {
                    onValueChangedFunction(data);
                }
            }
        }
    }

    static gridGetRowIndexByKey(dataGrid: dxDataGrid, row: any) {
        return dataGrid.getRowIndexByKey(row);
    }

    static focusGridCell(dataGrid: dxDataGrid, rowIndex: number, dataField: string): void {
        if (dataGrid) {
            dataGrid.focus(dataGrid.getCellElement(rowIndex, dataField));
        }
    }

    static handleExporting(e: ExportingEvent, isExportingCallback: (value: boolean) => void, shouldCancelExporting?: () => boolean): void {
        isExportingCallback(true);
        console.log( 'onExporting super', e );

        // expanding the date/datetime columns temporarily so that excel do not show them as ### after exporting
        const columns = e.component.getVisibleColumns();
        columns.forEach((column)=>{
            if(column?.dataType?.includes("date")){
                column.width = 200;
            }
        });

        let fileName: any = e.component.option('export.fileName');
        fileName ??= "DataFile";
        const workbook = new Workbook();
        const worksheet = workbook.addWorksheet(fileName);
        exportDataGrid({
            component: e.component,
            worksheet,
            autoFilterEnabled: true,
        }).then(
            () => {
                if (shouldCancelExporting?.()) {
                    isExportingCallback(false);
                    return;
                }
                workbook.xlsx.writeBuffer().then((buffer) => {
                    saveAs(new Blob([buffer], { type: 'application/octet-stream' }), fileName + '.xlsx');
                    isExportingCallback(false);
                });
            },
            (err) => {
                isExportingCallback(false);
            }
        );
        e.cancel = true;
    }

    clearSortAndFilter(gridComponent: GridComponent, gridHelper: GridHelper): void {
        let dataGrid: dxDataGrid;
        if(gridComponent) {
            dataGrid = gridComponent.getGridInstance();
        }
        if (dataGrid) {
            dataGrid.clearSorting();
            dataGrid.clearFilter();
            if(gridHelper) {
                gridHelper.flashSelectedGridConfig();
            }
        }
    }

    static scrollToTopAndSelectFirstRecord(gridComponent: GridComponent): void {
        setTimeout(() => {
            gridComponent.getGridInstance().getScrollable().scrollTo(0);
            gridComponent.getGridInstance().selectRowsByIndexes([0]);
            gridComponent.getGridInstance().refresh();
        }, 1000);
    }

    static processSortSelectors(optionValue) {
		optionValue.map((sortOption) => {
			if (sortOption.selector.startsWith('additionalFields') || sortOption.selector.startsWith('customDataSegments')) {
				const newSelector = ColumnMappingUtil.getMapping(sortOption.selector);
				if (newSelector && newSelector.name && typeof newSelector.name === 'string') { 
					sortOption.selector = newSelector.name;
				}
			}
			return sortOption;
		});
		return optionValue;
	}

    static replaceFilterSelectors(filterArray: any[]) {
		if (Array.isArray(filterArray)) {
			if (typeof filterArray[0] === 'string' 
                && (filterArray[0].startsWith('additionalFields') || filterArray[0].startsWith('customDataSegments'))) {
				const newSelector = ColumnMappingUtil.getMapping(filterArray[0]);
				if (newSelector?.name && typeof newSelector.name === 'string') {
					filterArray[0] = newSelector.name;
					if (newSelector.type === 'datetime') {
						const unixTimestamp = filterArray[2]; 
						const dateTime = new Date(unixTimestamp).toISOString().slice(0, 19).replace("T", " ");
						filterArray[2] = dateTime;
					}
				}
			} else {
                // Recursively process nested filters
                for (let i = 0; i < filterArray.length; i++) {
                    filterArray[i] = GridHelper.replaceFilterSelectors(filterArray[i]);
                }
            }
		}
        return filterArray;
    }

    static handleNotEqualOperation(filter) {
        const isNotEqualOperator = (item) => {
            return (Array.isArray(item) && item[0] === "!") || (typeof item === "string" && item === "!");
        };

        const applyNegation = (item) => {
            if (isNullOrUndefined(item)) {
                return;
            }
            for (let i = 0; i < item.length; i++) {
                if (Array.isArray(item[i])) {
                    applyNegation(item[i]);
                } else if (typeof item[i] === "string") {
                    item[i] = item[i] === "or" ? "and" : item[i] === "=" ? "<>" : item[i];
                }
            }
        };

        for (let i = 0; i < filter.length; i++) {
            let item = filter[i];
            if (isNotEqualOperator(item)) {
                if (Array.isArray(item)) {
                    applyNegation(item[1]);
                    item.shift(); // Remove the "!" operator
                } else {
                    applyNegation(filter[i + 1]);
                }
            }
        }
        return filter;
    }
    
    static addMissingAndOperator(filter: any[]): any[] {
        // Base case: single condition like ["field", "=", value]
        if (filter.length === 3 && typeof filter[0] === "string" && typeof filter[1] === "string") {
            return filter;
        }

        let result = [];

        for (let i = 0; i < filter.length; i++) {
            const item = filter[i];
            if (Array.isArray(item)) {
                // Recursively add missing "and" Operator
                result.push(GridHelper.addMissingAndOperator(item));

                // Insert "and" if the next item is another condition array
                if (i < filter.length - 1 && Array.isArray(filter[i + 1])) {
                    result.push("and");
                }
            } else if (typeof item === "string" && (item.toLowerCase() === "and" || item.toLowerCase() === "or")) {
                result.push(item);
            } else {
                console.warn("Unexpected filter operator:", item);
            }
        }

        return result;
    }

    static addRemoveReadOnly(e: any, editableColumns: string[], isReadOnlyCondition: (data: any) => boolean): void {
        if (e.rowType !== "data" || !e.data || !e.column) {
            return;
        }
        let isReadOnly: boolean = isReadOnlyCondition(e.data);
        if (editableColumns.includes(e.column.dataField)) {
            if (isReadOnly) {
                e.cellElement.classList.add('readonly');
            } else {
                e.cellElement.classList.remove('readonly');
            }
        }
    }

    static handleMutualExclusiveSelection<T>(
        e: any, 
        typeChecker: (item: T) => boolean, 
        islastSelectedTypeA: boolean
    ): boolean {
        if (e.selectedRowsData.length > 1) {
            let typeA = e.selectedRowsData.filter(row => typeChecker(row));
            let typeB = e.selectedRowsData.filter(row => !typeChecker(row));

            if (typeA.length > 0 && typeB.length > 0) {
                if (islastSelectedTypeA) {
                    e.component.deselectRows(typeB);
                } else {
                    e.component.deselectRows(typeA);
                }
            }
        } else if (e.selectedRowsData.length > 0) {
            e.component.repaint();
        }

        if (e.selectedRowsData.length > 0) {
            let typeA = e.selectedRowsData.filter(row => typeChecker(row));
            let typeB = e.selectedRowsData.filter(row => !typeChecker(row));

            if (typeA.length > 0 && typeB.length === 0) {
                islastSelectedTypeA = true;
            } else if (typeB.length > 0 && typeA.length === 0) {
                islastSelectedTypeA = false;
            }
        }

        return islastSelectedTypeA;
    }

    static disableCheckboxes(
        e: any,
        currentSelectedRows: any[],
        typeChecker: (row: any) => boolean
    ): void {
        let hasTypeA = currentSelectedRows.some(row => !typeChecker(row));
        if (e.column.type === "selection" && typeChecker(e.data) && hasTypeA) {
            this.makeCheckBoxDisable(e);
        }
        let hasTypeB = currentSelectedRows.some(row => typeChecker(row));
        if (e.column.type === "selection" && !typeChecker(e.data) && hasTypeB) {
            this.makeCheckBoxDisable(e);
        }
    }

    static makeCheckBoxDisable(e: any): void {
        let checkbox = e.cellElement.querySelector('input[type="checkbox"]') as HTMLInputElement;
        if (checkbox) {
            checkbox.disabled = true;
            checkbox.style.opacity = '0.5';
            checkbox.style.cursor = 'not-allowed';
        }
        e.cellElement.style.pointerEvents = 'none';
        e.cellElement.style.opacity = '0.5';
    }

    static getEditableColumns(columns: any[]): string[] {
        if (!columns || columns.length === 0) {
            return [];
        }
        let result: string[] = [];
        this.getNestedEditableColumns(columns, result);
        return result;
    }
  
    private static getNestedEditableColumns(columns: any[], result: string[]): void {
        for (let col of columns) {
            if (col.columns) {
                this.getNestedEditableColumns(col.columns, result);
            } else if (col?.allowEditing !== false && col?.dataField) {
                result.push(col.dataField);
            }
        }
    }

    static getSelectedRowsData<T>(gridComponent: GridComponent): T[] {
        if (!gridComponent) {
            return [];
        }
        let dataGrid = gridComponent.getGridInstance?.();
        if (dataGrid) {
            let selectedRows = dataGrid.getSelectedRowsData();
            return selectedRows || [];
        }
        return [];
    }

    static processDateObjectsInFilter(filterArray: any[]): any[] {
        if (!Array.isArray(filterArray)) {
            return filterArray;
        }

        for (let i = 0; i < filterArray.length; i++) {
            if (Array.isArray(filterArray[i])) {
                // Recursively process nested filter arrays
                filterArray[i] = this.processDateObjectsInFilter(filterArray[i]);
            } else if (filterArray[i] instanceof Date) {
                // Convert Date object to date-only string without timezone using existing utility
                filterArray[i] = dateToFrmtDateDetailedWithoutAmPm(filterArray[i]);
            }
        }

        return filterArray;
    }
}
