// LINT_TAG E8EE0402ED04F5869BB3E21C44662D7C36DE4412E315EF0855108E1CCA7F6B7F
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

//insert code here
class PartGroupToCommonRelation extends ComponentController {
    constructor ( name, dataService, ampartgrouptocommonrelationdomain, amPartGroupToCommonRelationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, $timeout );
        this.domain = ampartgrouptocommonrelationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.partGroupToCommmonRelationService = amPartGroupToCommonRelationService;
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
        this.domain.setCurrentPartGroupData(record);
        this.relationScope.$broadcast( 'PART_GROUP_RECORD_CHANGED' );
    }

    // Navigation
    prevRecord () {
        if ( this.domain.partGroupList && this.domain.partGroupList.length && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.partGroupList[this.domain.currentRecordIndex], this.Scope );
        }
    }

    nextRecord () {
        if ( this.domain.partGroupList && this.domain.partGroupList.length && this.domain.currentRecordIndex < this.domain.partGroupList.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.partGroupList[this.domain.currentRecordIndex], this.Scope );
        }
    }

    firstRecord () {
        if ( this.domain.partGroupList && this.domain.partGroupList.length ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.partGroupList[this.domain.currentRecordIndex], this.Scope );
        }
    }

    lastRecord () {
        if ( this.domain.partGroupList && this.domain.partGroupList.length ) {
            this.domain.currentRecordIndex = this.domain.partGroupList.length - 1;
            this.setRecord( this.domain.partGroupList[this.domain.currentRecordIndex], this.Scope );
        }
    }
}

export default PartGroupToCommonRelation;
