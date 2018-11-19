// LINT_TAG 3EE181BFBE278986621BB9999F4921593AEF2A34FF9028E90CFC338B6AA26EA3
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
        this.listAssetLimitation( params )
            .then( data => {
                $log.info( 'listAssetLimitation: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetLimitationQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gAssetLimitationList;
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
