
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
        if (!addon) {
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
            if (addon[i].name.includes("DATE") && addon[i].displayName !== "DATE_CODE") {
                type = "datetime";
            } else if (addon[i].name.includes("NUMBER")) {
                type = "number";
            }
            let column: TipGridColumn = {
                "name":      name,
                "alignment": 'center',
                "dataField": field,
                "dataType":  type,
                "caption":   display,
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

    static handleExporting(e: ExportingEvent, isExportingCallback: (value: boolean) => void): void {
       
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
        if(!fileName) {
            fileName = "DataFile";
        }
        const workbook = new Workbook();
        const worksheet = workbook.addWorksheet(fileName);
        exportDataGrid({
            component: e.component,
            worksheet,
            autoFilterEnabled: true,
        }).then(
            () => {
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

    static processSortSelectors(optionValue) {
		optionValue.map((sortOption) => {
			if (sortOption.selector.startsWith('additionalFields')) {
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
			if (typeof filterArray[0] === 'string' && filterArray[0].startsWith('additionalFields')) {
				const newSelector = ColumnMappingUtil.getMapping(filterArray[0]);
				if (newSelector && newSelector.name && typeof newSelector.name === 'string') {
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

            // if (Array.isArray(item) && isNotEqualOperation(item)) {
            //     applyNegation(item[1]);
            //     item.shift(); // Remove the "!" operator
            // } else if (typeof item === "string" && item === "!") {
            //     applyNegation(filter[i + 1]);
            // }
        }
        return filter;
    }


    // static preprocessLoadOptions(loadOptions, columns) {
    //     // Process filter
    //     if (loadOptions.filter) {
    //         let result = GridHelper.splitFiltersByField(loadOptions.filter);
    //         loadOptions.filter = result.mainFilter;
    //         loadOptions.filterOnAdditionalColumn = GridHelper.processFilterOptionForCustomSegment(result.additionalFilter, columns);
    //     }

    //     // Process sort
    //     if (loadOptions.sort) {
    //         loadOptions.sort = GridHelper.processSortOptionForCustomSegment(loadOptions.sort, columns);
            
    //     }

    //     return loadOptions;
    // }

    // /**
    //  * Recursively process the filter to replace `dataField` with `dbField`.
    //  */
    // static processFilterOptionForCustomSegment(filter, columns) {
    //     if (Array.isArray(filter)) {
    //         // Check if it's a condition like ["dataField", "=", "value"]
    //         if (typeof filter[0] === 'string' && filter.length === 3) {
    //             // Match the dataField to a column and replace with dbField
    //             const column = columns.find(col => col['dataField'] === filter[0]);
    //             if (column && column.dbField) {
    //                 // Replace dataField with the dbField
    //                 filter[0] = column.dbField;
    //             }
    //         } else {
    //             // Recursively process nested filters
    //             for (let i = 0; i < filter.length; i++) {
    //                 filter[i] = GridHelper.processFilterOptionForCustomSegment(filter[i], columns);
    //             }
    //         }
    //     }
    //     return filter;
    // }

    static splitFiltersByField(filter) {
        let mainFilter = [];
        let additionalFilter = [];
        let currentLogicalOperator = null;
    
        const addCondition = (condition, target) => {
            if (target.length > 0 && currentLogicalOperator) {
                const lastElement = target[target.length - 1];
                if (lastElement !== "and" && lastElement !== "or") {
                    target.push(currentLogicalOperator);
                }
            }
            target.push(condition);
        };
    
        const isAdditionalField = (item) => {
            if (Array.isArray(item)) {
                return item.some(
                    (subItem) =>
                        (Array.isArray(subItem) && subItem[0]?.includes("additionalFields")) ||
                        (!Array.isArray(subItem) && typeof subItem === "string" && subItem.includes("additionalFields"))
                );
            }
            // Flat condition
            return typeof item === "string" && item.includes("additionalFields");
        };

        const isNotEqualOperation = (item) => {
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
            const item = filter[i];

            if (Array.isArray(item)) {
                if (isNotEqualOperation(item)) {
                    applyNegation(item[1]);
                    item.shift(); // Remove the "!" operator
                }

                if (isAdditionalField(item)) {
                    addCondition(item, additionalFilter);
                } else {
                    addCondition(item, mainFilter);
                }
                currentLogicalOperator = null;
            } else if (typeof item === "string" && (item === "and" || item === "or")) {
                currentLogicalOperator = item;
            } else if (typeof item === "string" && item === "!") {
                applyNegation(filter[i + 1]);
            } else {
                // Handle flat conditions (all elements processed together)
                if (i + 2 < filter.length) {
                    const condition = [filter[i], filter[i + 1], filter[i + 2]];
                    if (isAdditionalField(condition)) {
                        addCondition(condition, additionalFilter);
                    } else {
                        addCondition(condition, mainFilter);
                    }
                    i += 2; // Skip the next two elements as they are part of the condition
                    currentLogicalOperator = null; 
                }
            }
        }
    
        const cleanUpFilter = (filter) => {
            if (filter.length > 0 && (filter[filter.length - 1] === "and" || filter[filter.length - 1] === "or")) {
                filter.pop();
            }
        };
    
        cleanUpFilter(mainFilter);
        cleanUpFilter(additionalFilter);
    
        console.log("Main Filter:", mainFilter);
        console.log("Additional Filter:", additionalFilter);
    
        return { mainFilter, additionalFilter };
    }
 
    
    // static processSortOptionForCustomSegment(sortOptions, columns) {
    //     sortOptions.forEach((sortOption: any) => {
    //         const column = columns.find(col => col['dataField'] === sortOption.selector);
    //         if (column && column.dbField) {
    //             sortOption.selector = column.dbField;
    //         }
    //     });
    //     return sortOptions;
    // }

    
}
