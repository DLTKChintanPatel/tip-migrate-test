// LINT_TAG 4DB99D6176C08B73F2ED98098D8028B6F6FD5A9C6B32021F8D0AC874B2E14DCA
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller';

class CustomerMasterQueryController extends CustomerMasterController {
    constructor(customerMasterQueryService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, customermasterservice, messageDialogBoxService) {
        super('customerMasterQuery', customerMasterQueryService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.customerMasterQueryService = customerMasterQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.customerMasterService = customermasterservice;
        this.domain = customermasterdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.loadInit();

        let self = this;

        /*         $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } ); */
    }

    loadInit() {
        this.agencyCodeList = [
            { "id": "D" },
            { "id": "LB" },
            { "id": "LD" },
            { "id": "LH" },
            { "id": "0" },
            { "id": "1" },
            { "id": "2" },
            { "id": "3" },
            { "id": "4" },
            { "id": "5" },
            { "id": "6" },
            { "id": "7" },
            { "id": "8" },
            { "id": "9" }
        ];
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "customerNumber":       this.domain.queryData.customerNumber,
            "customerName":         this.domain.queryData.customerName,
            "city":                 this.domain.queryData.city,
            "state":                this.domain.queryData.state,
            "country":              this.domain.queryData.country,
            "hostAddressId":        this.domain.queryData.hostAddressId,
            "appliesToFracas":      this.domain.queryData.appliesToFracas === false ? 'F' : this.domain.queryData.appliesToFracas === true ? "T" : null,
            "issuingAgencyCode":    this.domain.queryData.issuingAgencyCode,
            "enterpriseIdentifier": this.domain.queryData.enterpriseIdentifier,
            "RStatus":              this.domain.active == true ? "A" : "I",
            "businessUnit":         this.userData.businessUnit,
            "queryLbu":             this.domain.queryData.usingChildren
        };
        this.dataService.getCustomerMasterQueryResult( params )
            .then( data => {
                $log.info( 'getCustomerMasterQueryResult: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.customerMasterQueryList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default CustomerMasterQueryController;
