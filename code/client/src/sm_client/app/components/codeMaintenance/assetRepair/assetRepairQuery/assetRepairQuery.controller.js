// LINT_TAG B0E1E599BCE9F224438D7F3AFD218B40CF92855D15B8675AB2FFD66EA3A9B5F6
'use strict';
import $log from 'hlog';
import AssetRepairController from '../assetRepair.controller'

class AssetRepairQueryController extends AssetRepairController {
    constructor(assetRepairQueryService, dataService, $state, assetrepairdomain, $stateParams, $q, $scope, $location, $timeout, assetrepairservice) {
        super(assetRepairQueryService, dataService, $state, assetrepairdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetrepairQueryService = assetRepairQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetRepairService = assetrepairservice;
        this.domain = assetrepairdomain;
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
            toolClass: this.domain.queryData.toolClass,
            toolClassDesc: this.domain.queryData.toolClassDesc,
            status: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
        };
        this.dataService.listAssetRepair( params )
            .then( data => {
                $log.info( 'listAssetRepair: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetRepairQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtToolClassList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }  

    listAssetRepair( params ) {
        return this.dataService.listAssetRepair(params).then(result => result.data);
    }
}

export default AssetRepairQueryController;
