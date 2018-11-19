// LINT_TAG 40375E93B4BCDF5148E8904D10B07A3FB3F28CBA1E26B7184587C822A781B0B0
'use strict';
import $log from 'hlog';
import FederalSupplyClassificationController from '../federalSupplyClassification.controller'

class FederalSupplyClassificationQueryController extends FederalSupplyClassificationController {
    constructor(federalSupplyClassificationQueryService, dataService, $state, federalsupplyclassificationdomain, $stateParams, $q, $scope, $location, $timeout, federalsupplyclassificationservice) {
        super(federalSupplyClassificationQueryService, dataService, $state, federalsupplyclassificationdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.federalsupplyclassificationQueryService = federalSupplyClassificationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.federalsupplyclassificationService = federalsupplyclassificationservice;
        this.domain = federalsupplyclassificationdomain;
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
            assetCode: this.domain.queryData.assetCode,
            assetDesc: this.domain.queryData.assetDesc,
            RStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            appliesToAm: this.convertCheckbox(this.domain.queryData.appliesToAm),
            appliesToIp: this.convertCheckbox(this.domain.queryData.appliesToIp),
            appliesToRi: this.convertCheckbox(this.domain.queryData.appliesToRi),
            appliesToNc: this.convertCheckbox(this.domain.queryData.appliesToNc),
            appliesToCa: this.convertCheckbox(this.domain.queryData.appliesToCa),
            appliesToDm: this.convertCheckbox(this.domain.queryData.appliesToDm)
        };
                $log.info( 'listFederalSupplyClassification: ', data );
                $log.info( 'listFederalSupplyClassification: ', data );
                $log.info( 'listFederalSupplyClassification: ', data );
                $log.info( 'listFederalSupplyClassification: ', data );
                this.listFederalSupplyClassification( params )
            .then( data => {
                $log.info( 'listFederalSupplyClassification: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                $log.info( 'listFederalSupplyClassification: ', data );
                $log.info( 'listFederalSupplyClassification: ', data );
                angular.element('#warningMesslistFederalSupplyClassificationQuery').modal('show');
                } else {
                $log.info( 'listFederalSupplyClassification: ', data );
                this.domain.originalGridData = data.gFederalSupplyClassificationList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listFederalSupplyClassification( params ) {
        return this.dataService.listFederalSupplyClassification(params).then(result => result.data);
    }
}

export default FederalSupplyClassificationQueryController;
