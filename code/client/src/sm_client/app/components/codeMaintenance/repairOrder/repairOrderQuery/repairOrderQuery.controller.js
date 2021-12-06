// LINT_TAG A6F01D46DB7E764FA73728E458E8BE51CA28DCB6ED1871142DE28DB7E7B369D6
'use strict';
import $log from 'hlog';
import RepairOrderController from '../repairOrder.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';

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
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );

        if (this.userData.restrictCustomer) {
            this.domain.queryData.customerNumber = this.userData.restrictCustomer;
        }
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
        if (this.userData.restrictCustomer) {
            this.domain.queryData.customerNumber = this.userData.restrictCustomer;
        }
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        if ( this.domain.queryData.partNumber ) {
            this.dataService.addMRUEntry( "partNumberMRU", this.domain.queryData.partNumber );
        }
        if ( this.domain.queryData.customerNumber ) {
            this.dataService.addMRUEntry( "customerNumberMRU", this.domain.queryData.customerNumber );
        }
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
                "dateCreated":          this.dateToFrmtDate(this.domain.queryData.dateCreated),
                "dateClosed":           this.dateToFrmtDate(this.domain.queryData.dateClosed),
                "resolveByDate":        this.dateToFrmtDate(this.domain.queryData.resolveByDate),
                "promiseDate":          this.dateToFrmtDate(this.domain.queryData.promiseDate),
                "unitOfMeasure":        this.domain.queryData.unitOfMeasure,
                "quantity":             this.domain.queryData.quantity,
                "qtyReceived":          this.domain.queryData.qtyReceived,
                "qtyShipped":           this.domain.queryData.qtyShipped,
                "qtyInWip":             this.domain.queryData.qtyInWip,
            },
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.dataService.getRepairOrderList( params )
            .then( data => {
                $log.info( 'getRepairOrderList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.repairOrderList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }

    openPartNumberFind() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK ( row ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (row && row[0].partNumber) {
            this.domain.queryData.partNumber = row[0].partNumber;
        }
    }

    openCustomerFind() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(rows) {
        angular.element('#customerQuery').modal('hide');
        if (rows && rows.length > 0 && rows[0] && rows[0].customer) {
            this.domain.queryData.customerNumber = rows[0].customer;
        }
    }
}

export default RepairOrderQueryController;
