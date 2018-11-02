// LINT_TAG A3E2731AAF5CF4BF4144083164BFEB7B8A1035676975199C1AAC4F8C9569AFC9
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller'
import GridController from './../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../grid/grid.controller';

class CaTypeListController extends CaTypeController {
    constructor(caTypeListService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("caTypeList", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.caTypeListService = caTypeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.caTypeService = caTypeService;
        this.caTypeListGridContainer = this.enums.CA_TYPE_LIST_GRID_CONTAINER;
        this.caTypeListGenericName = this.enums.CA_TYPE_LIST_GRID_GENERIC_NAME;
        let self = this;

        this.scope.$on('CA_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.createMapSource();
        this.loadData();
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.caTypeGridData.slice(),
            paginate: false
        });
    }

    loadData() {
        this.caTypeListCurrentGridConfig = this.getCaTypeListCurrentGridConfig(this);
        if (!this.domain.caTypeGridData || this.domain.caTypeGridData.length < 1) {
            let params = {
                businessUnit: this.userData.businessUnit
            }
            this.caTypeListService.getCaTypeCurrentList(params).then(data => {
                if(data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data.caTypeList) {
                        let dateModifiedData = data.caTypeList.map(row => {
                            row.revDateText = this.dateToFrmtDateDetailed(row.revDate);
                            return row;
                        });
                        this.domain.caTypeGridData = dateModifiedData;
                        this.createMapSource();
                    } else {
                        this.domain.caTypeGridData = [];
                    }
                    this.domain.firstLoad = true;
                }
            });
        }
        
    }

    getCaTypeListCurrentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.caTypeListService.getCaTypeListCurrentGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.caTypeListGridContainer);

            if (this.domain.caTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.caTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.caTypeRowData) {
                        this.domain.currentSelectedRecord = self.caTypeRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.caTypeGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.caTypeGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.caTypeGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.caTypeListGridContainer, self.caTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.caTypeListGridContainer, self.caTypeListGenericName, self.caTypeListCurrentGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                alert(JSON.stringify(e));
                //this.$state.go('app.catype.');
            } else {
                this.domain.currentSelectedRecord = e.data
                this.domain.currentRecordIndex = this.domain.caTypeGridResults.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.caTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
}

export default CaTypeListController;