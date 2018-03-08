'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class SfeListController extends ShopFloorExecutionController {
    constructor(sfeOperationsService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeOperations', dataService, shopfloorexecutiondomain, sfeOperationsService, $state, $stateParams, $q, $scope, $timeout, $location);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.sfeOperationsService = sfeOperationsService;
        this.sfeOperationsGridContainer = 'sfeOperationsGridContainer';
        // this.ncTypeListGridContainer = 'ncTypeListGridContainer';
        this.sfeOperationsListGenericName = this.enums.SFE__OPERATIONS_LIST_GENERIC_NAME;
        this.parentScope = $scope.$parent.$parent.vm;
        this.sfeOperationsGridData = [];
        // if(this.internalUserOrAdmin){
        //     this.qyeryButton = true;
        // }else{
        //     this.qyeryButton = false;
        // }

        let self = this;

        $scope.$on('tip:logout', (event) => {
            $log.info("caList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if (this.vari) {
            this.sfeOperationsGridConfig = this.listGetGridConfig(this);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.sfeOperationsGridConfig = self.listGetGridConfig(self);                
            });
        }
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.sfeOperationsService.getListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['editing'] = {
            mode: 'row'
        }
        gridConfig['export'] = {
            enabled: true
        }
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results',
        }
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(self.sfeOperationsGridContainer);

            // if(this.domain.getSfeList().length > 0){

            //     let filter =  dataGrid.getCombinedFilter();
            //     $log.info('filter', filter);
            //     let sortOptions =  dataGrid.getDataSource().sort();

            //     var lastSelectedRow = self.domain.getSelectedListRow();
            //     var keys = dataGrid.getSelectedRowKeys();
            //     if ( keys.length == 0 && lastSelectedRow == null ) {
            //         e.component.selectRowsByIndexes(0);
            //         self.ncRowData = e.component.getSelectedRowsData(0)[0];
            //         self.domain.setSelectedListRow(self.ncRowData);
            //         if (self.ncRowData) {
            //             // super.setHeaderInfo(self.ncRowData, self.parentScope);
            //         }
            //     } else if ( lastSelectedRow ){
            //         this.changeSelectedRow();
            //         super.setHeaderInfo(lastSelectedRow, self.parentScope);
            //     } 

            //     self.mapSource.filter(filter ? filter: null);
            //     self.mapSource.sort(sortOptions ? sortOptions:null);

            //     self.domain.setCurrentGridResults(self.mapSource.store()._array);

            //     let self_ = this;
            //     if (filter || sortOptions){
            //         self_.mapSource.load()
            //         .done(function (items) {
            //             $log.info('My filtered datasource', items);
            //             self_.domain.setCurrentGridResults(items);
            //             if(!self_.firstLoad){
            //                 self_.domain.currentRecordIndex = 0;
            //                 self_.setRecord((self.domain.getCurrentGridResults()[self_.domain.currentRecordIndex]), self.parentScope);
            //                 self_.changeSelectedRow();
            //             }
            //             else{
            //                 self_.firstLoad = false;
            //             }
            //             });
            //     } 
            // }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.clear();
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            // if (e.key) {
            //     var rowData = e.key;
            //     this.domain.currentNcRecordIndex = this.domain.currentGridResults.indexOf(e.data);
            //     this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentNcRecordIndex];
            //     self.domain.setSelectedListRow(rowData);
            //     self.changeSelectedRow();
            //     super.setHeaderInfo(rowData, self.parentScope);
            //     self.domain.setNcType({});

            //     let request = {
            //         loginId: self.userData.loginId,
            //         businessUnit: self.userData.businessUnit,
            //         ncsn: rowData.ncsn,
            //         ncnumber: rowData.ncNumber,
            //         securityGroups: self.userData.securityGroups,
            //         siteCode: self.userData.restrictSupplierSite,
            //         supplierNumber: self.userData.restrictSupplier,
            //         isNcViewOnly: rowData.isNcViewOnly
            //     }
            //     this.dataService.getNcRecord(request)
            //     .then(data => {
            //         if (!data.message || data.messageType === 'INFO') {
            //             self.domain.setNcData(data.data);
            //             self.navigateToIdentificationTab(rowData);
            //         }});
            // }
            
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
        }
        gridConfig['stateStoring'] = initGridStateStoring(self, self.sfeOperationsGridContainer, self.sfeOperationsGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.sfeOperationsGridContainer, self.sfeOperationsGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
            if ( !self.internalUserOrAdmin ) {
                let mr = {
                    location: "after",
                    widget: "dxButton",
                    options: {
                        hint: self.vari[0].REFRESH,
                        icon: "refresh",
                        onClick: function (e) {
                            self.refreshData();
                        }
                    }
                };
                e.toolbarOptions.items.push(mr);
            }  
        }
        return gridConfig;
    }

    loadSfeListGrid(params) {
        this.domain.lastQuery = params;
        var self = this;
        this.sfeOperationsGridData = this.dataService.querySfeList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    // self.$state.go('error', { data: data.data.message });
                } else {
                    // self.sfeOperationsGridData = data.data.sfeOperations;
                    // self.mapSource = new DevExpress.data.DataSource({
                    //     store: self.sfeOperationsGridData,
                    //     paginate: false
                    // }); 
                    // self.domain.pwAdmin = data.data.ncPwadmin;
                    // self.ncPwAdmin = data.data.ncPwadmin;
                    // self.domain.setSfeList(data.data.sfeOperations);
                    // self.domain.currentRecordIndex = 0;
                    // self.firstLoad = true;
                }
                $log.info('RESULTS: ', data);
            });
    }

    refreshData() {
        if ( this.domain.lastQuery ) {
            this.loadSfeListGrid(this.domain.lastQuery);
        }
    }

    navigateToIdentificationTab(rowData) {
        let params = { ncDTO: rowData, fromState: this.fromState };
        $log.info('navigateToOperations', params);
        this.navigateToIdentification(params);
    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.sfeOperationsGridContainer);
        dataGrid.selectRows(this.domain.selectedListRow, false);
    }

}

export default SfeListController;
