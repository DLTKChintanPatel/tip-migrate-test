// LINT_TAG 576219F73AE76ACF4707F9F1343C7D4B13DB180F74A821291FE59D1D6F53D58
'use strict';
import $log from 'hlog';
import SupplierStatusController from '../supplierStatus.controller';

class SupplierStatusQueryController extends SupplierStatusController {
    constructor(supplierStatusQueryService, dataService, $state, supplierstatusdomain, $stateParams, $q, $scope, $location, $timeout, supplierstatusservice) {
        super(supplierStatusQueryService, dataService, $state, supplierstatusdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.supplierStatusQueryService = supplierStatusQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.supplierStatusService = supplierstatusservice;
        this.domain = supplierstatusdomain;
        this.mrpList = [ "", "A", "D", "U" ];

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
            "code":               this.domain.queryData.supplierStatus,
            "codeDesc":           this.domain.queryData.statusDesc,
            "mrp":                this.domain.queryData.statusCode,
            "rStatus":            this.domain.active == true ? "A" : "I",
            "appliesToSupplier":  this.domain.queryData.appliesToSupplier == true ? 'T' : this.domain.queryData.appliesToSupplier == false ? 'F' : null,
            "appliesToPart":      this.domain.queryData.appliesToPart == true ? 'T' : this.domain.queryData.appliesToPart == false ? 'F' : null,
            "appliesToCommodity": this.domain.queryData.appliesToCommodity == true ? 'T' : this.domain.queryData.appliesToCommodity == false ? 'F' : null,
            "businessUnit":       this.userData.businessUnit,
            "queryLbu":           this.domain.usingChildren
        };
        this.dataService.getSupplierStatusList( params )
            .then( data => {
                $log.info( 'getSupplierType: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.supplierStatusCodes;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default SupplierStatusQueryController;
