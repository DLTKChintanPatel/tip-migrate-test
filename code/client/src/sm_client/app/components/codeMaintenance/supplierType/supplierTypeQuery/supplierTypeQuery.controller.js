// LINT_TAG B6A718598BEE785C28230643894A4DC5CDF6610649C323C08E3812C92382CD2C
'use strict';
import $log from 'hlog';
import SupplierTypeController from '../supplierType.controller';

class SupplierTypeQueryController extends SupplierTypeController {
    constructor(supplierTypeQueryService, dataService, $state, suppliertypedomain, $stateParams, $q, $scope, $location, $timeout, suppliertypeservice) {
        super(supplierTypeQueryService, dataService, $state, suppliertypedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.supplierTypeQueryService = supplierTypeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.supplierTypeService = suppliertypeservice;
        this.domain = suppliertypedomain;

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
            "code":         this.domain.queryData.vendorType,
            "codeDesc":     this.domain.queryData.vendorTypeDesc,
            "RStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getSupplierType( params )
            .then( data => {
                $log.info( 'getSupplierType: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.srVendorTypeList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default SupplierTypeQueryController;
