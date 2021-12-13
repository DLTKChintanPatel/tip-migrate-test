// LINT_TAG 1CF9CF7BDEF095DDEF6CAB4DB87705C714D1ED9E8D38FA7578A21A7119BFE2
'use strict';
import $log from 'hlog';
import OperationToCommonRelationController from '../operationToCommonRelation.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';

class OperationToCommonQueryController extends OperationToCommonRelationController {
    constructor ( operationToCommonQueryService, dataService, $state, operationtocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'operationToCommonQuery', dataService, operationtocommonrelationdomain, operationToCommonQueryService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.operationToCommonQueryService = operationToCommonQueryService;
        this.domain = operationtocommonrelationdomain;
        this.warningMessage = "";
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.operationCode = "";
        this.operationDesc = "";
        //this.initializeVariables();
        let self1 = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            this.self1.vari = this.self1.dataService.returnLanguage();
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "opCodeToCommonCriteria tip:logout" );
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
            "operationCode":          this.domain.queryObject.operationCode ? this.domain.queryObject.operationCode.toUpperCase() : "",
            "operationDesc":          this.domain.queryObject.operationDesc,
            "businessUnit":           this.userData.businessUnit,
            "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "queryLbu":               this.domain.usingChildren
        };
        this.operationToCommonQueryService.getOperationCodeQueryResult( params ).then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( "#operationToCommonQueryWarningModal" ).modal( "show" );
            } else {
                if ( data.operationCodeList ) {
                    this.domain.operationToCommonGridData = data.operationCodeList;
                } else {
                    this.domain.operationToCommonGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedOperationRecord = {};
                this.domain.currentRecordIndex = this.domain.operationToCommonGridData.length > 0 ? 0 : null;
                this.$state.go( "app.operationtocommonrelation.operationtocommonlist" );
            }
        } );
    }
    clear () {
        this.domain.queryObject = {};
        this.domain.usingChildren = false;
    }

    openOperationFind () {
        angular.element( '#OperationFind' ).modal( 'show' );
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_IP" );
        openOperationFindForm( this, findFormParams );
    }

    selectOperationFind ( rowData ) {
        angular.element( '#OperationFind' ).modal( 'hide' );
        this.domain.queryObject.operationCode = rowData[0].operationCode;
    }
}

export default OperationToCommonQueryController;
