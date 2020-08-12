// LINT_TAG 3FF90F19B78901411DFDE41681BAF05A06A335F6B0D32980681A1E302DCDB2EB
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
    }

    queryData () {
        $log.info( 'queryData' );
        let params = {
            "category":     this.domain.queryData.category,
            "categoryDesc": this.domain.queryData.categoryDesc,
            "status":       this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,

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
