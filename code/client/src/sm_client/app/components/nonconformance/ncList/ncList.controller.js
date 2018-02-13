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
        this.firstLoad = true;
        this.abc = true;

        this.mapSource = new DevExpress.data.DataSource({
            store: this.ncListGridData,
            paginate: false
        });

        this.qyeryButton = false;
        let self = this;
        if (this.vari) {
            this.ncListGridConfig = this.listGetGridConfig(this);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.ncListGridConfig = self.listGetGridConfig(self);                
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

        this.ncListgridCanEdit = this.gridCanEdit;
        this.userData = dataService.getUser().getUserData();
        this.domain.setIsStateFromNcUIConfig(false);

        //this.loadNcListGrid();

        $('#ncDisposition').show();

        $scope.$on('SEND_QB_PREP', function(event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('NC_RECORD_CHANGED', function(event,arg){
            self.changeSelectedRow();
         });
    }

    listGetGridConfig(self) {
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
            var dataGrid = getGridInstance(self.ncListGridContainer);

            let filter =  dataGrid.getCombinedFilter();
            $log.info('filter', filter);
            let sortOptions =  dataGrid.getDataSource().sort();

            var lastSelectedRow = self.domain.getSelectedListRow();
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && lastSelectedRow == null ) {
                e.component.selectRowsByIndexes(0);
                self.ncRowData = e.component.getSelectedRowsData(0)[0];
                self.domain.setSelectedListRow(self.ncRowData);
                if (self.ncRowData) {
                    // TODO: lgh - 1/31/2018: Forcing isNcViewOnly to true since we are only fetching the NC data for the header here and this prevents locking. 
                    // A better way to handle this might be to return the fields needed for the header to display as part of the list data. 
                    // That way we don't have to call back to the server in getNc() at all.
                    // Otherwise a specific locking variable would be clearer.
                    self.ncRowData.isNcViewOnly = true;
                    
                    self.getNc(self.ncRowData).then(data => {
                        self.domain.setNcData(data);
                        super.setHeaderInfo(data.ncRecord, self.parentScope);
                        // TODO: lgh - 1/31/2018: Set isNcViewOnly back to false after getting the NC data. 
                        // The call to getNc() in the onRowClick will set it correctly so locking will happen as needed.
                        self.ncRowData.isNcViewOnly = false;
                    });
                }
            } else if ( lastSelectedRow ){
                let idx = e.component.getRowIndexByKey(lastSelectedRow);
                e.component.selectRowsByIndexes(idx);
                let vo = lastSelectedRow.isNcViewOnly;
                lastSelectedRow.isNcViewOnly = true;
                self.getNc(lastSelectedRow).then(data => {
                    self.domain.setNcData(data);
                    super.setHeaderInfo(data.ncRecord, self.parentScope);
                    // TODO: lgh - 1/31/2018: Set isNcViewOnly back to false after getting the NC data. 
                    // The call to getNc() in the onRowClick will set it correctly so locking will happen as needed.
                    lastSelectedRow.isNcViewOnly = vo;
                });
            } 

            self.mapSource.filter(filter ? filter: null);
            self.mapSource.sort(sortOptions ? sortOptions:null);

            self.domain.setCurrentGridResults(self.mapSource.store()._array);

            let self_ = this;
            if (filter || sortOptions){
                self_.mapSource.load()
                .done(function (items) {
                    $log.info('My filtered datasource', items);
                    self_.domain.setCurrentGridResults(items);
                    if(!self_.firstLoad){
                        self_.domain.currentRecordIndex = 0;
                        self_.setRecord((self.domain.getCurrentGridResults()[self_.domain.currentRecordIndex]), self.parentScope);
                        self_.changeSelectedRow();
                    }
                    else{
                        self_.firstLoad = false;
                    }
                });
            } 
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.currentDeselectedRowKeys.length > 0) {
                super.unlockNc(e.currentDeselectedRowKeys[0].ncsn);
            }
            self.domain.clear();
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            let defer = self.getNc(e.data);
            defer.then(data => {
                $log.info('Received Selected Row Data: ', data);
                // if (data.message) {
                //     this.$state.go('error', { data: data.message });
                // } else {
                if (data) {
                    self.domain.setNcType({});
                    self.domain.setNcData(data);
                    super.setHeaderInfo(data.ncRecord, self.parentScope);
                    self.navigateToIdentificationTab(data);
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
        gridConfig['stateStoring'] = initGridStateStoring(self, self.ncListGridContainer, self.ncListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.ncListGridContainer, self.ncListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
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
        var self = this;
        this.ncListGridData = this.dataService.queryNcList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    self.$state.go('error', { data: data.data.message });
                } else {
                    self.ncListGridData = data.data.ncList;
                    self.mapSource = new DevExpress.data.DataSource({
                        store: self.ncListGridData,
                        paginate: false
                    }); 
                    self.ncPwAdmin = data.data.ncPwadmin;
                    self.domain.setNcList(self.ncListGridData);
                    self.domain.currentRecordIndex = 0;
                    self.firstLoad = true;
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
        if ( rowData ) {
            if(!rowData.isNcViewOnly){
                rowData.isNcViewOnly = ((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V') || (this.userData.loginId != rowData.ncWhoResp))? true : false;
            }
            return this.ncListService.getNcData(rowData);
        }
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

    canCreate() { 
        let result = (self.ncPwAdmin.allowDocumentCreation == "T" ? true : false);
        result = true;
        return result;
    }
    
    changeSelectedRow(){
        let dataGrid = getGridInstance(this.ncListGridContainer);
        dataGrid.selectRowsByIndexes(dataGrid.getRowIndexByKey(this.domain.selectedListRow));
        //dataGrid.selectRows(this.domain.selectedListRow, false);
    }

}

export default NcListController;
