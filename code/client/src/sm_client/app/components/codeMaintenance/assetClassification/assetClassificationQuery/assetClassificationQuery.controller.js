// LINT_TAG 2147FB6966E62065649D680B88E03CA06E74B1DBBF1D012FBAD010591E7494D9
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
        this.domain.active = true;
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "toolClass":     this.domain.queryData.toolClass,
            "toolClassDesc": this.domain.queryData.toolClassDesc,
            "status":        this.domain.active == true ? "A" : "I",
            "businessUnit":  this.userData.businessUnit,
            "queryLbu":      this.domain.usingChildren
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
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = this.frmtDateToDate(item.dateRevised);
                    }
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
