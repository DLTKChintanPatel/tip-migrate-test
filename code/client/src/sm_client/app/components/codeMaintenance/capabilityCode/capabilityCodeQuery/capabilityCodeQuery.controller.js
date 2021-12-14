// LINT_TAG AB1B275861874A2D89B58B6F5532A6E37D75E1E67DA5A5C75E5DC56DB2CAA6D6
'use strict';
import $log from 'hlog';
import CapabilityCodeController from '../capabilityCode.controller';

class CapabilityCodeQueryController extends CapabilityCodeController {
    constructor(capabilityCodeQueryService, dataService, $state, capabilitycodedomain, $stateParams, $q, $scope, $location, $timeout, capabilitycodeservice) {
        super(capabilityCodeQueryService, dataService, $state, capabilitycodedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.capabilityCodeQueryService = capabilityCodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.capabilityCodeService = capabilitycodeservice;
        this.domain = capabilitycodedomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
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
            "statusCode":   this.domain.queryData.statusCode,
            "statusDesc":   this.domain.queryData.statusDesc,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getCapabilityCodeList( params )
            .then( data => {
                $log.info( 'getCapabilityCodeList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.capabilityCodes;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default CapabilityCodeQueryController;
