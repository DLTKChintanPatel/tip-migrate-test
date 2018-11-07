// LINT_TAG C9682FED158E1E3D5DDB677B9AAB2B065CBBC70CD2FADF10024D915CBC2E8E34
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
