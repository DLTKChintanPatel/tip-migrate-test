'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class OperationCodeListController extends OperationCodeController {
    constructor(operationCodeListService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('operationCodeList', dataService, operationcodedomain,operationCodeListService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.operationCodeListService = operationCodeListService;
        this.domain = operationcodedomain;
        this.qyeryButton = false;
        this.operationCodeListGridContainer = this.enums.OPERATION_CODE_LIST_GRID_CONTAINER;
        this.operationCodeListGenericName = this.enums.OPERARTION_CODE_LIST_GENERIC_NAME;
        this.operationCodeListGridCanEdit = false
        this.operationCodeListGridData =[]
        this.warningMessage = "";
        this.loadData();

    }

    loadData(){
        if(this.domain.operationCodeGridData){
            this.operationCodeListGridData = this.domain.operationCodeGridData
        }
        else{
            this.operationCodeListGridData = []
        }
        this.operationCodeListGridConfig = this.listGetGridConfig(this)
        
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.operationCodeListService.getListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['export'] = {
            enabled: true
        }
        gridConfig['paging'] = {
            pageSize: 0
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results',
        }
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            // var dataGrid = getGridInstance(self.ncListGridContainer);

            // if(this.domain.getNcList().length > 0){

            // let filter =  dataGrid.getCombinedFilter();
            // $log.info('filter', filter);
            // let sortOptions =  dataGrid.getDataSource().sort();

            // var lastSelectedRow = self.domain.getSelectedListRow();
            // var keys = dataGrid.getSelectedRowKeys();
            // if ( keys.length == 0 && lastSelectedRow == null ) {
            //     e.component.selectRowsByIndexes(0);
            //     self.ncRowData = e.component.getSelectedRowsData(0)[0];
            //     self.domain.setSelectedListRow(self.ncRowData);
            //     if (self.ncRowData) {
            //         super.setHeaderInfo(self.ncRowData, self.parentScope);
            //     }
            // } else if ( lastSelectedRow ){
            //     this.changeSelectedRow();
            //     super.setHeaderInfo(lastSelectedRow, self.parentScope);
            // }

            // self.mapSource.filter(filter ? filter: null);
            // self.mapSource.sort(sortOptions ? sortOptions:null);

            // self.domain.setCurrentGridResults(self.mapSource.store()._array);

            // let self_ = this;
            // if (filter || sortOptions){
            //     self_.mapSource.load()
            //     .done(function (items) {
            //         $log.info('My filtered datasource', items);
            //         self_.domain.setCurrentGridResults(items);
            //         if(!self_.firstLoad){
            //             self_.domain.currentRecordIndex = 0;
            //             self_.setRecord((self.domain.getCurrentGridResults()[self_.domain.currentRecordIndex]), self.parentScope);
            //             self_.changeSelectedRow();
            //         }
            //         else{
            //             self_.firstLoad = false;
            //         }
            //         });
            // }
            //     }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);

        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.domain.currentSelectedOperationRecord = e.data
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



            //     }

        }
        gridConfig['stateStoring'] = initGridStateStoring(self, self.operationCodeListGridContainer, self.operationCodeListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.operationCodeListGridContainer, self.operationCodeListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        }
        return gridConfig;
    }

}

export default OperationCodeListController;
