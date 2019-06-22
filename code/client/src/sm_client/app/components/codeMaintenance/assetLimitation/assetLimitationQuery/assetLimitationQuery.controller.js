// LINT_TAG F298F94CFD3932966549D06C17C7B7E0FD0E8D668BDAD1EFF9A5F48F0599D7A1
'use strict';
import $log from 'hlog';
import AssetLimitationController from '../assetLimitation.controller'

class AssetLimitationQueryController extends AssetLimitationController {
    constructor(assetLimitationQueryService, dataService, $state, assetlimitationdomain, $stateParams, $q, $scope, $location, $timeout, assetlimitationservice) {
        super(assetLimitationQueryService, dataService, $state, assetlimitationdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetLimitationQueryService = assetLimitationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetLimitationService = assetlimitationservice;
        this.domain = assetlimitationdomain;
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
            toolLimitationCode: this.domain.queryData.toolLimitationCode,
            toolLimitationDesc: this.domain.queryData.toolLimitationDesc,
            status: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
           
        };
        this.listAssetLimitation( params )
            .then( data => {
                $log.info( 'listAssetLimitation: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetLimitationQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtToolLimitationsList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listAssetLimitation( params ) {
        return this.dataService.listAssetLimitation(params).then(result => result.data);
    }
}

export default AssetLimitationQueryController;
