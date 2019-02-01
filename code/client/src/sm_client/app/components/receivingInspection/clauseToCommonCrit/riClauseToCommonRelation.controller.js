// LINT_TAG FA3EE7B81F6DE0A9B09B45E42EDD84B57E3365CB53D0528AFA6A8ACC8F132C8D
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';

//insert code here
class ClauseToCommonRelation extends ComponentController {
    constructor ( name, dataService, riclausetocommonrelationdomain, riClauseToCommonRelationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, $timeout );
        this.domain = riclausetocommonrelationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.riClauseToCommonRelationService = riClauseToCommonRelationService;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "riClauseToCommon tip:logout" );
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
        this.domain.setCurrentClauseCodeData(record);
        this.relationScope.$broadcast( 'CLAUSE_CHANGED' );
    }

    // Navigation
    prevRecord () {
        if ( this.domain.clauseListForUI && this.domain.clauseListForUI.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.clauseListForUI[this.domain.currentRecordIndex], this.Scope );
        }
    }

    nextRecord () {
        if ( this.domain.clauseListForUI && this.domain.clauseListForUI.length > 1 && this.domain.currentRecordIndex < this.domain.clauseListForUI.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.clauseListForUI[this.domain.currentRecordIndex], this.Scope );
        }
    }

    firstRecord () {
        if ( this.domain.clauseListForUI && this.domain.clauseListForUI.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.clauseListForUI[this.domain.currentRecordIndex], this.Scope );
        }
    }

    lastRecord () {
        if ( this.domain.clauseListForUI && this.domain.clauseListForUI.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.clauseListForUI.length - 1;
            this.setRecord( this.domain.clauseListForUI[this.domain.currentRecordIndex], this.Scope );
        }
    }

    allowPrev() {
        return this.domain.clauseListForUI && this.domain.clauseListForUI.length && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.clauseListForUI && this.domain.clauseListForUI.length && this.domain.currentRecordIndex < (this.domain.clauseListForUI.length - 1);
    }
}

export default ClauseToCommonRelation;
