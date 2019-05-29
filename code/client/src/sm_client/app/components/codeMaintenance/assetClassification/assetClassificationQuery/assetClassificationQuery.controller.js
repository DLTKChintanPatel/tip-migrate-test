// LINT_TAG 56C229B5306550563694BF889C696A88D091A1F20B6C562BF37D1C43D64BD6D4
'use strict';
import $log from 'hlog';
import AssetClassificationController from '../assetClassification.controller';

class AssetClassificationQueryController extends AssetClassificationController {
    constructor(assetClassificationQueryService, dataService, $state, assetclassificationdomain, $stateParams, $q, $scope, $location, $timeout, assetclassificationservice) {
        super(assetClassificationQueryService, dataService, $state, assetclassificationdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetclassificationQueryService = assetClassificationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetClassificationService = assetclassificationservice;
        this.domain = assetclassificationdomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }
    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "toolClass":     this.domain.queryData.toolClass,
            "toolClassDesc": this.domain.queryData.toolClassDesc,
            "status":        this.domain.active == true ? "A" : "I",
            "businessUnit":  this.userData.businessUnit,
        };
        this.dataService.listAssetClassification( params )
            .then( data => {
                $log.info( 'listAssetClassification: ', data );
                data = data.data;
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetClassificationQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtToolClassList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listAssetClassification( params ) {
        return this.dataService.listAssetClassification(params).then(result => result.data);
    }
}

export default AssetClassificationQueryController;
