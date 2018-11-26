// LINT_TAG D3C20CA1F7E7ED7C23377610C429B8F0E0CD4BE6F1B3D034E5DB8C202CE95EF8
'use strict';
import $log from 'hlog';
import AssetStatusController from '../assetStatus.controller'
/*import { timingSafeEqual } from 'crypto';*/

class AssetStatusQueryController extends AssetStatusController {
    constructor(assetStatusQueryService, dataService, $state, assetstatusdomain, $stateParams, $q, $scope, $location, $timeout, assetstatusservice) {
        super(assetStatusQueryService, dataService, $state, assetstatusdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetStatusQueryService = assetStatusQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetStatusService = assetstatusservice;
        this.domain = assetstatusdomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    } 
    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            gtStatusCode: this.domain.queryData.gtStatusCode,
            statusDesc: this.domain.queryData.assetDesc,
            preventModUsage : this.convertCheckbox(this.domain.queryData.preventModUsage),
            businessUnit: this.userData.businessUnit,
            preventTransChkOut : this.convertCheckbox(this.domain.queryData.preventTransChkOut),
            recalcCalDueChkOutEmp : this.convertCheckbox(this.domain.queryData.recalcCalDueChkOutEmp),
            recalcCalDueChkOutSup : this.convertCheckbox(this.domain.queryData.recalcCalDueChkOutSup),
            recalcCalDueTransOut : this.convertCheckbox(this.domain.queryData.recalcCalDueTransOut),
            RStatus: this.domain.active == true ? "A" : "I",
            preventToolsFromReport : this.convertCheckbox(this.domain.queryData.preventToolsFromReport),
            isNew : this.domain.isNew

        };
        this.listAssetStatus( params )
            .then( data => {
                $log.info( 'listAssetStatus: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetStatusQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtAssetStatusQueryScreen;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listAssetStatus( params ) {
        return this.dataService.listAssetStatus(params).then(result => result.data);
    }
}

export default AssetStatusQueryController;
