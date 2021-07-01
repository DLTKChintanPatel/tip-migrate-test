// LINT_TAG F0D1B498933D0743FF6442F429127B770A852A62491D347436EB323D77B4AA61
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
        if ($stateParams && $stateParams.module != this.domain.fromModule) {
            this.domain.fromModule = $stateParams.module;
        }

        if (this.domain.fromModule == "AM") {
            this.validateUnAuthorizedAccess("AMfrmAmProcToCrit389");
        } else if (this.domain.fromModule == "IP") {
            this.validateUnAuthorizedAccess("IPfrmIpProcessToCrit121");
        } else  {
            this.validateUnAuthorizedAccess("SFEfrmIpProcessToCrit827");
        }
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
