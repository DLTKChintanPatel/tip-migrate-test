// LINT_TAG 96EA02BF8DE7C10D7CB71DA5A9FC1F8D59442761C498CD4B0F3BAAD5F585B017
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';

//insert code here
class OperationToCommonRelationController extends ComponentController {
    constructor ( name, dataService, operationtocommonrelationdomain, operationToCommonRelationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, operationtocommonrelationdomain);
        this.domain = operationtocommonrelationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.operationToCommmonRelationService = operationToCommonRelationService;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        super.activate();
        this.validateUnAuthorizedAccess("IPfrmIpOperationToCrit121");
    }

    setRecord ( record, scope ) {
        this.domain.currentSelectedOperationRecord = record;
        this.relationScope.$broadcast( 'OPERATION_RECORD_CHANGED' );
    }

    // Navigation
    isPrevEnabled () {
        return this.domain.currentOperationToCommonGridResults && this.domain.currentOperationToCommonGridResults.length > 1 && this.domain.currentRecordIndex > 0;
    }

    isNextEnabled () {
        return this.domain.currentOperationToCommonGridResults && this.domain.currentOperationToCommonGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentOperationToCommonGridResults.length - 1;
    }

    prevRecord () {
        if ( this.domain.currentOperationToCommonGridResults && this.domain.currentOperationToCommonGridResults.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.currentOperationToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    nextRecord () {
        if ( this.domain.currentOperationToCommonGridResults && this.domain.currentOperationToCommonGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentOperationToCommonGridResults.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.currentOperationToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    firstRecord () {
        if ( this.domain.currentOperationToCommonGridResults && this.domain.currentOperationToCommonGridResults.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.currentOperationToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    lastRecord () {
        if ( this.domain.currentOperationToCommonGridResults && this.domain.currentOperationToCommonGridResults.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.currentOperationToCommonGridResults.length - 1;
            this.setRecord( this.domain.currentOperationToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    navToRelTab() {
        this.$state.go('app.operationtocommonrelation.operationtocommoncriteria');
    }
}

export default OperationToCommonRelationController;
