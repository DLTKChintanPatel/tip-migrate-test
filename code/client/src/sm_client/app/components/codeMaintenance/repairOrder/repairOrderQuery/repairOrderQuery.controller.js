// LINT_TAG 6131F3EE98193751C726DB2A4AF89F1D62D5CA939D13E57D2630C20C963D2161
'use strict';
import $log from 'hlog';
import RepairOrderController from '../repairOrder.controller';

class RepairOrderQueryController extends RepairOrderController {
    constructor(repairOrderQueryService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, $location, $timeout, repairorderservice) {
        super('RepairOrderQueryController', repairOrderQueryService, dataService, $state, repairorderdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.repairOrderQueryService = repairOrderQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.repairOrderService = repairorderservice;
        this.domain = repairorderdomain;

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "repairOrder": {
                "repairNumber":         this.domain.queryData.repairNumber,
                "partNumber":           this.domain.queryData.partNumber,
                "partRevision":         this.domain.queryData.partRevision,
                "serialNumber":         this.domain.queryData.serialNumber,
                "problemDescription":   this.domain.queryData.problemDescription,
                "customerNumber":       this.domain.queryData.customerNumber,
                "serviceRequestNumber": this.domain.queryData.serviceRequestNumber,
                "requestType":          this.domain.queryData.requestType,
                "dateCreated":          this.domain.queryData.dateCreated,
                "dateClosed":           this.domain.queryData.dateClosed,
                "resolveByDate":        this.domain.queryData.resolveByDate,
                "promiseDate":          this.domain.queryData.promiseDate,
                "unitOfMeasure":        this.domain.queryData.unitOfMeasure,
                "quantity":             this.domain.queryData.quantity,
                "qtyReceived":          this.domain.queryData.qtyReceived,
                "qtyShipped":           this.domain.queryData.qtyShipped,
                "qtyInWip":             this.domain.queryData.qtyInWip,
            },
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getRepairOrderList( params )
            .then( data => {
                $log.info( 'getRepairOrderList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.repairOrderList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default RepairOrderQueryController;
