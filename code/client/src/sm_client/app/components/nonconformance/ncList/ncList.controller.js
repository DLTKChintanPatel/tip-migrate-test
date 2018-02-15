'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class NcListController extends NonconformanceController {
    constructor(ncListService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ncList', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $timeout, $location);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.ncListService = ncListService;
        this.ncListGridContainer = 'ncListGridContainer';
        this.ncTypeListGridContainer = 'ncTypeListGridContainer';
        this.ncListGenericName = this.enums.NONCONFORMANCE_LIST_GENERIC_NAME;
        this.internalUserOrAdmin = (this.userData.restrictSupplier == null? true:false);
        this.parentScope = $scope.$parent.$parent.vm;
        this.ncTypeListGridData = [];
        // if(this.internalUserOrAdmin){
        //     this.qyeryButton = true;
        // }else{
        //     this.qyeryButton = false;
        // }
        this.qyeryButton = false;
        let self = this;
        if (this.vari) {
            this.ncListGridConfig = this.listGetGridConfig();
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.ncListGridConfig = self.listGetGridConfig();                
            });
        }
        $scope.$on('tip:logout', (event) => {
            $log.info("nclist tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.queryArg = {
            queryType: 'NC', 
            accessName: '', 
            useDefault: false, 
            loadFunction: this.loadNcListGrid, 
            autoLoad: true,
            ctx: this
        };

        if(this.internalUserOrAdmin && this.userData.suppliers.length == 0){
            this.queryArg.autoLoad = false;
            this.ncListGridData = [];
        }

        this.ncListgridCanEdit = this.gridCanEdit;
        this.userData = dataService.getUser().getUserData();
        this.domain.setIsStateFromNcUIConfig(false);

        //this.loadNcListGrid();

        $('#ncDisposition').show();

        $scope.$on('SEND_QB_PREP', function(event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });
    }

    listGetGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncListService.getListGridColumns(this.vari[0]);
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
            'editing.allowUpdating': false,
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding': 'vm.gridcanedit',
        }
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.ncListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.ncRowData = e.component.getSelectedRowsData(0)[0];
                if (this.ncRowData) {
                    // TODO: lgh - 1/31/2018: Forcing isNcViewOnly to true since we are only fetching the NC data for the header here and this prevents locking. 
                    // A better way to handle this might be to return the fields needed for the header to display as part of the list data. 
                    // That way we don't have to call back to the server in getNc() at all.
                    // Otherwise a specific locking variable would be clearer.
                    this.ncRowData.isNcViewOnly = true;
                    
                    let defer = this.getNc(this.ncRowData);
                    defer.then(data => {
                        // if (!data.message) {
                        //     let rowData = data
                        //     // super.setHeaderInfo(rowData.revision, rowData.caStatus, rowData.whoModified, rowData.dateModified, rowData.caWhoResp, rowData.businessUnit, rowData.canumber);
                        // }
                        this.domain.setNcData(data);
                        super.setHeaderInfo(data.ncRecord, this.parentScope);
                        
                        // TODO: lgh - 1/31/2018: Set isNcViewOnly back to false after getting the NC data. 
                        // The call to getNc() in the onRowClick will set it correctly so locking will happen as needed.
                        this.ncRowData.isNcViewOnly = false;
                    });
                }
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.currentDeselectedRowKeys.length > 0) {
                super.unlockNc(e.currentDeselectedRowKeys[0].ncsn);
            }
            this.domain.clear();
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            let defer = this.getNc(e.data);
            defer.then(data => {
                $log.info('Received Selected Row Data: ', data);
                // if (data.message) {
                //     this.$state.go('error', { data: data.message });
                // } else {
                if (data) {
                    this.domain.setNcType({});
                    this.domain.setNcData(data);
                    super.setHeaderInfo(data.ncRecord, this.parentScope);
                    this.navigateToIdentificationTab(data);
                }
                // }
            });
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.ncListGridContainer, this.ncListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, this, this.ncListGridContainer, this.ncListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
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

    getNcTypeListGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncListService.getNcTypeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['editing'] = {
            mode: 'row'
        }
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.ncTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            if ( gridDoubleClick(e) ) {
                this.ncTypeSelectOkClick();
            }
        }
        gridConfig['onKeyDown'] = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;
                    this.ncTypeSelectOkClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element('#NcTypeSelect').modal('hide');
                    break;
            }
        }
        return gridConfig;
    }

    loadNcListGrid(params) {
        this.domain.lastQuery = params;
        this.ncListGridData = this.dataService.queryNcList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.$state.go('error', { data: data.data.message });
                } else {
                    this.ncListGridData = data.data.ncList;
                    this.ncPwAdmin = data.data.ncPwadmin;
                    this.domain.setNcList(this.ncListGridData);
                }
                $log.info('RESULTS: ', data);
            });
    }

    refreshData() {
        if ( this.domain.lastQuery ) {
            this.loadNcListGrid(this.domain.lastQuery);
        }
    }

    getNc(rowData) {
        if(!rowData.isNcViewOnly){
            rowData.isNcViewOnly = ((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V') || (this.userData.loginId != rowData.ncWhoResp))? true : false;
        }
        return this.ncListService.getNcData(rowData);
    }

    createNc() {
        //Clear domain data
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
        this.ncListService.getNcTypeList()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                } else {
                    this.ncTypeListGridData = data.ncTypeList;
                    angular.element('#NcTypeSelect').modal('show');
                }

            });
    };


    ncTypeSelectOkClick() {
        $log.info('Submit NC type');
        let dataGrid = getGridInstance(this.ncTypeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);
        
        if(selectedRows.length > 0){
            if(this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn){
                super.unlockNc(this.domain.getNcData().ncRecord.ncsn);
            }
            if (this.ncPwAdmin.allowViewWdPriorToWcl == 'F') {
                $('#ncDisposition').hide();
            }
            let ncType = selectedRows[0];
            this.domain.clear();
            this.domain.setNcType(ncType);
            angular.element('#NcTypeSelect').modal('hide');
            this.navigateToIdentification();
        }
    }

    navigateToIdentificationTab(rowData) {
        if(this.ncPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(rowData)){
            $('#ncDisposition').hide();
        }
        let params = { ncDTO: rowData, fromState: this.fromState };
        $log.info('navigateToCaIdentification', params);
        super.setHeaderInfo(rowData.ncRecord, this.parentScope);
        this.navigateToIdentification(params);
    }

    isLowerThanWCL(rowData){
        if(rowData.ncStatus != 'WCL' && rowData.ncStatus != 'CLS'){
            return true
        }
        return false
    }

}

export default NcListController;
