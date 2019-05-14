// LINT_TAG 8B79BF2C6A62EA2A24F020CF9275064F73E4E72E32DA81C60BB0D36843A251CD
'use strict';
import $log from 'hlog';
import AssetInventoryController from '../assetInventory.controller';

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
        $scope.$emit('AssetStateChange', $state.current.name);
        this.domain = assetinventorydomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }
    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "toolOptions": "E",
        };
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "itemNumber":        this.domain.queryData.itemNumber,
            "outEmployee":       this.domain.queryData.outEmployee,
            "supplier":          this.domain.queryData.supplier,
            "siteCode":          this.domain.queryData.siteCode,
            "stockRoomLocation": this.domain.queryData.stockRoomLocation,
            "dateOfInventory":   this.domain.queryData.dateOfInventory,
            "businessUnit":      this.userData.businessUnit,
            "toolOptions":       this.domain.queryData.toolOptions,
            "stockRoom":         this.userData.gtData.stockRoom,
            "gtype":             this.userData.gtData.gtype,
        };
        this.dataService.listAssetInventory( params )
            .then( data => {
                $log.info( 'listAssetInventory: ', data );
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetInventoryQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.data.inventoryList;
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
