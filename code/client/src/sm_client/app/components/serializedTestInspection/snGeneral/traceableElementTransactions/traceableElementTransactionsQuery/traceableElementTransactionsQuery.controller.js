// LINT_TAG 75336111AD767A047D130F382E2B257F56490018F94049B1C554FF6300AA81AC
'use strict';
import $log from 'hlog';
import traceableElementTransactionsController from '../traceableElementTransactions.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import { openPersonApprovalGroupModal } from '../../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openRouteCodeFindForm } from '../../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openDefectCodeFindForm } from '../../../../common/defectCodeFindForm/defectCodeFindForm.controller';
import { openNonconformanceFindForm } from '../../../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openWorkShiftFindForm } from '../../../../common/workShiftFindForm/workShiftFindForm.controller';
import { openAssetNumberFindForm } from '../../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import lodash from 'lodash';

class traceableElementTransactionsQueryController extends traceableElementTransactionsController {
    constructor(traceableElementTransactionsQueryService, dataService, $state, traceableelementtransactionsdomain, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain) {
        super('traceableElementTransactionsQuery', dataService, traceableelementtransactionsdomain, traceableElementTransactionsQueryService, $state, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain);

        this.scope = $scope;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.domain = traceableelementtransactionsdomain;
        this.traceableElementTransactionsQueryService = traceableElementTransactionsQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.ncNumberMRUValues = this.dataService.getMRUList("ncNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.findFormLoaded = {};
        var self = this;

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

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
            $log.info("traceableElementTransactionsQuery tip:logout");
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

        if (!this.$state.previousState.name.includes('traceableelementtransactions')) {
            this.initializeVariables();
        }

        // this.domain.setCurrentGridResults(this.domain.internalCustSerialNumRelGridData);
    }

    initializeVariables() {
        this.domain.queryObject.rstatus = "T";
        this.domain.queryObject.serialNumber = "";
        this.domain.queryObject.dateCode = "";
        this.domain.queryObject.lotCode = "";
        this.domain.queryObject.heatCode = "";
        this.domain.queryObject.traceCode = "";
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.workOrder = "";
        this.domain.queryObject.prevWorkOrder = "";
        this.domain.queryObject.workCenter = "";
        this.domain.queryObject.factoryCode = "";
        this.domain.queryObject.locationCode = "";
        this.domain.queryObject.toolNumber = "";
        this.domain.queryObject.sequenceNumber = null;
        this.domain.queryObject.operator = "";
        this.domain.queryObject.queueHours = null;
        this.domain.queryObject.partRevision = "";
        this.domain.queryObject.inspectionPartRevision = "";
        this.domain.queryObject.operationCode = "";
        this.domain.queryObject.stepOrder = null;
        this.domain.queryObject.subStepOrder = null;
        this.domain.queryObject.inspection = undefined;
        this.domain.queryObject.manuf = undefined;
        this.domain.queryObject.osp = undefined;
        this.domain.queryObject.nextOperationCode = "";
        this.domain.queryObject.nextOperationStepOrder = null;
        this.domain.queryObject.nextOperationSubStepOrder = null;
        this.domain.queryObject.dateOfOperationFrom = null;
        this.domain.queryObject.dateOfOperationTo = null;
        this.domain.queryObject.ncNumber = "";
        this.domain.queryObject.operatorResponsible = "";
        this.domain.queryObject.defectCode = "";
        this.domain.queryObject.referenceDesignator = "";
        this.domain.queryObject.defectQuantity = null;
        this.domain.queryObject.component = "";
        this.domain.queryObject.supplier = "";
        this.domain.queryObject.siteCode = "";
        this.domain.queryObject.project = "";
        this.domain.queryObject.routingTempUsed = "";
        this.domain.queryObject.routingTempRev = null;
        this.domain.queryObject.planner = "";
        this.domain.queryObject.dateReleasedFrom = null;
        this.domain.queryObject.dateReleasedTo = null;
        this.domain.queryObject.dateCompletionScheduledFrom = null;
        this.domain.queryObject.dateCompletionScheduledTo = null;
        this.domain.queryObject.workOrderStatus = "";
        this.domain.queryObject.priority = "";
        this.domain.queryObject.workShift = "";
        this.domain.queryObject.groupNumber = "";
        this.domain.queryObject.engineering = undefined;
        this.domain.queryObject.phantom = undefined;
        this.domain.queryObject.manufacturing = undefined;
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
        if (this.domain.queryObject.ncNumber) {
            this.dataService.addMRUEntry('ncNumberMRU', this.domain.queryObject.ncNumber);
        }
        if (this.domain.queryObject.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.domain.queryObject.supplier);
        }
        if (this.domain.queryObject.prevWorkOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.queryObject.prevWorkOrder);
        }
        if (this.domain.queryObject.component) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryObject.component);
        }
        let params = {
            "businessUnit":                this.userData.businessUnit,
            "rStatus":                     this.domain.queryObject.rstatus == "T" ? "A" : "I",
            "serialNumber":                this.domain.queryObject.serialNumber,
            "dateCode":                    this.domain.queryObject.dateCode,
            "lotCode":                     this.domain.queryObject.lotCode,
            "heatCode":                    this.domain.queryObject.heatCode,
            "traceCode":                   this.domain.queryObject.traceCode,
            "partNumber":                  this.domain.queryObject.partNumber,
            "workOrder":                   this.domain.queryObject.workOrder,
            "prevWorkOrder":               this.domain.queryObject.prevWorkOrder,
            "workCenter":                  this.domain.queryObject.workCenter,
            "factoryCode":                 this.domain.queryObject.factoryCode,
            "locationCode":                this.domain.queryObject.locationCode,
            "toolNumber":                  this.domain.queryObject.toolNumber,
            "sequenceNumber":              this.domain.queryObject.sequenceNumber,
            "operator":                    this.domain.queryObject.operator,
            "queueHours":                  this.domain.queryObject.queueHours,
            "partRevision":                this.domain.queryObject.partRevision,
            "inspectionPartRevision":      this.domain.queryObject.inspectionPartRevision,
            "operationCode":               this.domain.queryObject.operationCode,
            "stepOrder":                   this.domain.queryObject.stepOrder,
            "subStepOrder":                this.domain.queryObject.subStepOrder,
            "engineering":                 this.domain.queryObject.engineering == true ? "T" : (this.domain.queryObject.engineering == false) ? "F" : undefined,
            "manufacturing":               this.domain.queryObject.manufacturing == true ? "T" : (this.domain.queryObject.manufacturing == false) ? "F" : undefined,
            "phantom":                     this.domain.queryObject.phantom == true ? "T" : (this.domain.queryObject.phantom == false) ? "F" : undefined,
            "inspection":                  this.domain.queryObject.inspection == true ? "T" : (this.domain.queryObject.inspection == false) ? "F" : undefined,
            "manuf":                       this.domain.queryObject.manuf == true ? "T" : (this.domain.queryObject.manuf == false) ? "F" : undefined,
            "osp":                         this.domain.queryObject.osp == true ? "T" : (this.domain.queryObject.osp == false) ? "F" : undefined,
            "nextOperationCode":           this.domain.queryObject.nextOperationCode,
            "nextOperationStepOrder":      this.domain.queryObject.nextOperationStepOrder,
            "nextOperationSubStepOrder":   this.domain.queryObject.nextOperationSubStepOrder,
            "dateOfOperationFrom":         this.domain.queryObject.dateOfOperationFrom ? this.dateToFrmtDate(this.domain.queryObject.dateOfOperationFrom) : this.domain.queryObject.dateOfOperationFrom,
            "dateOfOperationTo":           this.domain.queryObject.dateOfOperationTo ? this.dateToFrmtDate(this.domain.queryObject.dateOfOperationTo) : this.domain.queryObject.dateOfOperationTo,
            "ncNumber":                    this.domain.queryObject.ncNumber,
            "operatorResponsible":         this.domain.queryObject.operatorResponsible,
            "defectCode":                  this.domain.queryObject.defectCode,
            "referenceDesignator":         this.domain.queryObject.referenceDesignator,
            "defectQuantity":              this.domain.queryObject.defectQuantity,
            "component":                   this.domain.queryObject.component,
            "supplier":                    this.domain.queryObject.supplier,
            "siteCode":                    this.domain.queryObject.siteCode,
            "project":                     this.domain.queryObject.project,
            "routingTempUsed":             this.domain.queryObject.routingTempUsed,
            "routingTempRev":              this.domain.queryObject.routingTempRev,
            "planner":                     this.domain.queryObject.planner,
            "dateReleasedFrom":            this.domain.queryObject.dateReleasedFrom ? this.dateToFrmtDate(this.domain.queryObject.dateReleasedFrom) : this.domain.queryObject.dateReleasedFrom,
            "dateReleasedTo":              this.domain.queryObject.dateReleasedTo ? this.dateToFrmtDate(this.domain.queryObject.dateReleasedTo) : this.domain.queryObject.dateReleasedTo,
            "dateCompletionScheduledFrom": this.domain.queryObject.dateCompletionScheduledFrom ? this.dateToFrmtDate(this.domain.queryObject.dateCompletionScheduledFrom) : this.domain.queryObject.dateCompletionScheduledFrom,
            "dateCompletionScheduledTo":   this.domain.queryObject.dateCompletionScheduledTo ? this.dateToFrmtDate(this.domain.queryObject.dateCompletionScheduledTo) : this.domain.queryObject.dateCompletionScheduledTo,
            "workOrderStatus":             this.domain.queryObject.workOrderStatus,
            "priority":                    this.domain.queryObject.priority,
            "workShift":                   this.domain.queryObject.workShift,
            "groupNumber":                 this.domain.queryObject.groupNumber
        };
        this.traceableElementTransactionsQueryService.getTraceElemTransactionsQueryResult(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMessTraceEleTransactQueryModal").modal("show");
            } else {
                this.domain.clear();
                this.domain.gridSettings = {};
                this.convertDBValueToWOStatusForRecords(data.traceElementTransactionsList, workOrderStatus);
                this.domain.traceElementTransactionsListFromDb = data.traceElementTransactionsList || [];
                this.domain.selectedGridRow = null;
                this.domain.transDataGridResults = null;
                this.domain.saveDataDisable = true;
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.dataChanged = false;
                this.$state.go( 'app.traceableelementtransactions.traceableelementtransactionslist' );
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }

    openPartNumberFindFormModal(fldName) {
        this.findFormLoaded.tipPartNumberFindForm = true;
        this.timeout(() => {
            this.fldName = fldName;
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            if (this.fldName == "PN") {
                this.domain.queryObject.partNumber = selectedRows[0].partNumber;
                this.fldName = "";
            } else if ( this.fldName == "COMP") {
                this.domain.queryObject.component = selectedRows[0].partNumber;
                this.fldName = "";
            }
        }
    }

    openWorkOrderFindFormModal(fldName) {
        this.findFormLoaded.tipWorkOrderFindForm = true;
        this.timeout(() => {
            this.fldName = fldName;
            angular.element("#WorkOrderFind").modal("show");
            openWorkOrderFindForm(this, null, null);
        }, 0);
    }

    selectWorkOrderFind(selectedListRow) {
        angular.element("#WorkOrderFind").modal("hide");
        if (selectedListRow) {
            if (this.fldName == "WO") {
                this.domain.queryObject.workOrder = selectedListRow.workOrder;
                this.fldName = "";
                this.workOrderUpdated();
            } else if ( this.fldName == "PWO") {
                this.domain.queryObject.prevWorkOrder = selectedListRow.workOrder;
                this.fldName = "";
            }
        }
    }

    workOrderUpdated () {
        if (this.domain.queryObject.workOrder) {
            let params = {
                "workOrder":    this.domain.queryObject.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getWorkOrder(params).then(result => result.data).then(data => {
                if (!data.message) {
                    this.domain.queryObject.partNumber = data.workOrder.partNumber;
                }
            });
        }
    }

    openOperationFindFormModal(fldName) {
        this.findFormLoaded.tipOperationFindForm = true;
        this.timeout(() => {
            this.fldName = fldName;
            angular.element("#OperationFind").modal("show");
            let params = {
                "appliesTo": []
            };
            openOperationFindForm(this, params, false);
        }, 0);
    }

    selectOperationFind(selectedListRows) {
        if (selectedListRows && selectedListRows.length > 0) {
            if (this.fldName == "OC") {
                this.domain.queryObject.operationCode = selectedListRows[0].operationCode;
                this.fldName = "";
            } else if ( this.fldName == "NOC") {
                this.domain.queryObject.nextOperationCode = selectedListRows[0].operationCode;
                this.fldName = "";
            }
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

    openWorkShiftForm() {
        this.findFormLoaded.tipWorkShiftFindForm = true;
        this.timeout(() => {
            angular.element("#workShiftFind").modal("show");
            openWorkShiftFindForm(this);
        }, 0);
    }

    workShiftFindFormGridClickOK(selectedRows) {
        angular.element('#workShiftFind').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.workShift = selectedRows[0].workShift;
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

    openRouteCodeFindFormModal() {
        this.findFormLoaded.tipRouteCodeFindForm = true;
        this.timeout(() => {
            angular.element("#routeCodeQuery").modal("show");
            openRouteCodeFindForm(this);
        },  0);
    }

    routeCodeFindFormGridClickOK(selectedListRow) {
        angular.element('#routeCodeQuery').modal('hide');
        if (selectedListRow) {
            this.domain.queryObject.routingTempUsed = selectedListRow.routeCode;
            this.domain.queryObject.routingTempRev = selectedListRow.routeRev;
        }
    }

    openSupplierFindFormModal() {
        this.findFormLoaded.tipSupplierFindForm = true;
        this.timeout(() => {
            angular.element("#supplierQuery").modal("show");
            openSupplierFindForm(this);
        }, 0);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        if (supplierRowData) {
            this.domain.queryObject.supplier = supplierRowData.supplierNumber;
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

    openDefectCodeFindFormModal() {
        this.findFormLoaded.tipDefectCodeFindForm = true;
        this.timeout(() => {
            openDefectCodeFindForm(this, null, false);
        }, 0);
    }

    defectCodeFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.defectCode = selectedRows[0].defectCode;
        }
    }

    openAssetNumberFindForm() {
        this.findFormLoaded.tipAssetNumberFindForm = true;
        this.timeout(() => {
            angular.element('#assetNumberQuery').modal('show');
            openAssetNumberFindForm(this);
        }, 0);
    }

    assetNumberFindFormGridClickOK(rows) {
        angular.element('#assetNumberQuery').modal('hide');
        this.domain.queryObject.toolNumber = rows[0].toolNum;
    }

    openNonconformanceFindFormModal() {
        this.findFormLoaded.tipNonconformanceFindForm = true;
        this.timeout(() => {
            angular.element("#nonconformanceQuery").modal("show");
            openNonconformanceFindForm(this);
        }, 0);
    }

    nonconformanceFindFormGridClickOK(selectedListRow) {
        if (selectedListRow && selectedListRow.ncnumber) {
            this.domain.queryObject.ncNumber = selectedListRow.ncnumber;
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.queryObject && this.domain.queryObject.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.queryObject.supplier
            };
            this.traceableElementTransactionsQueryService.validateSupplier(params).then(data => {
                this.domain.siteCodeList = data.siteCodeList || [];
                this.domain.queryObject.siteCode = "";
                if (this.domain.siteCodeList && this.domain.queryObject.siteCode && this.domain.siteCodeList.indexOf(this.domain.queryObject.siteCode) < 0) {
                    this.domain.queryObject.siteCode = "";
                }
            });
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.selectedGridRow) {
                    if (this.domain.dataChanged && !super.getGoingToState().includes("traceableelementtransactions") ) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#warningMessTraceEleTransactQueryModal' ).modal( 'show' );
                    }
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

export default traceableElementTransactionsQueryController;
