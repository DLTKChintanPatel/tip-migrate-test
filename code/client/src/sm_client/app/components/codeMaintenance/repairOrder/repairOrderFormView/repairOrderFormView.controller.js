// LINT_TAG 8C38B0B738345C183BA9027307DA9BF5E6BAFC72B05FBC0D3E0324589D8E401B
'use strict';
import RepairOrderController from '../repairOrder.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';

class RepairOrderFormViewController extends RepairOrderController {
    constructor(repairOrderFormViewService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, $location, $timeout, repairorderservice, messageDialogBoxService) {
        super('RepairOrderFormViewController', repairOrderFormViewService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.repairOrderFormViewService = repairOrderFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.repairOrderService = repairorderservice;
        this.domain = repairorderdomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.setRecord();
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit":        this.userData.businessUnit,
                "appliesToFracas":     "F",
                "useAutogenTraceInRi": "F",
                "useProgramMrbAppr":   "F",
                "RStatus":             "A"
            };
        }
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.setRecord();
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.repairNumber && self.record.repairNumber != "") {
                if (self.record.partNumber && self.record.partNumber != "") {
                    if (self.record.quantity !== null && self.record.quantity !== undefined && self.record.quantity !== "") {
                        if (self.record.quantity > 0) {
                            self.dataService.addMRUEntry( "partNumberMRU", self.record.partNumber );
                            if (self.record.customerNumber && self.record.customerNumber != "") {
                                self.dataService.addMRUEntry( "customerNumberMRU", self.record.customerNumber );
                            }
                            self.saveData(self.record);
                        } else {
                            self.messageDialogBoxService.show(self.vari[0].QUANTITY_CANNOT_BE_ZERO, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                $('#quantity').focus();
                            });
                        }
                    } else {
                        self.messageDialogBoxService.show(self.vari[0].ENTER_QUANTITY, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            $('#quantity').focus();
                        });
                    }
                } else {
                    self.messageDialogBoxService.show(self.vari[0].ENTER_VALID_PART_NUMBER, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        $('#partNumber').focus();
                    });
                }
            } else {
                self.messageDialogBoxService.show(self.vari[0].ENTER_REPAIR_NUMBER, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#repairNumber').focus();
                });
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit":        self.userData.businessUnit,
                "appliesToFracas":     "F",
                "useAutogenTraceInRi": "F",
                "useProgramMrbAppr":   "F",
                "RStatus":             "A",
                "customerNumber":      self.userData.restrictCustomer ? self.userData.restrictCustomer : ""
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    setRecord() {
        let tempRecord = angular.copy(this.domain.currentSelectedRecord);
        tempRecord.dateClosed = this.frmtDateToDate(tempRecord.dateClosed);
        tempRecord.resolveByDate = this.frmtDateToDate(tempRecord.resolveByDate);
        tempRecord.promiseDate = this.frmtDateToDate(tempRecord.promiseDate);
        this.record = tempRecord;
    }

    checkClose() {
        let params = {
            "repairNumber": this.record.repairNumber,
            "businessUnit": this.record.businessUnit
        };
        this.dataService.checkRepairOrderClose( params )
            .then( data => {
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let newWarning = data.data.results;
                    let emitMess = "";
                    for ( var i = 0; i < newWarning.length; i++ ) {
                        emitMess = emitMess + newWarning[i] + "\n";
                    }
                    this.segmentScope.$emit("SET_WARNING_MESS", emitMess);
                    angular.element('#warningMess').modal('show');
                }
            } );
    }

    openPartNumberFind() {
        if (!this.domain.viewOnly && this.record.RStatus != 'I' && this.record.businessUnit == this.userData.businessUnit) {
            openPartNumberFindForm(this, true);
        }
    }

    partNumberFindFormGridClickOK ( row ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (row && row[0].partNumber) {
            this.record.partNumber = row[0].partNumber;
            this.domain.recordIsEdited();
        }
    }

    openCustomerFind() {
        if (!this.domain.viewOnly && this.record.RStatus != 'I' && this.record.businessUnit == this.userData.businessUnit) {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }
    }

    customerFindFormGridClickOK(rows) {
        angular.element('#customerQuery').modal('hide');
        if (rows && rows.length > 0 && rows[0] && rows[0].customer) {
            this.record.customerNumber = rows[0].customer;
            this.domain.recordIsEdited();
        }
    }

    isCheckRepairOrderCloseDisabled() {
        return this.domain.viewOnly || !this.domain.currentSelectedRecord  || (this.domain.currentSelectedRecord && this.domain.recordEdited == true);
    }
}

export default RepairOrderFormViewController;
