// LINT_TAG B0E1E599BCE9F224438D7F3AFD218B40CF92855D15B8675AB2FFD66EA3A9B5F6
'use strict';
import $log from 'hlog';
import AssetInventoryController from '../assetInventory.controller'

class AssetInventoryQueryController extends AssetInventoryController {
    constructor(assetInventoryQueryService, dataService, $state, assetinventorydomain, $stateParams, $q, $scope, $location, $timeout, assetinventoryservice) {
        super(assetInventoryQueryService, dataService, $state, assetinventorydomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetinventoryQueryService = assetInventoryQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetInventoryService = assetinventoryservice;
        this.domain = assetinventorydomain;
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
            //toolClass: this.domain.queryData.toolClass,
            //toolClassDesc: this.domain.queryData.toolClassDesc,
            //status: this.domain.active == true ? "A" : "I",
            //businessUnit: this.userData.businessUnit,
            businessUnit: this.userData.businessUnit,
        };
        this.dataService.listAssetInventory( params )
            .then( data => {
                $log.info( 'listAssetInventory: ', data );
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetInventoryQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.data.gtInventoryList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }  

    listAssetInventory( params ) {
        return this.dataService.listAssetInventory(params).then(result => result.data);
    }
}

export default AssetInventoryQueryController;
