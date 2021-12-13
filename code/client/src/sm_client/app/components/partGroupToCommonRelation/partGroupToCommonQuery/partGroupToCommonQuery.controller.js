// LINT_TAG 3D997E9C9F392BB64B10972D68C0D60969881F8B8A6450A792D1BC9218312D05
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../partGroupToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';

class PartGroupToCommonQueryController extends PartGroupToCommonRelationController {
    constructor ( partGroupToCommonQueryService, dataService, $state, partgrouptocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'partGroupToCommonQuery', dataService, partgrouptocommonrelationdomain, partGroupToCommonQueryService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.partGroupToCommonQueryService = partGroupToCommonQueryService;
        this.domain = partgrouptocommonrelationdomain;
        this.warningMessage = "";
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        //this.initializeVariables();
        let self1 = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self1.dataService.returnLanguage();
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "pgrpToCommonCriteria tip:logout" );
            self1.removeOrAddListeners( false );
            var doLogout = self1.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self1.logout( true );
            } else {
                self1.springlogout();
            }
        } );
    }

    // intializeVariables(){

    // }
    performQuery () {
        let params = {
            "partGroup":   this.domain.queryObject.partGroup ? this.domain.queryObject.partGroup.toUpperCase() : "",
            "description": this.domain.queryObject.partGroupDesc,
            "queryLbu":    this.domain.usingChildren
            //"businessUnit": this.userData.businessUnit, //not needed as server is doing all the checks
            //"allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint //not needed as server call is apparently doing all the security checks
        };
        this.partGroupToCommonQueryService.findPartGroupList( params ).then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#partGroupToCommonQueryWarningModal" ).modal( "show" );
            } else {
                if ( data.partGroupList ) {
                    this.domain.partGroupToCommonGridData = data.partGroupList;
                } else {
                    this.domain.partGroupToCommonGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedPartGroupRecord = {};
                this.domain.currentRecordIndex = 0;
                this.$state.go( "app.partgrouptocommonrelation.partgrouptocommonlist" );
            }
        } );
    }
    clear () {
        this.domain.queryObject = {};
        this.domain.usingChildren = false;
    }
}

export default PartGroupToCommonQueryController;
