// LINT_TAG 1A459DABD1A3ECA1CC66B199D00D3C138F5A068D132C28EC251A03CE8F54C6BF
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

//insert code here
class ProcessToCommonRelation extends ComponentController {
    constructor ( name, dataService, amprocesstocommonrelationdomain, amProcessToCommonRelationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, $timeout );
        this.domain = amprocesstocommonrelationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.processToCommmonRelationService = amProcessToCommonRelationService;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
    }

    setRecord ( record, scope ) {
        this.domain.setCurrentProcessCodeData(record);
        this.relationScope.$broadcast( 'PROCESS_CHANGED' );
    }

    // Navigation
    prevRecord () {
        if ( this.domain.processList && this.domain.processList.length && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.processList[this.domain.currentRecordIndex], this.Scope );
        }
    }

    nextRecord () {
        if ( this.domain.processList && this.domain.processList.length && this.domain.currentRecordIndex < this.domain.processList.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.processList[this.domain.currentRecordIndex], this.Scope );
        }
    }

    firstRecord () {
        if ( this.domain.processList && this.domain.processList.length ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.processList[this.domain.currentRecordIndex], this.Scope );
        }
    }

    lastRecord () {
        if ( this.domain.processList && this.domain.processList.length ) {
            this.domain.currentRecordIndex = this.domain.processList.length - 1;
            this.setRecord( this.domain.processList[this.domain.currentRecordIndex], this.Scope );
        }
    }
}

export default ProcessToCommonRelation;
