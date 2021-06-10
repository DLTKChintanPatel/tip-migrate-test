// LINT_TAG 99BA1D0E47CFED066A6E87AE3A94DCB6A713A94EF216A88E9AF2B677ED2BDCA2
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
        if (this.domain.deleteOrReactivateDataFinished == true) {
            this.showRecordsNotFoundWarning();
        }
    }

    showRecordsNotFoundWarning() {
        let warningMessage = this.getVariMessage('NO_RECORDS_FOUND_TRY_BROADENING_YOUR_SEARCH_BEFORE_CONTINUING');
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        this.domain.deleteOrReactivateDataFinished = false;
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
