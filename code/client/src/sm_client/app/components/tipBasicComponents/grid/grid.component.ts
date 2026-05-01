import { Component, Input, ViewChild, OnInit, TemplateRef, QueryList, OnChanges, inject, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import lodash from 'lodash';
import { DxDataGridComponent, DxDataGridModule, DxButtonModule } from 'devextreme-angular';
import { TipListCommonConfigComponent } from '../tip-list-common-config/tip-list-common-config.component';
import { TipGridConfigPreparationParams, TipGridConfig, TipGridRowCickTrackerType, TipPaginatedGridStateInfo, TipPaginatedGridRowMetaData, TipPaginationQueryFunction } from './grid.types';
import { GridHelper } from './gridHelper.util';
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import dxDateBox from 'devextreme/ui/date_box';
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';
import { exportDataGrid } from 'devextreme/excel_exporter';
import dxDataGrid, { ColumnEditCellTemplateData, ContentReadyEvent, RowClickEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { isNullOrEmpty, isNullOrEmptyZeroAsNotNull, isNullOrUndefined, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { off, on } from 'devextreme/events';
import { LoadOptions } from 'devextreme/data';
import $log from 'hlog'
import { isSubset, listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { QueryBuilderQueryType } from '../query-builder/query-builder.types';
import CustomStore from 'devextreme/data/custom_store';
import { MESSAGE_DIALOG_BOX, GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { LoadResultObject } from 'devextreme/common/data';

export type TipGridDxTemplates = {
	templateName: string,
	template: TemplateRef<any>
}

@Component({
	selector: 'tip-grid',
	templateUrl: './grid.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxDataGridModule,
        DxButtonModule,
        TipListCommonConfigComponent
    ],})
export class GridComponent implements OnInit, OnChanges {
	@Input() results: DxDataGridComponent["dataSource"];
	@Input() gridConfig: TipGridConfig<any>;
	@Input() gridContainer: string;
	@Input() stateGenericName: string;
	lang = input<any>();
	@Input() gridHelper?: GridHelper;
	@Input() templates?: TipGridDxTemplates[]
	@ViewChild(DxDataGridComponent) dataGrid: DxDataGridComponent;
	LOADING_WHEEL_PAUSE_LATENCY: number = 3000;
	private loadIndicatorTimer: ReturnType<typeof setTimeout>;

	@Input() currentGridState: TipPaginatedGridStateInfo;
	@Input() refreshDataSource: boolean;
	rowClickTracker?: TipGridRowCickTrackerType;

	isExporting?: boolean;
	shouldCancelExporting: boolean;
	shouldTriggerGridSelectionChange?: boolean;

	onHeaderSelectionChangedFunc?: Function;
	performTaskAfterQueryFunc?: Function;
	selectionOnGoing: boolean = false;
	// TFS-2528864: Flag to prevent duplicate loadSelectedListRow API calls during programmatic selection
	// When selectGridPageRows calls grid.selectRows(), it triggers selectionChanged event which calls
	// handleGridRowSelection, causing updateHeaderRowSelection to be called twice
	isProgrammaticSelectionInProgress: boolean = false;
	isListGrid: boolean;
	isColumnWidthFixApplied: boolean = false;
	readonly messageDialogBoxService = inject(MessageDialogBoxService);

	constructor() {}

	ngOnInit(): void {
		// Bug 2623616: Reset flag on component initialization
		this.isColumnWidthFixApplied = false;

		if (!this.gridConfig) {
			this.gridConfig = GridComponent.getGridDefaultConfig<any>('gridContainer');
			this.setLoadIndicatorAfterPause();
		}
		this.rowClickTracker = {};
		this.shouldTriggerGridSelectionChange = true;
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
							{ "text": "Max", "summaryType": 'max' }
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

		const {  dataSource, gridContainer, gridHelper, isListGrid, isMultiSelect } = params;
		this.isListGrid = isListGrid;
		if (params.onHeaderSelectionChangedFunc) {
			this.onHeaderSelectionChangedFunc = params.onHeaderSelectionChangedFunc;
		}
		if (params.performTaskAfterQueryFunc) {
			this.performTaskAfterQueryFunc = params.performTaskAfterQueryFunc;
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
				"infoText": this.getGridFooterInfoText(0),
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

		config.onExporting = (e) => {
			if (e.selectedRowsOnly && !e.component.getSelectedRowKeys()?.length) {
				this.messageDialogBoxService.show("RECORD_SELECTION_REQUIRED_TO_EXPORT", MESSAGE_DIALOG_BOX.OK);
				e.cancel = true;
			} else if (!e.component.getVisibleRows()?.length) {
				const msg = e.selectedRowsOnly ? "RECORD_SELECTION_REQUIRED_TO_EXPORT" : "NO_DATA_TO_EXPORT";
				this.messageDialogBoxService.show(msg, MESSAGE_DIALOG_BOX.OK);
				e.cancel = true;
			} else {
				this.shouldCancelExporting = false;
				GridHelper.handleExporting(e, (value) => this.isExporting = value, () => this.shouldCancelExporting);
			}
		}

		if (isMultiSelect) {
			config.selection = {
                "mode": 'multiple',
				"allowSelectAll": true,
            	"showCheckBoxesMode": 'always',
				"selectAllMode": 'page'
            };
		}

		if (gridHelper) {
			this.gridHelper = gridHelper;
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
		if(this.selectionOnGoing) {
			return;
		}

		this.hideLoadIndicator();

		superOnContentReady(e);

		const dataGrid = e.component;
		this.updateGridCurrentStateMetaData(dataGrid);

		if (this.currentGridState.isGridRowDeletionPerformed) {
			if (this.currentGridState.currentPageIndex !== this.currentGridState.selectedHeaderRow.pageIndex
				&& this.currentGridState.pageData.get(this.currentGridState.selectedHeaderRow.pageIndex)?.length) {
				e.component.pageIndex(this.currentGridState.selectedHeaderRow.pageIndex);
			} else {
				this.currentGridState.isGridRowDeletionPerformed = false;
				setTimeout(() => {
					this.handleRowDeletion(this.currentGridState.deletedRowMetaData);
				}, 500);
			}
		}

		if (this.currentGridState.shouldUpdateSelectionOnNextLoad && this.currentGridState.selectedHeaderRow) {
			if (this.currentGridState.currentPageIndex !== this.currentGridState.selectedHeaderRow.pageIndex
				&& this.currentGridState.pageData.get(this.currentGridState.selectedHeaderRow.pageIndex)?.length) {
				e.component.pageIndex(this.currentGridState.selectedHeaderRow.pageIndex);
			} else {
				this.currentGridState.listQueryInitiated = false;
				this.currentGridState.shouldUpdateSelectionOnNextLoad = false;
				if (this.currentGridState.allSelectedRows.length > 0) {
					this.shouldTriggerGridSelectionChange = false;
				}

				setTimeout(() => {
					const selectedRows = lodash.cloneDeep(this.currentGridState.allSelectedRows);

					if (selectedRows.length < 1) {
						selectedRows.push(this.currentGridState.selectedHeaderRow);
					}

					const currentPageData = this.currentGridState.pageData.get(this.currentGridState.currentPageIndex);

					const currentPageSelectedRows = selectedRows.filter(row =>
						currentPageData.some(pageRow => {
							const comparison = pageRow[this.currentGridState.rowKeyProperty ?? 'defaultKey'] == row.rowKey;
							return comparison;
						})
					);

					this.selectGridPageRows(currentPageSelectedRows, selectedRows.length > 1, false, false);
					if (this.performTaskAfterQueryFunc) {
						this.performTaskAfterQueryFunc();
					}
				}, 500);
			}
		} else if (this.currentGridState.listQueryInitiated) {
			if (this.currentGridState.currentPageIndex === 0) {
				this.currentGridState.listQueryInitiated = false;
				setTimeout(() => {
					const pageData = this.currentGridState.pageData.get(0);
					if (pageData && pageData.length > 0 && pageData[0]) {
						const firstRowKey = pageData[0][this.currentGridState.rowKeyProperty];
						const row: TipPaginatedGridRowMetaData = {
							rowKey: firstRowKey,
							rowIndex: 0,
							pageIndex: 0,
							rowData: pageData[0]
						}
						this.selectGridPageRows([row], false, false, true);
						}
					if (this.performTaskAfterQueryFunc) {
						this.performTaskAfterQueryFunc();
					}
				}, 500);
			} else {
				e.component.pageIndex(0);
			}
		} else if (!this.currentGridState.listQueryInitiated && !this.currentGridState.shouldUpdateSelectionOnNextLoad && this.currentGridState.allSelectedRows && this.currentGridState.allSelectedRows.length > 1) {
			const selectedRows = lodash.cloneDeep(this.currentGridState.allSelectedRows);

			const currentPageSelectedRows = selectedRows.filter(row =>
				this.currentGridState.pageData.get(this.currentGridState.currentPageIndex).some(pageRow =>
					pageRow[this.currentGridState.rowKeyProperty ?? 'defaultKey'] === row.rowKey
				)
			);

			if (currentPageSelectedRows.length > 0 && !this.checkAlreadySelected(currentPageSelectedRows)) {
				setTimeout(() => {
					this.selectGridPageRows(currentPageSelectedRows, true, false, false);
				}, 20);
			}
		}

		// Bug 2623616: Fix grid column headers by clearing widths and forcing recalculation
		if (!this.isColumnWidthFixApplied) {
			const gridElement = dataGrid.element();
			const containerWidth = gridElement ? gridElement.offsetWidth : 0;

			if (containerWidth > 0) {
				setTimeout(() => {
					// Clear cached widths and force recalculation
					dataGrid.beginUpdate();
					const currentAutoWidth = dataGrid.option('columnAutoWidth');
					dataGrid.option('columnAutoWidth', false);
					dataGrid.option('columnAutoWidth', currentAutoWidth);
					dataGrid.endUpdate();
					dataGrid.repaint();

					setTimeout(() => {
						const visibleColumns = dataGrid.getVisibleColumns();
						const allColumnsHaveWidth = visibleColumns.every((col: any) => {
							return col.visibleWidth && col.visibleWidth > 30;
						});
						if (allColumnsHaveWidth) {
							this.isColumnWidthFixApplied = true;
						}
					}, 200);
				}, 800);
			}
		}
	}

	checkAlreadySelected(selectedRows: any[]) {
		const visiableSelectedRows = this.getGridInstance().getSelectedRowKeys();
		const selectedRowKeys = selectedRows.map(row => row.rowKey);
		return isSubset(selectedRowKeys, visiableSelectedRows);
	}

	paginatedListGridRowClickHandler(e: RowClickEvent): void {
		$log.info("onRowClick", e);

		if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            // standard gridDoubleClick doesn't work, as we need both single & double click.
            // the only difference is whether or not we navigate to the new page
			const rowMetaData: TipPaginatedGridRowMetaData = {
				rowKey: e.key,
				rowIndex: this.getCurrentPageRowIndexesByRowKeys([e.key])[0],
				pageIndex: this.currentGridState.currentPageIndex,
				rowData: e.data
			}

			if (this.rowClickTracker?.clickTimerId && this.rowClickTracker.lastRowClickedId === e.key) {
				clearTimeout(this.rowClickTracker.clickTimerId);
				this.rowClickTracker = {};
				if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
					this.selectGridPageRows([rowMetaData], false, true, true);
				}
			} else {
				this.rowClickTracker.lastRowClickedId = e.key;
				this.rowClickTracker.clickTimerId = setTimeout(() => {
					if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
						this.selectGridPageRows([rowMetaData], false, false, true);
					}
					this.rowClickTracker = {};
				}, 350);
			}
		}
	}

	paginatedListGridSelectionChangeHandler(e: SelectionChangedEvent): void {
		$log.info('paginatedListGridSelectionChangeHandler', e);

		if (!this.shouldTriggerGridSelectionChange ) {
			this.shouldTriggerGridSelectionChange = true;
			this.updateHeaderRowSelection(this.currentGridState.selectedHeaderRow, false);

			return;
		}

		if (!isObjectNullOrEmpty(this.rowClickTracker)) { // TODO: use this.shouldTriggerGridSelectionChange
			return;
		}

		if (!listNullOrEmpty(e.currentDeselectedRowKeys)) {
			this.handleGridRowDeselection(e.currentDeselectedRowKeys);
		}

		if (!listNullOrEmpty(e.currentSelectedRowKeys)) {
			this.handleGridRowSelection(e.currentSelectedRowKeys);
		}
		e.component.option('pager.infoText', this.getGridFooterInfoText(lodash.size(this.currentGridState.allSelectedRows)));
	}

	handleGridRowDeselection(rowKeys: any[]): void {
		const { allSelectedRows } = this.currentGridState;

		this.currentGridState.allSelectedRows = allSelectedRows.filter(rowData => !rowKeys.includes(rowData.rowKey));

		if (this.currentGridState.allSelectedRows.length > 0) {
			const lastSelectedRow = this.currentGridState.allSelectedRows[this.currentGridState.allSelectedRows.length - 1];
			this.updateHeaderRowSelection(lastSelectedRow, false);
		}
	}

	handleGridRowSelection(rowKeys: any[]): void {
		const { currentPageIndex, allSelectedRows } = this.currentGridState;

		let size = lodash.size(rowKeys);
		if(size > 1) {
			let indexes = this.getCurrentPageRowIndexesByRowKeys(rowKeys);
			let firstRowKeyIndex = indexes[0];
			let lastRowKeyIndex = indexes[size-1];
			if(Math.abs(lastRowKeyIndex-firstRowKeyIndex) === size - 1) {
				rowKeys = lodash.reverse(rowKeys);
			}
		}

		let shouldUpdateHeader: boolean = false;
		rowKeys.forEach(key => {
			// Check if the row with this key already exists in allSelectedRows
			const exists = allSelectedRows.some(selectedRow => selectedRow.rowKey == key);

			if (!exists) {
				    shouldUpdateHeader = true;
					const rowIndex = this.getCurrentPageRowIndexesByRowKeys([key])[0];
					allSelectedRows.push({
					rowKey: key,
					pageIndex: currentPageIndex,
					rowIndex: rowIndex,
					rowData: this.currentGridState.pageData.get(currentPageIndex)[rowIndex]
            	});
			}
		});

		this.currentGridState.allSelectedRows = allSelectedRows;

		// TFS-2528864: Skip updateHeaderRowSelection if we're in the middle of programmatic selection
		// selectGridPageRows already handles the header update when shouldUpdateHeader=true, so we
		// don't want to call it again here and cause duplicate loadSelectedListRow API calls
		if (this.isProgrammaticSelectionInProgress) {
			return;
		}

		if(shouldUpdateHeader && this.currentGridState.allSelectedRows && this.currentGridState.allSelectedRows.length > 0) {
			const lastSelectedRow = this.currentGridState.allSelectedRows[this.currentGridState.allSelectedRows.length - 1];
		    this.updateHeaderRowSelection(lastSelectedRow, false);
		}
	}

	handleRowDeletion(deletedRow: TipPaginatedGridRowMetaData): void {
		let { allSelectedRows, pageData } = this.currentGridState;

		// Standard single key handling
		const deletedRowIndexInSelectedList = allSelectedRows.findIndex(row => row.rowKey === deletedRow.rowKey);
		this.currentGridState.allSelectedRows = allSelectedRows.filter(row => row.rowKey !== deletedRow.rowKey);

		if (listNullOrEmpty(this.currentGridState.allSelectedRows)) {
			const newRowIndex = deletedRow.rowIndex > 0 ? deletedRow.rowIndex - 1 : 0;
			if (!pageData.get(deletedRow.pageIndex)?.length) {
				return;
			}
			const recordToBeSelected = pageData.get(deletedRow.pageIndex)[newRowIndex];
			const recMetaData: TipPaginatedGridRowMetaData = {
				rowKey: recordToBeSelected[this.currentGridState.rowKeyProperty],
				rowData: recordToBeSelected,
				pageIndex: deletedRow.pageIndex,
				rowIndex: newRowIndex
			}

			this.selectGridPageRows([recMetaData], false, false, true);
		} else {
			const newSelectedRowIndex = deletedRowIndexInSelectedList > 0 ? deletedRowIndexInSelectedList - 1 : 0;
			this.selectGridPageRows([this.currentGridState.allSelectedRows[newSelectedRowIndex]], true, false, true);
		}
	}

	selectRowsAndConfirm(selectedRowKeys: any[], keepPreviousSelections?: boolean) {
		const grid = this.getGridInstance();
		this.selectionOnGoing = true;
		grid.selectRows(selectedRowKeys, keepPreviousSelections).then(() => {
			let selctions = grid.getSelectedRowKeys();
			if (!isSubset(selectedRowKeys, selctions)) {
				setTimeout(() => {
					this.selectRowsAndConfirm(selectedRowKeys, keepPreviousSelections);
				}, 500);
			} else {
				grid.repaint();
				setTimeout(() => {
					this.selectionOnGoing = false;
				}, 500);
			}
		});
	}



	selectGridPageRows(selectedRows: TipPaginatedGridRowMetaData[], keepPreviousSelections?: boolean, navigateToRecord?: boolean,
			shouldUpdateHeader?: boolean): void {
		// TFS-2528864: Set flag to prevent duplicate updateHeaderRowSelection call
		// grid.selectRows() triggers selectionChanged event synchronously, which would call handleGridRowSelection
		// and cause updateHeaderRowSelection to be invoked twice (once here, once in event handler)
		this.isProgrammaticSelectionInProgress = true;

		const selectedRowKeys = selectedRows.map(row => row.rowKey);
		const grid = this.getGridInstance();

		if (keepPreviousSelections) {
			this.selectRowsAndConfirm(selectedRowKeys, keepPreviousSelections);
		} else {
			grid.selectRows(selectedRowKeys, keepPreviousSelections);
		}

		let { allSelectedRows } = this.currentGridState;

		if (!keepPreviousSelections) {
			allSelectedRows = [];
		}

		selectedRows.forEach(newSelectedRow => {
			const exists = allSelectedRows.some(selectedRow => selectedRow.rowKey == newSelectedRow.rowKey);

			if (!exists) {
				const rowIndex = this.currentGridState.pageData.get(newSelectedRow.pageIndex).findIndex(row => row[this.currentGridState.rowKeyProperty] === newSelectedRow.rowKey);
				allSelectedRows.push({
					rowKey: newSelectedRow.rowKey,
					pageIndex: newSelectedRow.pageIndex,
					rowIndex: rowIndex,
					rowData: this.currentGridState.pageData.get(newSelectedRow.pageIndex)[rowIndex]
            	});
			}
		});

		if (shouldUpdateHeader && allSelectedRows && allSelectedRows.length > 0) {
			const lastSelectedRow = allSelectedRows[allSelectedRows.length - 1];
			this.updateHeaderRowSelection(lastSelectedRow, navigateToRecord);
		}

		this.currentGridState.allSelectedRows = allSelectedRows;
		grid.option('pager.infoText', this.getGridFooterInfoText(lodash.size(this.currentGridState.allSelectedRows)));

		// TFS-2528864: Clear flag after programmatic selection is complete
		this.isProgrammaticSelectionInProgress = false;
	}

	updateGridCurrentStateMetaData(dataGrid: dxDataGrid) {
		this.currentGridState.currentPageIndex = dataGrid.pageIndex();
		this.currentGridState.pageSize = dataGrid.pageSize();
		this.currentGridState.pageCount = dataGrid.pageCount();
		this.currentGridState.totalCount =  dataGrid.totalCount();
	}

	updateHeaderRowSelection(selectedRow: TipPaginatedGridRowMetaData, navigateToRecord?: boolean): void {
		this.currentGridState.selectedHeaderRowIndex = selectedRow.rowIndex;
		this.currentGridState.selectedHeaderRowPageIndex = selectedRow.pageIndex;
		this.currentGridState.selectedHeaderRow = {
			rowKey: selectedRow.rowKey,
			pageIndex: selectedRow.pageIndex,
			rowIndex: selectedRow.rowIndex,
			rowData: selectedRow.rowData
		};

		if (this.onHeaderSelectionChangedFunc && this.currentGridState.pageData.has(selectedRow.pageIndex)) {
			this.onHeaderSelectionChangedFunc(selectedRow.rowData, navigateToRecord);
		}
	}

	updateSelectedRowIndex(pageIndex: number) {
		for(const element of this.currentGridState.allSelectedRows) {
			if(element.pageIndex === pageIndex) {

				let currentRowIndex = this.currentGridState.pageData.get(pageIndex).findIndex(row => {
					return row[this.currentGridState.rowKeyProperty ?? 'defaultKey'] === element.rowKey
				})

				if(currentRowIndex > -1) {
					element.rowIndex = currentRowIndex;
					if(this.currentGridState.selectedHeaderRow && this.currentGridState.selectedHeaderRow.rowKey === element.rowKey) {
						this.currentGridState.selectedHeaderRow.rowIndex = currentRowIndex;
						this.currentGridState.selectedHeaderRowIndex = currentRowIndex;
					}
				} else {
					console.warn('GRID COMPONENT: Could not update row index for selected row key:', element.rowKey);
				}
			}
		}
	}


	getRowKeysByRowIndexes(rowIndexes: number[]): any[] {
		const grid = this.getGridInstance();
		return rowIndexes.map(rowIndex => grid.getKeyByRowIndex(rowIndex));
	}

	getCurrentPageRowIndexesByRowKeys(keys: any[]): number[] {
		const grid = this.getGridInstance();
		const visibleDataRows = grid.getVisibleRows()?.filter(r => r.rowType === 'data') || [];
		return keys
			.map(searchKey => visibleDataRows.findIndex(r => r.key === searchKey))
			.filter(index => index !== -1);
	}

	setLoadIndicatorAfterPause(): void {
		this.loadIndicatorTimer = setTimeout(() => {
			this.gridConfig.loadPanel = {
				showIndicator: true,
				showPane: true,
				text: "Loading.."
			}
		}, this.LOADING_WHEEL_PAUSE_LATENCY);
	}

	hideLoadIndicator(): void {
		clearTimeout(this.loadIndicatorTimer);
		this.gridConfig.loadPanel = {
			showIndicator: false,
			showPane: false,
			text: ""
		}
	}

	getGridInstance() {
		return this.dataGrid?.instance;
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

	setupCustomStoreForQuery(key: string, params: QueryBuilderQueryType, queryFunc: TipPaginationQueryFunction): CustomStore {
		if (this.gridHelper && (!this.currentGridState || (this.currentGridState.listQueryInitiated && !this.currentGridState.shouldUpdateSelectionOnNextLoad))) {
			sessionStorage.removeItem(this.gridHelper.genericConfigName);

			// TFS-2528864: After clearing sessionStorage, force DevExtreme to reload state to prevent column misalignment
			// When sessionStorage is cleared AFTER grid initialization, DevExtreme's in-memory state becomes out of sync
			// Calling state(null) forces the grid to reinitialize with cleared state and recalculate column widths
			// Only executes when sessionStorage was actually cleared (when listQueryInitiated = true)
			const grid = this.getGridInstance();
			if (grid && this.currentGridState?.listQueryInitiated) {
				grid.state(null);
			}
		}

		let useParamsFilter = true;
        const customStore = new CustomStore({
            "key": key,
            "load": (loadOptions) => {
                if(!this.isValidLoadOptions(loadOptions)) {
                    return Promise.resolve([]);
                }

                const plainObject: { [key: string]: string } = this.extractValidLoadOptionsAsPlainObject(loadOptions);
                if (useParamsFilter) {
                    plainObject.filter = params.loadOptions?.filter;
                    useParamsFilter = false;
                }
                if (plainObject) {
                    params.loadOptions = plainObject;
                }
                params.exportingData = !!this.isExporting;
                params.requireTotalCount = true;
                return queryFunc(params).then((response => {
					const shouldUpdateGridState = !params.exportingData && !!params.loadOptions?.take && this.isListGrid;
					this.doCommonTasksAfterQuery(response, shouldUpdateGridState);
					return response;
				}))
            }
        });

		return customStore;
	}

	isValidLoadOptions(loadOptions: LoadOptions<any>): boolean {
		return loadOptions.userData !== undefined || loadOptions.requireTotalCount !== undefined || this.isExporting;
	}

	extractValidLoadOptionsAsPlainObject(loadOptions: LoadOptions): { [key: string]: string } {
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
			'isExport'
    ].forEach((i) => {
			let optionValue = loadOptions[i as keyof LoadOptions];
            if (i === 'sort' && Array.isArray(optionValue)) {
                optionValue = GridHelper.processSortSelectors(optionValue);
            }

			if (i === 'filter' && Array.isArray(optionValue)) {
                optionValue = GridHelper.replaceFilterSelectors(optionValue);
                optionValue = GridHelper.handleNotEqualOperation(optionValue);
                optionValue = GridHelper.addMissingAndOperator(optionValue);
                optionValue = GridHelper.processDateObjectsInFilter(optionValue);
            }

			if (i in loadOptions && !isNullOrEmptyZeroAsNotNull(optionValue)) {
				map.set(i, JSON.stringify(optionValue));
			}
		});

		const plainObject: { [key: string]: string } = {};

		map.forEach((value, key) => {
			plainObject[key] = value;
		});

		return plainObject;
	}

	doCommonTasksAfterQuery(response: LoadResultObject, shouldUpdateGridState: boolean): void {
		if (this.isExporting && !response?.totalCount) {
			this.shouldCancelExporting = true;
			this.messageDialogBoxService.show("RECORD_SELECTION_REQUIRED_TO_EXPORT", MESSAGE_DIALOG_BOX.OK);
		} else if (shouldUpdateGridState) {
			const currentPageIndex = this.getGridInstance().pageIndex();
			this.setPageData(currentPageIndex, response.data);
			this.updateSelectedRowIndex(currentPageIndex);
		}
	}

	setPageData(currentPageIndex: number, responseData: any): void {
		if (!Array.isArray(responseData)) {
			console.warn('Invalid responseData: expected an array');
			return;
		}

		let adjustedData = responseData;
		const datagrid = this.getGridInstance();
		// If grouping is applied, there may be an extra record at the beginning and/or at the end.
		if (datagrid && isGridInGroupMode(datagrid)) {
			const pageSize = datagrid.pageSize();
			// if currentPageIndex is not 0, then there is an extra record at the begining
			const fromIndex = (currentPageIndex === 0) ? 0 : 1;
			const toIndex = fromIndex + pageSize;
			adjustedData = responseData.slice(fromIndex, toIndex);
		}

		// Save the adjusted (cleaned) page data
		this.currentGridState.pageData.set(currentPageIndex, adjustedData);
	}

	getGridFooterInfoText(selectedCount) {
		return `Selected Rows: ${selectedCount} | {2} Records | Page`;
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

	clearGridSettings() {
		const dataGrid = this.getGridInstance();

		if (dataGrid) {
			dataGrid.clearFilter();
			dataGrid.clearSorting();
			dataGrid.clearGrouping();
			dataGrid.searchByText('');

			if (this.gridHelper && this.gridHelper.genericConfigName) {
				sessionStorage.removeItem(this.gridHelper.genericConfigName);
			}
			dataGrid.state(null);

			dataGrid.refresh();
		}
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
