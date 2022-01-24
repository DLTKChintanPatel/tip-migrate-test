// LINT_TAG 6D7F916A5BC3C9548BFD4E071A8EA86146ED3C633D5BE0196FB5E0656C183689
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';

class SmListController extends SupplierMasterController {
    constructor(smSupplierRecoveryService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('smSupplierRecovery', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.smSupplierRecoveryService = smSupplierRecoveryService;
        this.smSupplierRecoveryGridContainer = 'smSupplierRecoveryGridContainer';
        this.smTypeListGridContainer = 'smTypeListGridContainer';

        if (this.vari) {
            this.smSupplierRecoveryGridConfig = this.getListGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smSupplierRecoveryGridConfig = self.getListGridConfig(self.vari);
            });
        }
        this.isSmSuppRecoveryViewOnly = false;
        this.smSupplierRecoverygridCanEdit = true;
        if (this.domain.isAuthorizedAccess) {
            this.validateUnAuthorizedAccess("SRtsSupplierRecovery7");
        }
        if (this.domain.getSMList().length > 0) {
            this.smSupplierRecoveryGridData = this.domain.getSMList();
        } else {
            this.loadSMListGrid();
        }
        // let self1= this;
        // $scope.$on('SITE_CODE_CHANGED', function (event, arg) {
        //     self1.loadSMListGrid();
        // }

        // $scope.$on('SITE_CODE_CHANGED', function (event, arg) {
        //     self1.loadSMListGrid();
        // }

        this.activate();
    }

    activate() {
        super.activate();
        this.applyMenuItemAccess();
    }

    getListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smSupplierRecoveryService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] = {
            "mode": 'row'
        };
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.smSupplierRecoveryGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.smRowData = e.component.getSelectedRowsData(0)[0];
                if (this.smRowData) {
                    let defer = this.getSM(this.smRowData);
                    defer.then(data => {
                        if (!data.message) {
                            this.domain.setDomainData(data);
                            let rowData = data.smResults;
                            super.setHeaderInfo(rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber);
                        }
                    });
                }
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let defer = this.getSM(e.data);
                defer.then(data => {
                    $log.info('Received Selected Row Data: ', data);
                    if (data.message) {
                        this.$state.go('error', { "data": data.message });
                    } else {
                        if (data) {
                            this.domain.setDomainData(data);
                            this.navigateToIdentificationTab(data.smResults);
                        }
                    }
                });
            }
        };
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
        };
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
        };
        return gridConfig;
    }

    getSmTypeListGrid() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smSupplierRecoveryService.getSmTypeListGridColumns(this.vari[0]);
        gridConfig['editing'] = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.smTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    loadSMListGrid() {
        this.smSupplierRecoveryGridData = this.smSupplierRecoveryService.getSMListData()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.smSupplierRecoveryGridData = data.smresponseDTO;
                    this.smPwadmin = data.smPwadmin;
                    this.domain.setSmPwadmin(this.smPwadmin);
                    // this.domain.setCAList(this.caListGridData);
                }
            });
    }

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getSM(rowData) {
        return this.smSupplierRecoveryService.getSmData(rowData);
    }

    createSM() {
        //Clear domain data
        this.smTypeListGridConfig = this.getSmTypeListGrid();
        this.smSupplierRecoveryService.getSmTypeList()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.smTypeListGridData = data.smTypes;
                    // this.domain.setCAList(this.caListGridData);
                }
            });
        angular.element('#SmTypeSelect').modal('show');
        // this.domain.setDomainData([]);
        // this.navigateToIdentificationTab();
    }

    navigateToIdentificationTab(rowData) {
        var params = { "auditDTO": rowData, "fromState": this.fromState };
        $log.info('navigateToCaIdentification', params);
        super.setHeaderInfo(rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber);
        this.navigateToIdentification(params);
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmSuppRecoveryViewOnly = true;
        this.smSupplierRecoverygridCanEdit = false;
    }

    smTypeSelectOKClick() {
        $log.info('Submit SM type');
        let dataGrid = getGridInstance(this.smTypeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);
        angular.element('#SmTypeSelect').modal('hide');
        if (selectedRows.length > 0) {
            let smType = selectedRows[0];
            this.domain.clear();
            this.domain.setSmType(smType);

            this.navigateToIdentification();
        }
    }
}

export default SmListController;
