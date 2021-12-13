// LINT_TAG 4854752512B2CA8DF4ACE520E54B866DB3DA99B557BEAEDC639AC23146068E81
'use strict';
import $log from 'hlog';
import FederalSupplyCodeController from '../federalSupplyCode.controller';

class FederalSupplyCodeQueryController extends FederalSupplyCodeController {
    constructor(federalSupplyCodeQueryService, dataService, $state, federalsupplycodedomain, $stateParams, $q, $scope, messageDialogBoxService, $location, $timeout, federalsupplycodeservice) {
        super(federalSupplyCodeQueryService, dataService, $state, federalsupplycodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.messageDialogBoxService = messageDialogBoxService;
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
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "fedSupplyCode":     this.domain.queryData.fedSupplyCode,
            "fedSupplyCodeDesc": this.domain.queryData.fedSupplyCodeDesc,
            "status":            this.domain.active == true ? "A" : "I",
            "businessUnit":      this.userData.businessUnit,
            "queryLbu":          this.domain.usingChildren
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
                    this.domain.gridSettings = {};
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
