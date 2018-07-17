'use strict';
import $log from 'hlog';
import MasterDataController from '../masterData.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';

class MDWorkOrderController extends MasterDataController {
    constructor(mdWorkOrderService, dataService, $state, mdworkorderdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('mdWorkOrder', dataService, mdworkorderdomain, mdWorkOrderService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.mdWorkOrderService = mdWorkOrderService;
        this.userData = this.dataService.getUser().getUserData();
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("mdWorkOrder tip:logout");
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

    }

    prevRecord () {
        this.navigateWORecord ( -1 );
    }

    nextRecord () {
        this.navigateWORecord ( 1 );
    }

    firstRecord () {
        this.navigateWORecord ( 0 );
    }

    lastRecord () {
        this.navigateWORecord( this.domain.currentGridResults.length );
    }

    //navigation
    navigateWORecord ( indexMove ) {
        if ( this.domain.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectWoGridRow( 0 );
            } else if ( indexMove >= this.domain.currentGridResults.length - 1 ) {
                this.selectWoGridRow( this.domain.currentGridResults.length - 1 );
            } else {
                this.selectWoGridRow( this.domain.currentWoRecordIndex + indexMove );
            }
        }
    }

    
    selectWoGridRow ( index ) {
        if ( index > -1 ) {
            this.domain.currentWoRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentWoRecordIndex], this.Scope, this.domain.currentWoRecordIndex );
        }
    }
    isEditingRecord () {
        return ( this.domain.currentGridResults && ( this.domain.getIsWoUpdating() || this.domain.getIsWoCreating() ) );
    }

    allowPrev () {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentWoRecordIndex > 0 );
    }

    allowNext () {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentWoRecordIndex < ( this.domain.currentGridResults.length - 1 ) );
    }

    setCurrentRecord( rowData, thisScope, rowIndex ) {
        var deferred = this.$q.defer();
        $log.info( "setSelectedWorkOrderData" );
        let self = thisScope;
        self.domain.currentWoRecordIndex = rowIndex;
        self.domain.setSelectedListRow = rowData;
        //self.setHeaderInfo( rowData, self );
      
    }


    reactiveWorkOrder(){
        this.domain.currentSelectedOperationRecord.rstatus ="A";
        let params ={
            businessUnit: this.userData.businessUnit,
            isWorkOrderDetailUpdated : true,
            workOrderRecord: this.domain.selectedListRow,
        }
        this.dataService.saveOrUpdateWorkOrderData(params).then(data =>{
            if(data.data.message == "DUPLICATE_OPERATION_CODE"){
                // this.warningMessage = this.vari[0][data.data.message]
                // angular.element("#operationCodeDetailsWarningModal").modal("show")
            }
            else if(data.data.message ){
                // this.warningMessage = data.data.message
                // angular.element("#operationCodeDetailsWarningModal").modal("show")
            }
            else{
                // if(this.domain.operationCodeGridData && this.domain.operationCodeGridData.length > 0){
                //     let rowIndex = this.domain.operationCodeGridData.indexOf(this.domain.currentSelectedOperationRecord);
                //     if(rowIndex > -1){
                //         this.domain.operationCodeGridData.splice(rowIndex, 1)
                //     }
                // }
                // if(this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 0){
                //     let rowIndex = this.domain.currentOperationCodeGridResults.indexOf(this.domain.currentSelectedOperationRecord);
                //     if(rowIndex > -1){
                //         this.domain.currentOperationCodeGridResults.splice(rowIndex, 1)
                //     }
                // }
                // this.domain.currentSelectedOperationRecord = {}
                // this.$state.go("app.operationcode.operationcodelist")
            }
        })
    }
}

export default MDWorkOrderController;
