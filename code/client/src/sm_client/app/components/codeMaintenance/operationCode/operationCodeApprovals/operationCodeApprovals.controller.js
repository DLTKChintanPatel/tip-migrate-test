// LINT_TAG 4F8782039D0961975278BB60B7A4CB78EFD2147104A6F2CA59FBB0380AF6A4C9
'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class OperationCodeApprovalsController extends OperationCodeController {
    constructor(operationCodeApprovalsService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('operationCodeApprovals', dataService, operationcodedomain, operationCodeApprovalsService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.moduleType = "OC";
        this.parentScope = $scope.$parent.$parent.vm;
        this.operationCodeApprovalsService = operationCodeApprovalsService;
        this.domain = operationcodedomain;
        this.qyeryButton = false;
        this.operationCodeListGridContainer = this.enums.OPERATION_CODE_LIST_GRID_CONTAINER;
        this.operationCodeListGenericName = this.enums.OPERATION_CODE_LIST_GENERIC_NAME;
        this.operationCodeListGridCanEdit = false;
        this.operationCodeListGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.vari = this.dataService.returnLanguage();
        // this.loadData();
        let self1 = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });
        $scope.$on('OPERATION_RECORD_CHANGED', function(event, arg) {
            // self1.changeSelectedRow();
        });

        // this.mapSource = new DevExpress.data.DataSource({
        //     store: this.domain.operationCodeGridData,
        //     paginate: false
        // });
    }

    // loadData(){
    //     if(this.domain.operationCodeGridData){
    //         this.operationCodeListGridData = this.domain.operationCodeGridData
    //     }
    //     else{
    //         this.operationCodeListGridData = []
    //     }
    //     this.operationCodeListGridConfig = this.listGetGridConfig(this)

    // }

    // listGetGridConfig(self) {
    //     let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
    //     gridConfig['columns'] = this.operationCodeListService.getListGridColumns(this.vari[0]);
    //     gridConfig['columnAutoWidth'] = true;
    //     gridConfig['wordWrapEnabled'] = true;
    //     gridConfig['export'] = {
    //         enabled: true
    //     }
    //     gridConfig['scrolling'] = {
    //         mode: 'virtual'
    //     }
    //     gridConfig['height'] = 500
    //     gridConfig['bindingOptions'] = {
    //         dataSource: 'vm.results',
    //     }
    //     let superOnContentReady = gridConfig['onContentReady'];
    //     gridConfig['onContentReady'] = (e) => {
    //         $log.info('onContentReady');
    //         superOnContentReady(e);
    //         let dataGrid = getGridInstance(self.operationCodeListGridContainer);

    //         if(this.domain.operationCodeGridData.length > 0){
    //             let filter =  dataGrid.getCombinedFilter();
    //             $log.info('filter', filter);
    //             let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

    //             let lastSelectedRow = self.domain.currentSelectedOperationRecord;
    //             let keys = dataGrid.getSelectedRowKeys();
    //             if ( keys.length == 0 && (lastSelectedRow == null ||  angular.equals(lastSelectedRow,{})) ) {
    //                 e.component.selectRowsByIndexes(0);
    //                 self.operationCodeRowData = e.component.getSelectedRowsData(0)[0];
    //                 if(self.operationCodeRowData){
    //                     this.domain.currentSelectedOperationRecord = self.operationCodeRowData
    //                 }
    //             } else if ( lastSelectedRow ){
    //                 this.changeSelectedRow();
    //             }

    //             self.mapSource.filter(filter ? filter: null);
    //             self.mapSource.sort(sortOptions ? sortOptions:null);

    //             self.domain.currentOperationCodeGridResults = self.mapSource.store()._array;

    //             let self_ = this;
    //             if (filter || sortOptions){
    //                 self_.mapSource.load()
    //                 .done(function (items) {
    //                     $log.info('My filtered datasource', items);
    //                     self_.domain.currentOperationCodeGridResults = items;
    //                     if(!self_.domain.firstLoad){
    //                         self_.domain.currentRecordIndex = 0;
    //                         self_.setRecord(( self.domain.currentOperationCodeGridResults[self_.domain.currentRecordIndex]), self.parentScope);
    //                         self_.changeSelectedRow();
    //                     }
    //                     else{
    //                         self_.domain.firstLoad = false;
    //                     }
    //                 });
    //             }
    //         }
    //     }
    //     gridConfig['onSelectionChanged'] = (e) => {
    //         $log.info('onSelectionChanged', e);
    //         if(this.domain.currentSelectedOperationRecord.planNumber != null){
    //             this.domain.createNewDisable = true;
    //             this.domain.deleteDisable = true;
    //         } else {
    //             this.domain.createNewDisable = false;
    //             this.domain.deleteDisable = false;
    //         }

    //     }
    //     gridConfig['onRowClick'] = (e) => {
    //         $log.info('onRowClick', e);
    //         if (gridDoubleClick(e)) {
    //             if(this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode"))
    //             {
    //                 this.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails");
    //             }
    //             else
    //             {
    //                 this.$state.go( "app.operationcode.operationcodedetails" );
    //             }
    //         } else {
    //             this.domain.currentSelectedOperationRecord = e.data
    //             this.domain.currentRecordIndex = this.domain.currentOperationCodeGridResults.indexOf(e.data);
    //         }
    //     }
    //     gridConfig['stateStoring'] = initGridStateStoring(self, self.operationCodeListGridContainer, self.operationCodeListGenericName);
    //     gridConfig['onToolbarPreparing'] = (e) => {
    //         getToolBarConfig(e, self, self.operationCodeListGridContainer, self.operationCodeListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
    //     }
    //     return gridConfig;
    // }

    // changeSelectedRow(){
    //     let dataGrid = getGridInstance(this.operationCodeListGridContainer);
    //     dataGrid.selectRows(this.domain.currentSelectedOperationRecord, false);
    // }
}

export default OperationCodeApprovalsController;
