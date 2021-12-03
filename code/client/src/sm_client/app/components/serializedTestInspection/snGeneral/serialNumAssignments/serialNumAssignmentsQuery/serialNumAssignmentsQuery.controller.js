// LINT_TAG 36D8CED704BC176EB24DAA00B9B326FB6FB475C7BEA14E5A126B65009A1A7374
'use strict';
import $log from 'hlog';
import SerialNumAssignmentsController from '../serialNumAssignments.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openModelNumberFindForm } from '../../../../common/modelNumberFindForm/modelNumberFindForm.controller';
import { openSerialAssignFindForm } from '../../../../common/serialAssignFindForm/serialAssignFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';

class SerialNumAssignmentsQueryController extends SerialNumAssignmentsController {
    constructor(serialNumAssignmentsQueryService, dataService, $state, serialnumassignmentsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('serialNumAssignmentsQuery', dataService, serialnumassignmentsdomain, serialNumAssignmentsQueryService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location =  $location;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.domain = serialnumassignmentsdomain;
        this.serialNumAssignmentsQueryService = serialNumAssignmentsQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.findFormLoaded = {};
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("serialNumAssignmentsQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        }, this);

        if (!this.$state.previousState.name.includes('internalcustserialnumrel')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.internalCustSerialNumRelGridData);
    }

    initializeVariables() {
        this.domain.queryObject.operator = "";
        this.domain.queryObject.internalSerialNumber = "";
        this.domain.queryObject.assignRevision = "";
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.endUsePartModelNumber = "";
        this.domain.queryObject.workOrder = "";
        this.domain.queryObject.customerSerialNumber = "";
        // this.domain.queryObject.salesOrderNumber = "";
        this.domain.queryObject.dateOfOperationFrom = null;
        this.domain.queryObject.dateOfOperationTo = null;
        this.domain.queryObject.assetIdentifier = "";
        this.domain.queryObject.assetNumber = "";
        this.domain.queryObject.project = "";
        this.domain.queryObject.contract = "";
        this.domain.queryObject.contractLine = null;
        this.domain.queryObject.customer = "";
        this.domain.queryObject.lastOperation = "";
        this.domain.queryObject.locationCode = "";
        this.domain.queryObject.stepOrder = null;
        this.domain.queryObject.subStepOrder = null;
        this.domain.queryObject.itemTypeE = "F";
        this.domain.queryObject.itemTypeM = "F";
        this.domain.queryObject.itemTypeP = "F";
    }

    performQuery() {
        if (this.domain.queryObject.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.queryObject.workOrder);
        }
        if (this.domain.queryObject.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryObject.partNumber);
        }
        if (this.domain.queryObject.customer) {
            this.dataService.addMRUEntry('customerNumberMRU', this.domain.queryObject.customer);
        }
        let params = {
            "businessUnit":          this.userData.businessUnit,
            "operator":              this.domain.queryObject.operator,
            "internalSerialNumber":  this.domain.queryObject.internalSerialNumber,
            "assignRevision":        this.domain.queryObject.assignRevision,
            "partNumber":            this.domain.queryObject.partNumber,
            "endUsePartModelNumber": this.domain.queryObject.endUsePartModelNumber,
            "workOrder":             this.domain.queryObject.workOrder,
            "customerSerialNumber":  this.domain.queryObject.customerSerialNumber,
            // salesOrderNumber: this.domain.queryObject.salesOrderNumber,
            "assetIdentifier":       this.domain.queryObject.assetIdentifier,
            "assetNumber":           this.domain.queryObject.assetNumber,
            "project":               this.domain.queryObject.project,
            "contract":              this.domain.queryObject.contract,
            "contractLine":          this.domain.queryObject.contractLine,
            "customer":              this.domain.queryObject.customer,
            "lastOperation":         this.domain.queryObject.lastOperation,
            "locationCode":          this.domain.queryObject.locationCode,
            "stepOrder":             this.domain.queryObject.stepOrder,
            "subStepOrder":          this.domain.queryObject.subStepOrder,
            "dateOfOperationFrom":   this.domain.queryObject.dateOfOperationFrom ? this.dateToFrmtDate(this.domain.queryObject.dateOfOperationFrom) : this.domain.queryObject.dateOfOperationFrom,
            "dateOfOperationTo":     this.domain.queryObject.dateOfOperationTo ? this.dateToFrmtDate(this.domain.queryObject.dateOfOperationTo) : this.domain.queryObject.dateOfOperationTo,
            "itemTypeE":             this.domain.queryObject.itemTypeE,
            "itemTypeM":             this.domain.queryObject.itemTypeM,
            "itemTypeP":             this.domain.queryObject.itemTypeP,
        };
        this.serialNumAssignmentsQueryService.getSerialNumberAssignmentsQueryResult(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMessSerialNumAssignmentsQueryModal").modal("show");
            } else {
                this.domain.clear();
                this.domain.serialNumAssignmentsGridData = data.serialNumberAssignmentList || [];
                this.domain.currentSerialNumAssignmentsRecordIndex = -1;
                for (let serialAssign of this.domain.serialNumAssignmentsGridData) {
                    serialAssign.opdatetime = this.frmtDateToDate(serialAssign.opdatetime);
                }
                this.$state.go( 'app.serialnumassignments.serialnumassignmentslist' );
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }

    openPartNumberFindFormModal() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.partNumber = selectedRows[0].partNumber;
        }
    }

    openModelNumberFindFormModal() {
        this.findFormLoaded.tipModelNumberFindForm = true;
        this.timeout(() => {
            angular.element("#modelNumberQuery").modal("show");
            openModelNumberFindForm(this);
        }, 0);
    }

    modelNumberFindFormGridClickOK(selectedListRow) {
        angular.element("#modelNumberQuery").modal("hide");
        if (selectedListRow) {
            this.domain.queryObject.endUsePartModelNumber = selectedListRow.modelNumber;
        }
    }

    openWorkOrderFindFormModal() {
        angular.element("#WorkOrderFind").modal("show");
        openWorkOrderFindForm(this, null, null);
    }

    selectWorkOrderFind(selectedListRow) {
        angular.element("#WorkOrderFind").modal("hide");
        if (selectedListRow) {
            this.domain.queryObject.workOrder = selectedListRow.workOrder;
            this.populateWorkOrderFields();
        }
    }

    populateWorkOrderFields () {
        let params = {
            "workOrder":    this.domain.queryObject.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getWorkOrder(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#warningMessSerialNumAssignmentsQueryModal").modal("show");
            } else {
                this.traceBySerialGridData = [];
                if (data.data.workOrder) {
                    this.domain.queryObject.partNumber = data.data.workOrder.partNumber;
                    this.domain.queryObject.contract = data.data.workOrder.contract;
                    this.domain.queryObject.project = data.data.workOrder.project;
                }
            }
        });
    }

    openOperationFindFormModal() {
        this.findFormLoaded.tipOperationFindForm = true;
        this.timeout(() => {
            angular.element("#OperationFind").modal("show");
            let params = {
                "appliesTo": []
            };
            openOperationFindForm(this, params, false);
        }, 0);
    }

    selectOperationFind(selectedListRows) {
        if (selectedListRows && selectedListRows.length > 0) {
            this.domain.queryObject.lastOperation = selectedListRows[0].operationCode;
        }
    }

    openLocationFindFormModal() {
        this.findFormLoaded.tipLocationFindForm = true;
        this.timeout(() => {
            angular.element("#locationQuery").modal("show");
            openLocationFindForm(this, { "moduleType": "SN" }, false);
        }, 0);
    }

    locationFindFormGridClickOK(selectedRows) {
        angular.element('#locationQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.locationCode = selectedRows[0].locateCode;
        }
    }

    openSerialAssignFindFormModal() {
        this.findFormLoaded.tipSerialAssignFindForm = true;
        this.timeout(() => {
            angular.element("#serialAssignQuery").modal("show");
            openSerialAssignFindForm(this, null, null);
        }, 0);
    }

    serialAssignFindFormGridClickOK(selectedListRow) {
        angular.element('#serialAssignQuery').modal('hide');
        if (selectedListRow) {
            this.domain.queryObject.internalSerialNumber = selectedListRow.serialnum;
        }
    }

    openProjectFindFormModal() {
        this.findFormLoaded.tipProjectFindForm = true;
        this.timeout(() => {
            angular.element("#projectQuery").modal("show");
            openProjectFindForm(this, {}, false, false);
        }, 0);
    }

    projectFindFormGridClickOK(selectedRows) {
        angular.element('#projectQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.project = selectedRows[0].project;
            this.domain.queryObject.contract = selectedRows[0].contract;
            this.domain.queryObject.priorityRating = selectedRows[0].priorityRating;
        }
    }

    populateContract () {
        let params = {
            "project":      this.domain.queryObject.project,
            "businessUnit": this.userData.businessUnit,
        };
        this.dataService.getProjectList(params).then(data =>{
            if (!data.data.message && data.data.projectList && data.data.projectList.length > 0) {
                this.domain.queryObject.contract = data.data.projectList[0].contract;
            }
        });
    }

    openContractFindFormModal() {
        this.findFormLoaded.tipContractFindForm = true;
        this.timeout(() => {
            angular.element("#contractQuery").modal("show");
            openContractFindForm(this, false);
        }, 0);
    }

    contractFindFormGridClickOK(selectedRows) {
        angular.element('#contractQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.contract = selectedRows[0].contract;
            this.domain.queryObject.project = selectedRows[0].project;
        }
    }

    openCustomerFindFormModal() {
        this.findFormLoaded.tipCustomerFindForm = true;
        this.timeout(() => {
            angular.element("#customerQuery").modal("show");
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRows) {
        angular.element('#customerQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.customer = selectedRows[0].customer;
        }
    }

    openLoginIdFindFormModal () {
        this.findFormLoaded.tipLoginIdFindForm = true;
        this.timeout(() => {
            angular.element("#loginIdQuery").modal("show");
            openLoginIdFindForm(this, false);
        }, 0);
    }

    loginIdFindFormGridClickOK (selectedRowData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowData && selectedRowData[0].loginId) {
            this.domain.queryObject.operator = selectedRowData[0].loginId;
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.dataChanged && !super.getGoingToState().includes("serialnumassignments") ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningMessSerialNumAssignmentsQueryModal' ).modal( 'show' );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SerialNumAssignmentsQueryController;
