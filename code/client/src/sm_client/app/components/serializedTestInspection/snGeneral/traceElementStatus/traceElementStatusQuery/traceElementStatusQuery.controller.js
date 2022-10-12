// LINT_TAG 5353A45D2EBB67FC3FA1C53F6FEEFC9C6E78CD05453B884C651657C1A6BA9B42
'use strict';
import $log from 'hlog';
import TraceElementStatusController from '../traceElementStatus.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import { openPersonApprovalGroupModal } from '../../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openRouteCodeFindForm } from '../../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';

class TraceElementStatusQueryController extends TraceElementStatusController {
    constructor(traceElementStatusQueryService, dataService, $state, traceelementstatusdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('traceElementStatusQuery', dataService, traceelementstatusdomain, traceElementStatusQueryService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location =  $location;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.domain = traceelementstatusdomain;
        this.traceElementStatusQueryService = traceElementStatusQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.findFormLoaded = {};
        var self = this;

        $scope.checkBoxToggled = function (e) {
            $log.info(e);
            if (e.value == undefined) {
                /**
                 * Return - in this case, else we get into a loop
                 *  and go out of stack.
                 */
                return;
            }
            if (e.previousValue) {
                /** Handles the case when the previous value is true */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": false
                });
            } else {
                if (e.previousValue === false) {
                    /** Handles the case when the previous value is defined and is false */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": undefined
                    });
                } else {
                    /** Handles the case when the previous value is undefined */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": true
                    });
                }
            }
        };

        $scope.$on( 'tip:logout', () => {
            $log.info("traceElementStatusQuery tip:logout");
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

        if (!this.$state.previousState.name.includes('traceelementstatus')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.traceElementStatusGridData);
    }

    initializeVariables() {
        this.domain.queryObject.serialNumber = "";
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.workOrder = "";
        this.domain.queryObject.partRevision = null;
        this.domain.queryObject.lastOperation = null;
        this.domain.queryObject.stepOrder = null;
        this.domain.queryObject.subStepOrder = null;
        this.domain.queryObject.insp = undefined;
        this.domain.queryObject.manuf = undefined;
        this.domain.queryObject.osp = undefined;
        this.domain.queryObject.passOrFail = "";
        this.domain.queryObject.nextOperation = "";
        this.domain.queryObject.nextOpStepOrder = "";
        this.domain.queryObject.nextOpSubStepOrder = "";
        this.domain.queryObject.factoryCode = "";
        this.domain.queryObject.locationCode = "";
        this.domain.queryObject.operator = "";
        this.domain.queryObject.dateOfOperationFrom = null;
        this.domain.queryObject.dateOfOperationTo = null;
        this.domain.queryObject.ncSeqNumber = "";
        this.domain.queryObject.workCenter = "";
        this.domain.queryObject.engineering = "F";
        this.domain.queryObject.manufacturing = "F";
        this.domain.queryObject.phatom = "F";
        this.domain.queryObject.dateCode = "";
        this.domain.queryObject.lotCode = "";
        this.domain.queryObject.heatCode = "";
        this.domain.queryObject.traceCode = "";
        this.domain.queryObject.project = "";
        this.domain.queryObject.routeTempUsed = "";
        this.domain.queryObject.routeTempRev = null;
        this.domain.queryObject.planner = "";
        this.domain.queryObject.dateReleasedFrom = null;
        this.domain.queryObject.dateReleasedTo = null;
        this.domain.queryObject.dateCompSchedFrom = null;
        this.domain.queryObject.dateCompSchedTo = null;
        this.domain.queryObject.workOrderStatus = "";
        this.domain.queryObject.priority = "";
    }

    performQuery() {
        if (this.domain.queryObject.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.queryObject.workOrder);
        }
        if (this.domain.queryObject.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryObject.partNumber);
        }
        if (this.domain.queryObject.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.domain.queryObject.workCenter);
        }
        let params = {
            "businessUnit":        this.userData.businessUnit,
            "partNumber":          this.domain.queryObject.partNumber,
            "serialNumber":        this.domain.queryObject.serialNumber,
            "workOrder":           this.domain.queryObject.workOrder,
            "partRevision":        this.domain.queryObject.partRevision,
            "lastOperation":       this.domain.queryObject.lastOperation,
            "stepOrder":           this.domain.queryObject.stepOrder,
            "subStepOrder":        this.domain.queryObject.subStepOrder,
            "insp":                this.domain.queryObject.insp == true ? "T" : (this.domain.queryObject.insp == false) ? "F" : undefined,
            "manuf":               this.domain.queryObject.manuf == true ? "T" : (this.domain.queryObject.manuf == false) ? "F" : undefined,
            "osp":                 this.domain.queryObject.osp == true ? "T" : (this.domain.queryObject.osp == false) ? "F" : undefined,
            "passOrFail":          this.domain.queryObject.passOrFail,
            "nextOperation":       this.domain.queryObject.nextOperation,
            "nextOpStepOrder":     this.domain.queryObject.nextOpStepOrder,
            "nextOpSubStepOrder":  this.domain.queryObject.nextOpSubStepOrder,
            "factoryCode":         this.domain.queryObject.factoryCode,
            "locationCode":        this.domain.queryObject.locationCode,
            "operator":            this.domain.queryObject.operator,
            "ncSeqNumber":         this.domain.queryObject.ncSeqNumber,
            "workCenter":          this.domain.queryObject.workCenter,
            "engineering":         this.domain.queryObject.engineering,
            "manufacturing":       this.domain.queryObject.manufacturing,
            "phatom":              this.domain.queryObject.phatom,
            "dateCode":            this.domain.queryObject.dateCode,
            "lotCode":             this.domain.queryObject.lotCode,
            "heatCode":            this.domain.queryObject.heatCode,
            "traceCode":           this.domain.queryObject.traceCode,
            "project":             this.domain.queryObject.project,
            "routeTempUsed":       this.domain.queryObject.routeTempUsed,
            "routeTempRev":        this.domain.queryObject.routeTempRev,
            "workOrderStatus":     this.domain.queryObject.workOrderStatus,
            "priority":            this.domain.queryObject.priority,
            "planner":             this.domain.queryObject.planner,
            "dateOfOperationFrom": this.domain.queryObject.dateOfOperationFrom ? this.dateToFrmtDate(this.domain.queryObject.dateOfOperationFrom) : this.domain.queryObject.dateOfOperationFrom,
            "dateOfOperationTo":   this.domain.queryObject.dateOfOperationTo ? this.dateToFrmtDate(this.domain.queryObject.dateOfOperationTo) : this.domain.queryObject.dateOfOperationTo,
            "dateReleasedFrom":    this.domain.queryObject.dateReleasedFrom ? this.dateToFrmtDate(this.domain.queryObject.dateReleasedFrom) : this.domain.queryObject.dateReleasedFrom,
            "dateReleasedTo":      this.domain.queryObject.dateReleasedTo ? this.dateToFrmtDate(this.domain.queryObject.dateReleasedTo) : this.domain.queryObject.dateReleasedTo,
            "dateCompSchedFrom":   this.domain.queryObject.dateCompSchedFrom ? this.dateToFrmtDate(this.domain.queryObject.dateCompSchedFrom) : this.domain.queryObject.dateCompSchedFrom,
            "dateCompSchedTo":     this.domain.queryObject.dateCompSchedTo ? this.dateToFrmtDate(this.domain.queryObject.dateCompSchedTo) : this.domain.queryObject.dateCompSchedTo,
        };
        this.traceElementStatusQueryService.getTraceElementStatusQueryResult(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMessTraceElementStatusQueryModal").modal("show");
            } else {
                this.domain.clear();
                this.convertDBValueToWOStatusForRecords(data.traceElementStatusList, woStatus);
                this.domain.traceElementStatusGridData = data.traceElementStatusList || [];
                this.domain.currentTraceElementStatusRecordIndex = -1;
                this.$state.go( 'app.traceelementstatus.traceelementstatuslist' );
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }

    openPartNumberFindFormModal() {
        this.findFormLoaded.tipPartNumberFindForm = true;
        this.timeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.partNumber = selectedRows[0].partNumber;
        }
    }

    openWorkOrderFindFormModal() {
        this.findFormLoaded.tipWorkOrderFindForm = true;
        this.timeout(() => {
            angular.element("#WorkOrderFind").modal("show");
            openWorkOrderFindForm(this, null, null);
        }, 0);
    }

    selectWorkOrderFind(selectedListRow) {
        angular.element("#WorkOrderFind").modal("hide");
        if (selectedListRow) {
            this.domain.queryObject.workOrder = selectedListRow.workOrder;
        }
    }

    openOperationFindFormModal(fld) {
        this.findFormLoaded.tipOperationFindForm = true;
        this.timeout(() => {
            this.fldType = fld;
            angular.element("#OperationFind").modal("show");
            let params = {
                "appliesTo": []
            };
            openOperationFindForm(this, params, false);
        }, 0);
    }

    selectOperationFind(selectedListRows) {
        if (selectedListRows && selectedListRows.length > 0) {
            if (this.fldType == "LO") {
                this.domain.queryObject.lastOperation = selectedListRows[0].operationCode;
            } else if (this.fldType == "NO") {
                this.domain.queryObject.nextOperation = selectedListRows[0].operationCode;
            }
        }
    }

    openFactoryFindFormModal() {
        this.findFormLoaded.tipFactoryFindForm = true;
        this.timeout(() => {
            openFactoryFindForm(this);
        }, 0);
    }

    factoryFindFormGridClickOK(selectedRows) {
        angular.element('#factoryQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.factoryCode = selectedRows[0].factoryCode;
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

    openWorkCenterFindFormModal() {
        this.findFormLoaded.tipWorkCenterFind = true;
        this.timeout(() => {
            openWorkCenterFindForm(this);
        }, 0);
    }

    workCenterFindFormGridClickOK(selectedListRow) {
        angular.element('#workCenterQuery').modal('hide');
        if (selectedListRow) {
            this.domain.queryObject.workCenter = selectedListRow.workCenter;
        }
    }

    openPersonApprovalGroupModalScreen() {
        this.findFormLoaded.tipReassigneeFindForm = true;
        this.timeout(() => {
            openPersonApprovalGroupModal(this, "LOGIN_ID", false, false);
        }, 0);
    }

    approvalGroupClickOk(fldData) {
        if (fldData) {
            this.domain.queryObject.operator = fldData;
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
            this.domain.queryObject.priority = selectedRows[0].priorityRating;
        }
    }

    openRouteCodeFindFormModal() {
        this.findFormLoaded.tipRouteCodeFindForm = true;
        this.timeout(() => {
            angular.element("#routeCodeQuery").modal("show");
            openRouteCodeFindForm(this);
        }, 0);
    }

    routeCodeFindFormGridClickOK(selectedListRow) {
        angular.element('#routeCodeQuery').modal('hide');
        if (selectedListRow) {
            this.domain.queryObject.routeTempUsed = selectedListRow.routeCode;
            this.domain.queryObject.routeTempRev = selectedListRow.routeRev;
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.dataChanged && !super.getGoingToState().includes("traceelementstatus") ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningMessTraceElementStatusQueryModal' ).modal( 'show' );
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

export default TraceElementStatusQueryController;
