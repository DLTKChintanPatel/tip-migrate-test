// LINT_TAG D3A5D313831A8982D2753A5E6D4B4218A63F97711996C54C8E687437CE041D8E
'use strict';
import $log from 'hlog';
import PartCriticalityCodeController from '../partCriticalityCode.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class PartCriticalityCodeListController extends PartCriticalityCodeController {
    scope: any;
    location: any;
    partCriticalityCodeListService: any;
    parentScope: any;
    partCriticalityCodeGridContainer: any;
    partCriticalityCodeGridGenericName: any;
    partCriticalityCodeListData: any[];
    partCriticalityCodeGridConfig: { allowColumnReordering: boolean; columnResizingMode: string; allowColumnResizing: boolean; columnAutoWidth: boolean; columnChooser: { visible: boolean; enabled: boolean; height: number; width: number; mode: string; emptyPanelText: string; }; bindingOptions: { dataSource: string; }; editorOptions: { inputAttr: { autocomplete: string; }; }; export: { enabled: boolean; fileName: string; allowExportSelectedData: boolean; }; grouping: { autoExpandAll: boolean; expandMode: string; }; groupPanel: { visible: boolean; }; filterRow: { visible: boolean; }; headerFilter: { visible: boolean; allowSearch: boolean; }; sorting: { mode: string; }; rowAlternationEnabled: boolean; selection: { mode: string; }; paging: { enabled: boolean; }; scrolling: { mode: string; showScrollbar: string; useNative: boolean; scrollByContent: boolean; scrollByThumb: boolean; }; height: number; wordWrapEnabled: boolean; cacheEnabled: boolean; onContentReady: (e: any, showRecordNum: any) => void; onCellClick: (e: any) => void; customizeColumns: (columns: any) => void; onRowScroll: (e: any) => void; onExporting: (e: any) => void; onContextMenuPreparing: (e: any) => void; };
    
    constructor(partCriticalityCodeListService, dataService, $state, partCriticalityCodeDomain, $stateParams, $q, $scope, $location, $timeout, partCriticalityCodeService, messageDialogBoxService) {
        super("partCriticalityCodeList", partCriticalityCodeService, dataService, $state, partCriticalityCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.partCriticalityCodeListService = partCriticalityCodeListService;
        this.parentScope = $scope.$parent.$parent;
        this.partCriticalityCodeGridContainer = this.enums.PART_CRITICALITY_CODE_GRID_CONTAINER;
        this.partCriticalityCodeGridGenericName = this.enums.PART_CRITICALITY_CODE_GRID_GENERIC_NAME;
        let self = this;
        this.partCriticalityCodeListData = [];

        $scope.$on('PART_CRITICALITY_CODE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.partCriticalityCodeGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.partCriticalityCodeGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.partCriticalityCodeListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true,
            "fileName": 'DataFile',
            "allowExportSelectedData": true
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.partCriticalityCodeGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lastSelectedRow === {})) {
                    e.component.selectRowsByIndexes(0);
                    self.partCriticalityCodeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.partCriticalityCodeRowData) {
                        this.domain.currentSelectedRecord = self.partCriticalityCodeRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.originalGridDataResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.originalGridDataResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.originalGridDataResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
            this.setAccess();
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.partCriticalityCodeGridContainer, self.partCriticalityCodeGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.partCriticalityCodeGridContainer, self.partCriticalityCodeGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.partcriticalitycode.partcriticalitycodeformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            superOnRowScroll(e);
        };

        return gridConfig;
    }
}

export default PartCriticalityCodeListController;
