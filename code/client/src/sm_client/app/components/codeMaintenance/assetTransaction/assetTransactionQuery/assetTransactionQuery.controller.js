// LINT_TAG B351B496A137A39EFADEA5A41DE442862C04933CF218773C78887B492325FCBF
'use strict';
import $log from 'hlog';
import AssetTransactionController from '../assetTransaction.controller'

class AssetTransactionQueryController extends AssetTransactionController {
    constructor(assetTransactionQueryService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope, $location, $timeout, assettransactionservice) {
        super(assetTransactionQueryService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetTransactionQueryService = assetTransactionQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetTransactionService = assettransactionservice;
        this.domain = assettransactiondomain;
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
            //category: this.domain.queryData.category,
            //categoryDesc: this.domain.queryData.categoryDesc,
            //status: this.domain.active == true ? "A" : "I",
            //businessUnit: this.userData.businessUnit,
            businessUnit: "ORA",
        };
        this.listAssetTransaction( params )
            .then( data => {
                $log.info( 'listAssetTransaction: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetTransactionQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtCustTransResposesList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listAssetTransaction( params ) {
        return this.dataService.listAssetTransaction(params).then(result => result.data);
    }
}

export default AssetTransactionQueryController;
