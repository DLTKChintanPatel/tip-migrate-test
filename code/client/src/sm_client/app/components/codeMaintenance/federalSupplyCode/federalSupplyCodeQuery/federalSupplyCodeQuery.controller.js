// LINT_TAG 94F00494557D84FD7F773CB33F65E2687C59F96259E478128D5A389796A9C1E0
'use strict';
import $log from 'hlog';
import FederalSupplyCodeController from '../federalSupplyCode.controller';

class FederalSupplyCodeQueryController extends FederalSupplyCodeController {
    constructor(federalSupplyCodeQueryService, dataService, $state, federalsupplycodedomain, $stateParams, $q, $scope, $location, $timeout, federalsupplycodeservice) {
        super(federalSupplyCodeQueryService, dataService, $state, federalsupplycodedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.federalSupplyCodeQueryService = federalSupplyCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.federalSupplyCodeService = federalsupplycodeservice;
        this.domain = federalsupplycodedomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }
    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "fedSupplyCode":     this.domain.queryData.fedSupplyCode,
            "fedSupplyCodeDesc": this.domain.queryData.fedSupplyCodeDesc,
            "status":            this.domain.active == true ? "A" : "I",
            "businessUnit":      this.userData.businessUnit
        };
        this.listFederalSupplyCode( params )
            .then( data => {
                $log.info( 'listFederalSupplyCode: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistFederalSupplyCodeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtFedSupplyCodeList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = null;
                    this.domain.createMapSource();
                    this.navToListTab();
                }
            } );
    }

    listFederalSupplyCode( params ) {
        return this.dataService.listFederalSupplyCode(params).then(result => result.data);
    }
}

export default FederalSupplyCodeQueryController;
