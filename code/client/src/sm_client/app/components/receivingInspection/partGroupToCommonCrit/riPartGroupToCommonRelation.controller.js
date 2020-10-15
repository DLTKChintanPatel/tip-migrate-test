// LINT_TAG FC7732A9741A4E00E6D67268808A9C8205B848FC69B394F81E2385616EB6D76B
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

//insert code here
class PartGroupToCommonRelation extends ComponentController {
    constructor ( name, dataService, ripartgrouptocommonrelationdomain, riPartGroupToCommonRelationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, $timeout );
        this.domain = ripartgrouptocommonrelationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.partGroupToCommmonRelationService = riPartGroupToCommonRelationService;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        super.activate();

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

    allowPrev() {
        return this.domain.partGroupList && this.domain.partGroupList.length && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.partGroupList && this.domain.partGroupList.length && this.domain.currentRecordIndex < (this.domain.partGroupList.length - 1);
    }
}

export default PartGroupToCommonRelation;
