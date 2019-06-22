// LINT_TAG C717D01AFDCCAF3F7160BFF5BE978BE15A7BCF0ACC317438C0F6B0395A95824A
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

    allowPrev() {
        return this.domain.processList && this.domain.processList.length && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.processList && this.domain.processList.length && this.domain.currentRecordIndex < (this.domain.processList.length - 1);
    }
}

export default ProcessToCommonRelation;
