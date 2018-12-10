// LINT_TAG 493C77F4FA386CD1B4D2038ADCD38B2B5C2DD97208D7B06F651A1037A16249C4
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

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

        $scope.$on( 'tip:logout', () => {
            $log.info( "traceableBOMQuery tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }

    setRecord ( record, scope ) {
        this.domain.setCurrentAuditTypeCodeData(record);
        this.relationScope.$broadcast( 'AUDIT_TYPE_RECORD_CHANGED' );
    }

    // Navigation
    prevRecord () {
        if ( this.domain.auditTypeList && this.domain.auditTypeList.length && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.auditTypeList[this.domain.currentRecordIndex], this.Scope );
        }
    }

    nextRecord () {
        if ( this.domain.auditTypeList && this.domain.auditTypeList.length && this.domain.currentRecordIndex < this.domain.auditTypeList.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.auditTypeList[this.domain.currentRecordIndex], this.Scope );
        }
    }

    firstRecord () {
        if ( this.domain.auditTypeList && this.domain.auditTypeList.length ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.auditTypeList[this.domain.currentRecordIndex], this.Scope );
        }
    }

    lastRecord () {
        if ( this.domain.auditTypeList && this.domain.auditTypeList.length ) {
            this.domain.currentRecordIndex = this.domain.auditTypeList.length - 1;
            this.setRecord( this.domain.auditTypeList[this.domain.currentRecordIndex], this.Scope );
        }
    }
}

export default AuditTypeToCommonRelation;
