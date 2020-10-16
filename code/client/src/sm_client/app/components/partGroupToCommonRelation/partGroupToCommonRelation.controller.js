// LINT_TAG BBA3B2580C07024502FDA1A8FD6C283F1264CDC82319FAB203F8026B374175B1
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';

//insert code here
class PartGroupToCommonRelation extends ComponentController {
    constructor ( name, dataService, partgrouptocommonrelationdomain, partGroupToCommonRelationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = partgrouptocommonrelationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.partGroupToCommmonRelationService = partGroupToCommonRelationService;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        super.activate();
    }

    setRecord ( record, scope ) {
        this.domain.currentSelectedPartGroupRecord = record;
        this.relationScope.$broadcast( 'PART_GROUP_RECORD_CHANGED' );
    }

    // Navigation
    prevRecord () {
        if ( this.domain.currentPartGroupToCommonGridResults && this.domain.currentPartGroupToCommonGridResults.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.currentPartGroupToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    nextRecord () {
        if ( this.domain.currentPartGroupToCommonGridResults && this.domain.currentPartGroupToCommonGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentPartGroupToCommonGridResults.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.currentPartGroupToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    firstRecord () {
        if ( this.domain.currentPartGroupToCommonGridResults && this.domain.currentPartGroupToCommonGridResults.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.currentPartGroupToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    lastRecord () {
        if ( this.domain.currentPartGroupToCommonGridResults && this.domain.currentPartGroupToCommonGridResults.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.currentPartGroupToCommonGridResults.length - 1;
            this.setRecord( this.domain.currentPartGroupToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }
}

export default PartGroupToCommonRelation;
