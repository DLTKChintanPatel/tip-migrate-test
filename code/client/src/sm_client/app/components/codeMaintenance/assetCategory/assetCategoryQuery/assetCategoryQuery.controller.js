// LINT_TAG E7D3652047DF7FD7C787407D667C1041450C40699F61E6240144AD2D533D4B69
'use strict';
import $log from 'hlog';
import AssetCategoryController from '../assetCategory.controller';

class AssetCategoryQueryController extends AssetCategoryController {
    constructor(assetCategoryQueryService, dataService, $state, assetcategorydomain, $stateParams, $q, $scope, $location, $timeout, assetcategoryservice) {
        super(assetCategoryQueryService, dataService, $state, assetcategorydomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetCategoryQueryService = assetCategoryQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetCategoryService = assetcategoryservice;
        this.domain = assetcategorydomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }
    clearQuery () {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
        this.domain.usingChildren = false;
    }

    queryData () {
        $log.info( 'queryData' );
        let params = {
            "category":     this.domain.queryData.category,
            "categoryDesc": this.domain.queryData.categoryDesc,
            "status":       this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren

        };
        this.listAssetCategory( params )
            .then( data => {
                $log.info( 'listAssetCategory: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetCategoryQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtCategoryList;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = this.frmtDateToDate(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listAssetCategory( params ) {
        return this.dataService.listAssetCategory(params).then(result => result.data);
    }
}

export default AssetCategoryQueryController;
