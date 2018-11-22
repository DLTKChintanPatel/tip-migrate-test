// LINT_TAG 6FBD5042A95641896F70FD78CF86530B278A5CCA25A5A5EB5545DB2E844B1D8A
'use strict';
import $log from 'hlog';
import AssetClassificationController from '../assetClassification.controller'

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
    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            toolClass: this.domain.queryData.toolClass,
            toolClassDesc: this.domain.queryData.toolClassDesc,
            RStatus: this.domain.RStatus == true ? "A" : "I",
            
        };
        this.listAssetClassification( params )
            .then( data => {
                $log.info( 'listAssetClassification: ', data );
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
