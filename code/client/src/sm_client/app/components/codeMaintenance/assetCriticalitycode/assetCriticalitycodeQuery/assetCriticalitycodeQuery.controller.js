// LINT_TAG 22D2DA221F75585E6652ADB7BE0089F78B0EAFA80448394F1969A0944B01B3BB
'use strict';
import $log from 'hlog';
import AssetCriticalitycodeController from '../assetCriticalitycode.controller';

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
    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }
    test() {
        console.log('ButtonClcicked');
    }
    queryData() {
        $log.info( 'queryData' );
        let params = {
            "toolCriticalityCode": this.domain.queryData.toolCriticalityCode,
            "toolCriticalityDesc": this.domain.queryData.toolCriticalityDesc,
            "status":              this.domain.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "isDefault":           this.convertCheckbox(this.domain.queryData.isDefault),
            "isNew":               this.domain.isNew,
            "priority":            this.domain.queryData.priority,
        };
        this.listAssetCriticality( params )
            .then( data => {
                $log.info( 'listAssetCriticality: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetCriticalityQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.toolCriticalities;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listAssetCriticality( params ) {
        return this.dataService.listAssetCriticality(params).then(result => result.data);
    }
}

export default AssetCriticalitycodeQueryController;
