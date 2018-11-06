// LINT_TAG 50C5F98B35329E88613B63744E049610AFC7F9B9EF0ACA2B930D2E7D8A4BD83D
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';

//insert code here
class AuditTypeToCommonRelation extends ComponentController {
    constructor ( name, dataService, amaudittypetocommonrelationdomain, amAuditTypeToCommonRelationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, $timeout );
        this.domain = amaudittypetocommonrelationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.auditTypeToCommmonRelationService = amAuditTypeToCommonRelationService;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
    }

    setRecord ( record, scope ) {
        this.domain.currentSelectedAuditTypeRecord = record;
        this.relationScope.$broadcast( 'AUDIT_TYPE_RECORD_CHANGED' );
    }

    // Navigation
    prevRecord () {
        if ( this.domain.currentAuditTypeToCommonGridResults && this.domain.currentAuditTypeToCommonGridResults.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.currentAuditTypeToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    nextRecord () {
        if ( this.domain.currentAuditTypeToCommonGridResults && this.domain.currentAuditTypeToCommonGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentAuditTypeToCommonGridResults.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.currentAuditTypeToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    firstRecord () {
        if ( this.domain.currentAuditTypeToCommonGridResults && this.domain.currentAuditTypeToCommonGridResults.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.currentAuditTypeToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    lastRecord () {
        if ( this.domain.currentAuditTypeToCommonGridResults && this.domain.currentAuditTypeToCommonGridResults.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.currentAuditTypeToCommonGridResults.length - 1;
            this.setRecord( this.domain.currentAuditTypeToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }
}

export default AuditTypeToCommonRelation;
