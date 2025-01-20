import { Component, Input, ViewChild, OnInit, TemplateRef, QueryList, OnChanges } from '@angular/core';
import lodash from 'lodash';
import { DxDataGridComponent } from 'devextreme-angular';
import { TipGridConfigPreparationParams, TipGridConfig, TipGridRowCickTrackerType, TipPaginatedGridStateInfo } from './grid.types';
import { GridHelper } from './gridHelper.util';
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import dxDateBox from 'devextreme/ui/date_box';
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';
import { exportDataGrid } from 'devextreme/excel_exporter';
import dxDataGrid, { ColumnEditCellTemplateData, ContentReadyEvent, RowClickEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { off, on } from 'devextreme/events';
import { LoadOptions } from 'devextreme/data';
import $log from 'hlog'
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { ShownEvent } from 'devextreme/ui/popup';
import { TipDxListHelper } from '../abstracts/tip-dx-list-helper';
import { QueryBuilderQueryType } from '../query-builder/query-builder.types';
import CustomStore from 'devextreme/data/custom_store';

export type TipGridDxTemplates = {
	templateName: string,
	template: TemplateRef<any>
}

@Component({
	selector: 'tip-grid',
	templateUrl: './grid.html'
})
export class GridComponent implements OnInit, OnChanges {
	@Input() results: DxDataGridComponent["dataSource"];
	@Input() gridConfig: TipGridConfig<any>;
	@Input() gridContainer: string;
	@Input() stateGenericName: string;
	@Input() lang: any;
	@Input() gridHelper?: GridHelper;
	@Input() templates?: TipGridDxTemplates[]
	@ViewChild(DxDataGridComponent) dataGrid: DxDataGridComponent;
	LOADING_WHEEL_PAUSE_LATENCY: number = 3000;

	@Input() currentGridState: TipPaginatedGridStateInfo;
	rowClickTracker: TipGridRowCickTrackerType;
	onHeaderSelectionChangedFunc: Function;
	isExporting: boolean;

	constructor() {
		console.log("GridComponent");
	}

	ngOnInit(): void {
		if (!this.gridConfig) {
			this.gridConfig = GridComponent.getGridDefaultConfig<any>('gridContainer');
			this.setLoadIndicatorAfterPause();
		}
		this.rowClickTracker = {};
	}

	ngOnChanges(): void {
		if (this.gridConfig) {
			this.hideLoadIndicator();
			this.setLoadIndicatorAfterPause();
		}
	}

	static getGridDefaultConfig<T>(gridContainer?: string, showRecordNum?: boolean) {
		const config: TipGridConfig<T> = {
			"columns": [],
			"allowColumnReordering": true,
			"columnResizingMode": 'widget',
			"allowColumnResizing": true,
			"columnAutoWidth": true,
			"columnChooser": {
				"enabled": true,
				"height": 550,
				"width": 400,
				"mode": 'select',
				"emptyPanelText": 'A place to hide the columns'
			},
			"export": {
				"enabled": true,
				"fileName": "DataFile",
				"allowExportSelectedData": true
			},
			"grouping": {
				"autoExpandAll": true,
				"expandMode": "rowClick"
			},
			"groupPanel": {
				"visible": true
			},
			"filterRow": {
				"visible": true
			},
			"headerFilter": {
				"visible": true,
				"allowSearch": true
			},
			"sorting": {
				"mode": 'multiple'
			},
			"rowAlternationEnabled": true,
			"selection": {
				"mode": 'single',
			},
			"paging": {
				"enabled": false
			},
			"scrolling": {
				"mode": "virtual",
				"showScrollbar": "always",
				"useNative": false,
				"scrollByContent": true,
				"scrollByThumb": true
			},
			"loadPanel": {
				"showIndicator": false,
				"showPane": false,
				"text": ""
			},
			"height": 500,
			"wordWrapEnabled": true,
			"cacheEnabled": false,
			"onContentReady": function (e) {
				console.info(`onContentReady super: ${gridContainer}`);
				let gridInstance = e.component;
				// $(".recordNumInfoSelector").hide();
				if (gridContainer != '{{vm.gridcontainer}}') {
					$("#" + gridContainer + "recordNumInfo").hide();
					if (showRecordNum) {
						if (e.component.totalCount() != null || e.component.totalCount() != undefined) {
							$("#" + gridContainer + "recordNumInfo").show();
							$("#" + gridContainer + "recordNum").val(e.component.totalCount());
						}
					}
				}
				// Change the color of filtered row
				var filteredIcons = $(e.element).find('.dx-header-row .dx-header-filter:not(.dx-header-filter-empty)');
				let sortOptions = gridInstance.getDataSource() ? gridInstance.getDataSource().sort() : null;
				let filterOptions = e.component.getCombinedFilter();
				$.each(filteredIcons, function (ind, item) {
					//$(item).closest('td').addClass('.filterApplied');
					$(item).closest('td').css('background-color', '#FAD6D3');   //Change to same color as filter-row
					$(item).closest('td').css('color', '#000000');  //tipweb-hex-dark-clr
				});
				var notFilteredIcons = $(e.element).find('.dx-header-row .dx-header-filter.dx-header-filter-empty');
				$.each(notFilteredIcons, function (ind, item) {
					//$(item).closest('td').removeClass('.filterApplied');
					if ((filteredIcons && filteredIcons.length > 0) || sortOptions || filterOptions) {
						$(item).closest('td').css('background-color', '#FAD6D3');   //Change to same color as filter-row
						$(item).closest('td').css('color', '#000000');  //tipweb-hex-dark-clr
					} else {
						$(item).closest('td').css('background-color', '#FFFFFF');   //tipweb-normal-clr
						$(item).closest('td').css('color', '#3178B9');
					}
				});

				let headers = e.element.querySelectorAll(".dx-header-row > td");
				headers.forEach((element) => {
					off(element, "dxdrag", dragHandler);
					on(element, "dxdrag", { component: e.component }, dragHandler);
				});
				gridInstance.beginUpdate();
				let visibleColumns = gridInstance.getVisibleColumns();
				if (visibleColumns && visibleColumns.length > 0) {
					visibleColumns.forEach(column => {
						if (!column.allowEditing) {
							gridInstance.columnOption(column.dataField, "cssClass", 'readonly');
						}
					});
				}
				gridInstance.endUpdate();
			},
			"onCellClick": function (e) {
				console.info('onCellClick super');
				if (e && e.data && e.rowType == 'data' && e.column && e.column.dataType == 'date') {
					//38326 - Set todays date on cell double click
					if (gridCellDoubleClick(e)) {
						if (e.row && e.row.isEditing && e.component) {
							e.component.cellValue(e.rowIndex, e.column.dataField, new Date());
						}
					}
				}
			},
			"customizeColumns": (columns) => {
				columns.sort(function (column1, column2) {
					return column1.visibleIndex - column2.visibleIndex;
				});
				for (let i = 0; i < columns.length; i++) {
					(columns[i] as any).index = columns[i].visibleIndex;
				}
			},
			"onExporting": function (e) {
				console.info('onExporting super');
				let fileName: any = e.component.option('export.fileName');
				if (!fileName) {
					fileName = "DataFile";
				}
				const workbook = new Workbook();
				const worksheet = workbook.addWorksheet(fileName);
				exportDataGrid({
					component: e.component,
					worksheet,
					autoFilterEnabled: true,
				}).then(() => {
					workbook.xlsx.writeBuffer().then((buffer) => {
						saveAs(new Blob([buffer], { type: 'application/octet-stream' }), fileName + '.xlsx');
					});
				});
				e.cancel = true;
			},
			"onContextMenuPreparing": function (e) {
				let dataGrid = e.component;
				if (e.target == "header" && dataGrid && isGridInGroupMode(dataGrid)) {
					// e.items can be undefined
					if (!e.items) e.items = [];
					if (e.column.dataType == 'number') {
						const groupContextMenus = [
							{ "text": "Sum", "summaryType": 'sum' },
							{ "text": "Avg", "summaryType": 'avg' },
							{ "text": "Count", "summaryType": 'count' },
							{ "text": "Min", "summaryType": 'min' },
							{ "text": "Max", "summaryType": 'max' },
						];
						groupContextMenus.forEach(groupContextMenu => {
							e.items.push({
								"text": groupContextMenu.text,
								"onItemClick": function () {
									let groupItems = dataGrid.option("summary.groupItems") as any[];
									if (!groupItems) {
										groupItems = [];
									}
									let groupItem = groupItems.find(r => r.column == e.column.dataField);
									if (!groupItem) {
										groupItem = {
											"column": e.column.dataField,
											"alignByColumn": true,
										};
										groupItems.push(groupItem);
									}
									groupItem.summaryType = groupContextMenu.summaryType,
										dataGrid.option("summary.groupItems", groupItems);
								}
							});
						});
					}
				}
			}
		};
		dxDateBox.defaultOptions({
			"options": {
				"useMaskBehavior": true,
				"showClearButton": true,
			}
		});
		return config;
	}

	getDefaultGridConfigWithPagination <T> (params: TipGridConfigPreparationParams): TipGridConfig<T> {
		const {  dataSource, gridContainer, gridHelper, isListGrid } = params;
		if (params.onHeaderSelectionChangedFunc) {
			this.onHeaderSelectionChangedFunc = params.onHeaderSelectionChangedFunc;
		}

		let config: TipGridConfig<T> = {
			...GridComponent.getGridDefaultConfig<T>(gridContainer, false),
			"dataSource": dataSource,
			"columnAutoWidth": true,
        	"wordWrapEnabled": true,
			"editing": {
				"mode": 'row'
			},
			"height": 500,
			"remoteOperations": {
				"paging": true,
				"filtering": true,
				"sorting": true
			},
			"paging": {
				"enabled" : true,
				"pageSize": 20
			},
			"pager": {
				"visible": true,
				"showInfo": true,
				"showNavigationButtons": true,
				"allowedPageSizes": [20, 50, 100],
				"displayMode": 'compact',
				"infoText": 'Page {0} of {1} ({2})'
			},
			"scrolling": {
				"mode": 'standard',
				"showScrollbar": 'always',
				"useNative": false,
				"scrollByContent": true,
				"scrollByThumb": true
			},
			"onInitialized": (e) => {
				if(gridHelper) {
					gridHelper.getGridLayout().then((state) => {
						if (!isNullOrUndefined(state)) {
							e.component?.state(state);
						}
					});
				}

				const state = e.component?.state();
				if (!state.pageSize) {
					e.component?.pageSize(20); 
				}
			},
		}

		config.onExporting = (e) => GridHelper.handleExporting(e, (value) => this.isExporting = value);

		if (gridHelper) {
			config.stateStoring = gridHelper.initGridStateStoringForPagination();
		}

		if (isListGrid) {
			config = { ...config, ...this.getPaginatedListGridSelectionConfigs<T>(config.onContentReady) };
		}

		return config;
	}

	getPaginatedListGridSelectionConfigs<T>(superOnContentReady: Function): TipGridConfig<T> {
		const gridConfig: TipGridConfig<T> = {
			"onRowClick": (e) => this.paginatedListGridRowClickHandler(e),
			"onSelectionChanged": (e) => this.paginatedListGridSelectionChangeHandler(e),
			"onContentReady": (e) => this.paginatedListGridContentReadyHandler(e, superOnContentReady),
		}

		return gridConfig;
	}

	paginatedListGridContentReadyHandler(e: ContentReadyEvent, superOnContentReady: Function): void {
		$log.info('onContentReady', e);
		superOnContentReady(e);

		const dataGrid = e.component;
		this.updateGridCurrentStateMetaData(dataGrid);	

		if (this.shouldUpdateHeaderWithCurrentPagesSelection()) {
			const currentPageIndex = this.currentGridState.currentPageIndex
			const selectedRowsInCurrentPage = this.currentGridState.selectedRowIndexesInPage.get(currentPageIndex);
			this.updateHeaderRowSelection(selectedRowsInCurrentPage[0], currentPageIndex, false);
		}

		this.updateSavedPageData(); // clears unnecessary data
	}

	paginatedListGridRowClickHandler(e: RowClickEvent): void {
		$log.info("onRowClick", e);

		if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            // standard gridDoubleClick doesn't work, as we need both single & double click.
            // the only difference is whether or not we navigate to the new page
			if (this.rowClickTracker && this.rowClickTracker.clickTimerId && this.rowClickTracker.lastRowClickedId === e.rowIndex) {
				clearTimeout(this.rowClickTracker.clickTimerId);
				this.rowClickTracker = {};
				if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
					this.selectGridCurrentPageRowsByIndex([e.rowIndex], false, true);
				}
			} else {
				this.rowClickTracker.lastRowClickedId = e.rowIndex;
				this.rowClickTracker.clickTimerId = setTimeout(() => {
					if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
						this.selectGridCurrentPageRowsByIndex([e.rowIndex], false, false);
					}
					this.rowClickTracker = {};
				}, 350);
			}
		}
	}

	paginatedListGridSelectionChangeHandler(e: SelectionChangedEvent): void {
		$log.info('paginatedListGridSelectionChangeHandler', e);
		const deselectedRowIndexes = this.getRowIndexesByRowKeys(e.currentDeselectedRowKeys);
		let { currentPageIndex, selectedRowIndexesInPage, selectedHeaderRowIndex } = this.currentGridState;
		let currentPageSelectedRowIndexes = this.getSelectedRowsInPage(currentPageIndex);
		
		currentPageSelectedRowIndexes = currentPageSelectedRowIndexes.filter(idx => !deselectedRowIndexes.includes(idx));
		if (deselectedRowIndexes.includes(selectedHeaderRowIndex) && !listNullOrEmpty(currentPageSelectedRowIndexes)) {
			this.updateHeaderRowSelection(currentPageSelectedRowIndexes[currentPageSelectedRowIndexes.length - 1], currentPageIndex, false);
		} 
		
		if (e.currentSelectedRowKeys.length > 0) {
			currentPageSelectedRowIndexes.push(...this.getRowIndexesByRowKeys(e.currentSelectedRowKeys));
		}

		selectedRowIndexesInPage.set(currentPageIndex, currentPageSelectedRowIndexes);
	}

	selectGridCurrentPageRowsByIndex(selectedRowIndexes: number[], keepPreviousSelections?: boolean, navigateToRecord?: boolean): void {
		this.getGridInstance().selectRows(this.getRowKeysByRowIndexes(selectedRowIndexes), keepPreviousSelections);
		const { currentPageIndex, selectedRowIndexesInPage, selectedHeaderRowIndex } = this.currentGridState;

		if (!keepPreviousSelections) {
			selectedRowIndexesInPage.clear();
		}

		let currentPageSelectedRowIndexes = this.getSelectedRowsInPage(currentPageIndex);	

		if (!listNullOrEmpty(currentPageSelectedRowIndexes)) {
			currentPageSelectedRowIndexes.push(...selectedRowIndexes);
		} else {
			currentPageSelectedRowIndexes = [...selectedRowIndexes];
			
			if (!keepPreviousSelections || selectedHeaderRowIndex == null) {
				this.updateHeaderRowSelection(selectedRowIndexes[0], currentPageIndex, navigateToRecord);
			}
		}

		selectedRowIndexesInPage.set(currentPageIndex, currentPageSelectedRowIndexes);
	}

	updateGridCurrentStateMetaData(dataGrid: dxDataGrid) {		
		this.currentGridState.currentPageIndex = dataGrid.pageIndex();
		this.currentGridState.pageSize = dataGrid.pageSize();
		this.currentGridState.pageCount = dataGrid.pageCount();
		this.currentGridState.totalCount =  dataGrid.totalCount();
	}

	updateHeaderRowSelection(selectedRowIndex: number, pageIndex: number, navigateToRecord?: boolean): void {
		this.currentGridState.selectedHeaderRowIndex = selectedRowIndex;
		this.currentGridState.selectedHeaderRowPageIndex = pageIndex;

		if (this.onHeaderSelectionChangedFunc && this.currentGridState.pageData.has(pageIndex)) {
			this.onHeaderSelectionChangedFunc(this.currentGridState.pageData.get(pageIndex)[selectedRowIndex], navigateToRecord);
		}
	}

	getRowKeysByRowIndexes(rowIndexes: number[]): any[] {
		const grid = this.getGridInstance();
		return rowIndexes.map(rowIndex => grid.getKeyByRowIndex(rowIndex));
	}

	getRowIndexesByRowKeys(keys: any[]): number[] {
		const grid = this.getGridInstance();
		return keys.map(key => grid.getRowIndexByKey(key));
	}

	setLoadIndicatorAfterPause(): void {
		setTimeout(() => {
			this.gridConfig.loadPanel = {
				showIndicator: true,
				showPane: true,
				text: "Loading.."
			}
		}, this.LOADING_WHEEL_PAUSE_LATENCY);
	}

	hideLoadIndicator(): void {
		this.gridConfig.loadPanel = {
			showIndicator: false,
			showPane: false,
			text: ""
		}
	}

	getGridInstance() {
		return this.dataGrid.instance;
	}

	closeModal(modal: string) {
		hideModal('#' + modal);
	}

	setFocusOnAParticularCellOfGrid(indexOfTheRow, cellName) {
		setTimeout(() => {
			this.getGridInstance().editCell(indexOfTheRow, cellName);
		}, 0);
	}

	getAllowSelectAll(): string | boolean {
		return this.gridConfig.selection.mode == 'single' ? null : !isNullOrUndefined(this.gridConfig.selection.allowSelectAll) ? this.gridConfig.selection.allowSelectAll : true;
	}

	getShowCheckBoxesMode(): string {
		return this.gridConfig.selection.mode == 'single' ? null : this.gridConfig.selection.showCheckBoxesMode ? this.gridConfig.selection.showCheckBoxesMode : 'always';
	}

	getSelectAllMode(): string {
		return this.gridConfig.selection.mode == 'single' ? null : this.gridConfig.selection.selectAllMode ? this.gridConfig.selection.selectAllMode : 'allPages';
	}

	refocusGridRow(focusedRowKey: any, focusedCellKey?: string, shouldEditCell?: boolean): void {
		const index = this.getSelectedRowIndex(focusedRowKey);
		const gridInstance = this.getGridInstance();

		gridInstance.selectRowsByIndexes([index]);

		if (!isNullOrEmpty(focusedCellKey)) {
			gridInstance.focus(gridInstance.getCellElement(index, focusedCellKey));
			if (shouldEditCell) {
				gridInstance.editCell(index, focusedCellKey);
			}
		}
	}

	getSelectedRowIndex(focusedRowData: any): number {
		const dataGrid = this.getGridInstance();
		return dataGrid.getRowIndexByKey(focusedRowData);
	}

	shouldUpdateHeaderWithCurrentPagesSelection(): boolean {
		if (this.currentGridState.shouldUpdateSelectionOnNextLoad == true) {
			return false;
		}

 		const currentPage = this.currentGridState.currentPageIndex;
		return (!this.isSelectedHeaderInCurrentPage() && !this.isHeaderRowSelectedInPage() && !listNullOrEmpty(this.getSelectedRowsInPage(currentPage)));
	}

	isSelectedHeaderInCurrentPage(): boolean {
		return (this.currentGridState.selectedHeaderRowPageIndex != null && this.currentGridState.currentPageIndex == this.currentGridState.selectedHeaderRowPageIndex);
	}

	isHeaderRowSelectedInPage(): boolean {
		const headerPageIndex = this.currentGridState.selectedHeaderRowPageIndex;
		if (headerPageIndex == null || !this.currentGridState.selectedRowIndexesInPage.has(headerPageIndex)) {
			return false;
		}

		const selectedRows = this.currentGridState.selectedRowIndexesInPage.get(headerPageIndex);
		if(listNullOrEmpty(selectedRows)) {
			return false;
		}

		return selectedRows.includes(this.currentGridState.selectedHeaderRowIndex);
	}

	getSelectedRowsInPage(pageIndex): any[] {
		if (this.currentGridState.selectedRowIndexesInPage && this.currentGridState.selectedRowIndexesInPage.has(pageIndex)) {
			return this.currentGridState.selectedRowIndexesInPage.get(pageIndex);  
		} else {
			return [];
		}
	}

	setupCustomStoreForQuery(key: string, params: QueryBuilderQueryType, queryFunc: Function): CustomStore {
		const customStore = new CustomStore({
			"key": key,
			"load": (loadOptions) => {
				const plainObject: { [key: string]: string } = this.extractValidLoadOptionsAsPlainObject(loadOptions);
				if (plainObject) {
					params.loadOptions = plainObject; 
				}                  
				params.exportingData = this.isExporting ? true : false;
				params.requireTotalCount = true;
				
				return queryFunc(params);
			}
				
		});

		return customStore;
	}

	

	extractValidLoadOptionsAsPlainObject (loadOptions: LoadOptions): { [key: string]: string } {			
		let map = new Map<string, string>();
		[
			'filter',
			'group',
			'groupSummary',
			'parentIds',
			'requireGroupCount',
			'requireTotalCount',
			'searchExpr',
			'searchOperation',
			'searchValue',
			'select',
			'sort',
			'skip',
			'take',
			'totalSummary',
			'userData',
			'isExport',
		].forEach((i) => {
			let optionValue = loadOptions[i as keyof LoadOptions];
            if (i === 'sort' && Array.isArray(optionValue)) {
                optionValue = GridHelper.processSortSelectors(optionValue);
            }

            if (i === 'filter' && Array.isArray(optionValue)) {
				if (this.isExporting && optionValue.length > 1 && Array.isArray(optionValue[1])) {
					// when exporting, only take the exporting filter condition
					optionValue = [optionValue[0]];
				}
                optionValue = GridHelper.replaceFilterSelectors(optionValue);
                optionValue = GridHelper.handleNotEqualOperation(optionValue);
            }

			if (i in loadOptions && !isNullOrEmpty(optionValue)) {
				map.set(i, JSON.stringify(optionValue));
			}
		});

		const plainObject: { [key: string]: string } = {};

		map.forEach((value, key) => {
			plainObject[key] = value;
		});

		return plainObject;
	}

	updateSavedPageData(): void {
		const { currentPageIndex, selectedHeaderRowPageIndex } = this.currentGridState;

		if (currentPageIndex == null) {
			return;
		}

		const headerPageData = selectedHeaderRowPageIndex == null ? [] : this.currentGridState.pageData.get(selectedHeaderRowPageIndex);
		const currentPageData = this.currentGridState.pageData.get(currentPageIndex);

		this.currentGridState.pageData.clear();

		if (!listNullOrEmpty(currentPageData)) {
			this.currentGridState.pageData.set(currentPageIndex, currentPageData);
		}
		if (currentPageIndex != selectedHeaderRowPageIndex && !listNullOrEmpty(headerPageData)) {
			this.currentGridState.pageData.set(selectedHeaderRowPageIndex, headerPageData);
		}
	}

	static getCellElement(e: ColumnEditCellTemplateData) {
		return (e as any).cellTemplate as HTMLElement;
	}

	setFocusAndEditCell(key: any, dataField: string): void {
		const gridInstance = this.getGridInstance();
		gridInstance.selectRows([key], false).then(() => {
			const index = gridInstance.getRowIndexByKey(key);
			const cellElement = gridInstance.getCellElement(index, dataField);
			gridInstance.focus(cellElement);
			gridInstance.editCell(index, dataField);
		});
	}
}

export function gridDoubleClick(e) {
	// $log.info( 'gridDoubleClick' );
	var component = e.component;
	var idx = e.dataIndex;

	if (!component.clickCount) {
		component.clickCount = 1;
		component.clickIdx = idx;
	} else if (component.clickIdx == idx) {
		component.clickCount = component.clickCount + 1;
	} else {
		component.clickCount = 1;
		component.clickIdx = idx;
	}

	if (component.clickCount == 1) {
		// Capture clicktime on first click
		component.clickTime = new Date();
		/* Set a timer to clear the click info if no second click occurs within the interval...
			should be just longer than your double click interval test */
		setTimeout(function () {
			component.clickTime = 0; component.clickCount = 0;
		}, 350);
	} else if (component.clickCount == 2) {
		// Check your click interval.
		if (((new Date().getTime()) - component.clickTime) < 300) {
			//Double click code
			// $log.info( 'doubleClick', e );
			component.clickCount = 0;
			component.clickTime = 0;
			return true;
		}

		// Reset your click info
		component.clickCount = 0;
		component.clickTime = 0;
	}
	return false;
}

export function gridCellDoubleClick(e) {
	// $log.info( 'gridDoubleClick' );
	var component = e.component;
	var idx = e.column.dataField;

	if (!component.clickCount) {
		component.clickCount = 1;
		component.clickIdx = idx;
	} else if (component.clickIdx == idx) {
		component.clickCount = component.clickCount + 1;
	} else {
		component.clickCount = 1;
		component.clickIdx = idx;
	}

	if (component.clickCount == 1) {
		// Capture clicktime on first click
		component.clickTime = new Date();

		/* Set a timer to clear the click info if no second click occurs within the interval...
			should be just longer than your double click interval test */
		setTimeout(function () {
			component.clickTime = 0; component.clickCount = 0;
		}, 350);
	} else if (component.clickCount == 2) {
		// Check your click interval.
		if (((new Date()).getTime() - component.clickTime) < 300) {
			//Double click code
			// $log.info( 'doubleClick', e );
			component.clickCount = 0;
			component.clickTime = 0;
			return true;
		}

		// Reset your click info
		component.clickCount = 0;
		component.clickTime = 0;
	}
	return false;
}

export function isGridInGroupMode(dataGrid) {
	var colCount = 0, colNames = [];
	for (let i = 0; i < dataGrid.columnCount(); i++) {
		if (dataGrid.columnOption(i, "groupIndex") > -1) {
			colCount++;
			colNames.push(dataGrid.columnOption(i, "dataField"));
		}
	}
	return colNames.length > 0;
}

export function getGridInstance(containerName) {
	return (<any>$("#" + containerName)).dxDataGrid('instance');
}

export function gridGetSelectedRowKeys(containerName) {
	return getGridInstance(containerName).getSelectedRowKeys();
}

export function getAllSortOptions(dataGrid) {
	let sortOptions = [];
	if (dataGrid) {
		const dataSource = dataGrid.getDataSource();
		let groupOptions = dataSource ? dataSource.group() : [];
		let currentSortOptions = dataSource ? dataSource.sort() : [];
		if (groupOptions) {
			sortOptions.push(...groupOptions);
		}
		if (currentSortOptions) {
			sortOptions.push(...currentSortOptions);
		}
	}
	if (sortOptions.length == 0) {
		sortOptions = null;
	}
	return sortOptions;
}

export function gridGetSelectedRowsDataAll(containerName) {
	// $log.info( 'gridGetSelectedRowsDataAll :' + getGridInstance( containerName ).getSelectedRowsData() );
	return getGridInstance(containerName).getSelectedRowsData();
}

export function gridGetRowIndexByKey(containerName, currentRow) {
	return getGridInstance(containerName).getRowIndexByKey(currentRow);
}

export function gridDeleteRow(containerName, rowIndex) {
	getGridInstance(containerName).deleteRow(rowIndex);
}

export function gridSaveEditData(containerName) {
	return getGridInstance(containerName).saveEditData();
}

export function findDataGridByContainerName(dataGridList: QueryList<GridComponent> | GridComponent[], container: string): GridComponent {
	let targetGridComponet: GridComponent;
	if (lodash.size(dataGridList) > 0) {
		targetGridComponet = dataGridList.find(dataGrid => dataGrid.gridContainer == container);
	} else {
		targetGridComponet = null;
	}
	return targetGridComponet;
}


// https://supportcenter.devexpress.com/ticket/details/t921393/treelist-reorder-columns-using-drag-and-drop-does-scroll-the-grid-horizontally
let timerId;
function dragHandler(e) {
	let component = e.data.component;
	let header = component.element().querySelectorAll(".dx-datagrid-headers");
	let headerContent = header[0].querySelectorAll(
		".dx-datagrid-content:not(.dx-datagrid-content-fixed)"
	)[0];

	let headerContentWidth = parseFloat(
		getComputedStyle(headerContent, null).width.replace("px", "")
	);

	let boundingClientRect = getBoundingRect(headerContent);
	clearInterval(timerId);
	if (e.pageX > boundingClientRect.right) {
		scrollTo(component, headerContentWidth);
	} else if (e.pageX < boundingClientRect.left) {
		scrollTo(component, 0);
	}
}

function getBoundingRect(headerContent) {
	let transparentCell = headerContent.parentNode;
	let boundingElement = transparentCell.length
		? transparentCell[0]
		: headerContent;

	return boundingElement.getBoundingClientRect();
}

function scrollTo(component, diff) {
	let scrollable = component.getScrollable(),
		scrollLeft = scrollable.scrollLeft(),
		scrollWidth = scrollable.scrollWidth(),
		separator = component
			.element()
			.querySelectorAll(".dx-datagrid-columns-separator")[0],
		step = diff === 0 ? -10 : 10;
	if (separator !== undefined)
		separator.classList.add("dx-datagrid-columns-separator-transparent");

	timerId = setInterval(() => {
		let elems = document.getElementsByClassName("dx-datagrid-drag-header")[0];

		if (
			scrollWidth - scrollLeft === diff ||
			getComputedStyle(elems).visibility === "hidden"
		) {
			clearInterval(timerId);
		} else {
			scrollLeft += step;

			let dragOptions = component.getView("draggingHeaderView")._dragOptions;

			if (dragOptions) {
				dragOptions.pointsByTarget = null;
			}

			component.getController("draggingHeader").hideSeparators();

			scrollable.scrollTo({ left: scrollLeft });
		}
	});
}
