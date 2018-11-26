// LINT_TAG FE2C762F697A206A2D2DA5114676866F821D6983E4E1633D4207663F25CC4FA3
'use strict';
import $log from 'hlog';
import AssetCriticalitycodeController from '../assetCriticalitycode.controller'

class AssetCriticalitycodeQueryController extends AssetCriticalitycodeController {
    constructor(assetCriticalitycodeQueryService, dataService, $state, assetcriticalitycodedomain, $stateParams, $q, $scope, $location, $timeout, assetcriticalitycodeservice) {
        super(assetCriticalitycodeQueryService, dataService, $state, assetcriticalitycodedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetcriticalitycodeQueryService = assetCriticalitycodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetCriticalitycodeService = assetcriticalitycodeservice;
        this.domain = assetcriticalitycodedomain;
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
            assetCode: this.domain.queryData.assetCode,
            assetDesc: this.domain.queryData.assetDesc,
            RStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            appliesToAm: this.convertCheckbox(this.domain.queryData.appliesToAm),
            appliesToIp: this.convertCheckbox(this.domain.queryData.appliesToIp),
            appliesToRi: this.convertCheckbox(this.domain.queryData.appliesToRi),
            appliesToNc: this.convertCheckbox(this.domain.queryData.appliesToNc),
            appliesToCa: this.convertCheckbox(this.domain.queryData.appliesToCa),
            appliesToDm: this.convertCheckbox(this.domain.queryData.appliesToDm)
        };
        this.listAssetCategory( params )
            .then( data => {
                $log.info( 'listAssetCategory: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetCategoryQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gAssetCriticalitycodeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listAssetCriticalitycode( params ) {
        return this.dataService.listAssetCriticalitycode(params).then(result => result.data);
    }
}

export default AssetCriticalitycodeController;
