// LINT_TAG EEE3133623D7B630B56D49BDF824479C4FD6B4330DB968E122EE08A1C830457A
'use strict';
import $log from 'hlog';
import AmTypeController from '../amType.controller'
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class AmTypeListController extends AmTypeController {
    constructor(amTypeListService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $location, $timeout, amTypeService, messageDialogBoxService) {
        super("amTypeList", amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.amTypeListService = amTypeListService;
        this.parentScope = $scope.$parent.$parent;
        this.amTypeService = amTypeService;
        this.amTypeListGridContainer = this.enums.AM_TYPE_LIST_GRID_CONTAINER;
        this.amTypeListGenericName = this.enums.AM_TYPE_LIST_GRID_GENERIC_NAME;
        let self = this;

        this.scope.$on('AM_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.scope.$on('AM_SHOW_HISTORY_CHANGED', (event, arg) => {
            this.amTypeFilter();
            getGridInstance(this.amTypeListGridContainer).refresh();
        });

        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.amTypeListCurrentGridConfig = this.getAmTypeListCurrentGridConfig(this);
        if (!this.domain.amTypeGridOriginalData || this.domain.amTypeGridOriginalData.length < 1) {
            let params = {
                businessUnit: this.userData.businessUnit
            }
            this.amTypeListService.getAmTypeCurrentList(params).then(data => {
                if(data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data.amTypes) {
                        let dateModifiedData = data.amTypes.map(row => {
                            //this.domain.convertDataForUi(row);
                            
                            return row;
                        });
                        this.domain.amTypeGridOriginalData = dateModifiedData;
                    } else {
                        this.domain.amTypeGridData = [];
                    }
                    this.amTypeFilter();
                    this.domain.firstLoad = true;
                }
            });
        } else {
            this.amTypeFilter();
        }
    }

    getAmTypeListCurrentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.amTypeListService.getAmTypeListCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.amTypeListGridContainer);

            if (this.domain.amTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.amTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.amTypeRowData) {
                        this.domain.currentSelectedRecord = self.amTypeRowData
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.amTypeGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.amTypeGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if(newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.amTypeGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });  
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.amTypeListGridContainer, self.amTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.amTypeListGridContainer, self.amTypeListGenericName, self.amTypeListCurrentGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.amtype.amtypeactivation');
            } else {
                this.domain.currentSelectedRecord = e.data
                this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                this.domain.currentRecordIndex = this.domain.amTypeGridResults.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.amTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    amTypeFilter() {
        let previousLength = this.domain.amTypeGridData.length;
        this.domain.amTypeGridData = this.domain.amTypeGridOriginalData.filter(item => item.auditTypeCode.startsWith(this.domain.amTypeFilterValue));
        if(previousLength != this.domain.amTypeGridData.length) {
            let dataGrid = getGridInstance(this.amTypeListGridContainer);
            dataGrid.clearSelection();
            this.domain.currentSelectedRecord = {};
        }
        this.domain.createMapSource();
    }
}

export default AmTypeListController;