// LINT_TAG F648B3483E5B81AA61024A3CED011FFD17994ED4D96AF5D0C1E24D909611BD8B
'use strict';
import $log from 'hlog';
import RepairOrderController from '../repairOrder.controller';

class RepairOrderQueryController extends RepairOrderController {
    constructor(repairOrderQueryService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, $location, $timeout, repairorderservice, messageDialogBoxService) {
        super('RepairOrderQueryController', repairOrderQueryService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, messageDialogBoxService);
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
