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
        this.domain.currentWoRecordIndex = index;
        this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentWoRecordIndex], this.Scope, this.domain.currentWoRecordIndex );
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
}

export default MDWorkOrderController;
