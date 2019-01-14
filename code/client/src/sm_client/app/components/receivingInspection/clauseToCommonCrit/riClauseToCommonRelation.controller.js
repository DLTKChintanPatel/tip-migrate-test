// LINT_TAG CA4FE0205CC228C8B90BE2F3DD1A3C8BD7CF6C886E6A2B7E036098126E768D84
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
}

export default ClauseToCommonRelation;
