// LINT_TAG 8DAEE4AF51BC0B1E764C14CAC84C7B01A995C2360204ECF1D571B6F0BB739FF5
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';

//insert code here
class ProcessToCommonRelation extends ComponentController {
    constructor ( name, dataService, processtocommonrelationdomain, processToCommonRelationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = processtocommonrelationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.processToCommmonRelationService = processToCommonRelationService;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        super.activate();
        this.validateUnAuthorizedAccess("IPfrmIpProcessToCrit121");
    }

    setRecord ( record, scope ) {
        this.domain.currentSelectedProcessRecord = record;
        this.relationScope.$broadcast( 'PROCESS_RECORD_CHANGED' );
    }

    // Navigation
    isPrevEnabled () {
        return this.domain.currentProcessToCommonGridResults && this.domain.currentProcessToCommonGridResults.length > 1 && this.domain.currentRecordIndex > 0;
    }

    isNextEnabled () {
        return this.domain.currentProcessToCommonGridResults && this.domain.currentProcessToCommonGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentProcessToCommonGridResults.length - 1;
    }

    prevRecord () {
        if ( this.domain.currentProcessToCommonGridResults && this.domain.currentProcessToCommonGridResults.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.currentProcessToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    nextRecord () {
        if ( this.domain.currentProcessToCommonGridResults && this.domain.currentProcessToCommonGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentProcessToCommonGridResults.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.currentProcessToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    firstRecord () {
        if ( this.domain.currentProcessToCommonGridResults && this.domain.currentProcessToCommonGridResults.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.currentProcessToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    lastRecord () {
        if ( this.domain.currentProcessToCommonGridResults && this.domain.currentProcessToCommonGridResults.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.currentProcessToCommonGridResults.length - 1;
            this.setRecord( this.domain.currentProcessToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }
}

export default ProcessToCommonRelation;
