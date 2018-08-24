// LINT_TAG BB9E9CAF1A2A1A810F985D78B260F8C4B07E6A6709678AA9421F2F3258B9ADA9
'use strict';
import $log from 'hlog';
import ProcessToCommonRelationController from '../processToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';

class ProcessToCommonQueryController extends ProcessToCommonRelationController {
    constructor ( processToCommonQueryService, dataService, $state, processtocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'processToCommonQuery', dataService, processtocommonrelationdomain, processToCommonQueryService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.processToCommonQueryService = processToCommonQueryService;
        this.domain = processtocommonrelationdomain;
        this.warningMessage = "";
        if($stateParams && $stateParams.accessType){
            this.domain.accessType = $stateParams.accessType
        }
        this.process = "";
        this.processDesc = "";
        //this.initializeVariables();
        let self1 = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self1.dataService.returnLanguage();
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "comminCrit tip:logout" );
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

    // intializeVariables(){

    // }
    performQuery () {
        let params = {
            "processCode":  this.process ? this.process.toUpperCase() : "",
            "description":  this.processDesc,
            "businessUnit": this.userData.businessUnit, // server validate wants the business unit, but server is doing all the checks and ignores business unit from request.
            //"allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint //not needed as server call is apparently doing all the security checks
        };
        this.processToCommonQueryService.findProcessCodeList( params ).then( data =>{//same call as for process code find form
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#processToCommonQueryWarningModal" ).modal( "show" );
            } else {
                if ( data.processCodeList ) {
                    this.domain.processToCommonGridData = data.processCodeList;
                } else {
                    this.domain.processToCommonGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedProcessRecord = {};
                this.domain.currentRecordIndex = 0;
                this.$state.go( "app.processtocommonrelation.processtocommonlist" );
            }
        } );
    }
    clear () {
        this.process = "";
        this.processDesc = "";
    }
}

export default ProcessToCommonQueryController;
