// LINT_TAG 545ABC767611C7113FB4E2A4B27A99B0B12D3D6C34C65ADE856FBFC8AC902C87
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';

//insert code here
class PartGroupToCommonRelation extends ComponentController {
    constructor ( name, dataService, partgrouptocommonrelationdomain, partGroupToCommonRelationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = partgrouptocommonrelationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.partGroupToCommmonRelationService = partGroupToCommonRelationService;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        super.activate();
        if ($stateParams && $stateParams.module != this.domain.fromModule) {
            this.domain.fromModule = $stateParams.module;
        }
        if (this.domain.fromModule == "AM") {
            this.validateUnAuthorizedAccess("AMfrmAmPgrpToCrit389");
        } else if (this.domain.fromModule == "SFE") {
            this.validateUnAuthorizedAccess("SFEfrmIpPgrpToCrit827");
        } else if (this.domain.fromModule == "RI") {
            this.validateUnAuthorizedAccess("RIfrmRiPgrpToCrit70");
        } else  {
            this.validateUnAuthorizedAccess("IPfrmIpPgrpToCrit121");
        }
    }

    setRecord ( record, scope ) {
        this.domain.currentSelectedPartGroupRecord = record;
        this.relationScope.$broadcast( 'PART_GROUP_RECORD_CHANGED' );
    }

    // Navigation
    isPrevEnabled () {
        return this.domain.currentPartGroupToCommonGridResults && this.domain.currentPartGroupToCommonGridResults.length > 1 && this.domain.currentRecordIndex > 0;
    }

    isNextEnabled () {
        return this.domain.currentPartGroupToCommonGridResults && this.domain.currentPartGroupToCommonGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentPartGroupToCommonGridResults.length - 1;
    }

    prevRecord () {
        if ( this.domain.currentPartGroupToCommonGridResults && this.domain.currentPartGroupToCommonGridResults.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.currentPartGroupToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    nextRecord () {
        if ( this.domain.currentPartGroupToCommonGridResults && this.domain.currentPartGroupToCommonGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentPartGroupToCommonGridResults.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.currentPartGroupToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    firstRecord () {
        if ( this.domain.currentPartGroupToCommonGridResults && this.domain.currentPartGroupToCommonGridResults.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.currentPartGroupToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }

    lastRecord () {
        if ( this.domain.currentPartGroupToCommonGridResults && this.domain.currentPartGroupToCommonGridResults.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.currentPartGroupToCommonGridResults.length - 1;
            this.setRecord( this.domain.currentPartGroupToCommonGridResults[this.domain.currentRecordIndex], this.Scope );
        }
    }
}

export default PartGroupToCommonRelation;
