'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

class loginIdSupplierAccessController extends LoginIdController {
    constructor(loginIdSupplierAccessService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('loginidsupplieraccess', dataService, loginIdDomain, loginIdSupplierAccessService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.loginIdSupplierAccessService = loginIdSupplierAccessService;
        this.parentScope = $scope.$parent.$parent;
        this.loadData();
        var self = this;

        self.result = {};
        $scope.$on('tip:logout', () => {
            $log.info("loginIdSupplierAccess tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

    }

    loadData() {
        this.loadLoginIdSupplierAccess();
        this.loginIdSupplierAccessGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.loginIdSupplierAccessService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        }
        gridConfig.scrolling = {
            mode: 'infinite'
        }
        gridConfig.height = 500
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.loginIdSupplierAccessGridContainer);

            if (this.domain.loginIdSupplierAccessGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                // let lastSelectedRow = self.domain.currentSelectedLoginIdRecord;
                // let keys = dataGrid.getSelectedRowKeys();
                // if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                //     e.component.selectRowsByIndexes(0);
                //     self.loginIdRowData = e.component.getSelectedRowsData(0)[0];
                //     if (self.loginIdRowData) {
                //         this.domain.currentSelectedLoginIdRecord = self.loginIdRowData
                //     }
                // } else if (lastSelectedRow) {
                //     this.changeSelectedRow();
                // }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentLoginIdGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentLoginIdGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord((self.domain.currentLoginIdGridResults[self.domain.currentRecordIndex]));
                                self.changeSelectedRow();
                            }
                            else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        }

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);

        }

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            // this.domain.currentSelectedLoginIdRecord = e.data
            // this.domain.currentRecordIndex = this.domain.currentLoginIdGridResults.indexOf(e.data);
            // this.$state.go("app.accesscontrol.loginid.loginiddetails");
        }

        gridConfig.onCellClick = e => {
            e.data.selected = !e.data.selected;
        }

        gridConfig.stateStoring = initGridStateStoring(self, self.loginIdSupplierAccessGridContainer, self.loginIdSupplierAccessGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.loginIdSupplierAccessGridContainer, self.loginIdSupplierAccessGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        }

        return gridConfig;
    }

    loadLoginIdSupplierAccess() {
        if (this.domain.currentSelectedLoginIdRecord && this.domain.currentSelectedLoginIdRecord.loginid) {
            const params = {
                loginId: this.domain.currentSelectedLoginIdRecord.loginid,
                businessUnit: this.domain.currentSelectedLoginIdRecord.businessUnit
            };

            this.loginIdSupplierAccessService.getLoginIdSupplierAccess(params)
                .then(data => {
                    if (data.message) {
                        self.warningMessage = data.message;
                        console.log(data.message);
                        // angular.element("#loginIdQueryWarningModal").modal("show");
                    } else {
                        if (data.loginIdSupplierAccessList) {
                            this.loginIdSupplierAccessGridData = data.loginIdSupplierAccessGridData;
                        } else {
                            this.loginIdSupplierAccessGridData = [];
                        }
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.loginIdSupplierAccessGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedLoginIdRecord, false);
    }

}

export default loginIdSupplierAccessController;
