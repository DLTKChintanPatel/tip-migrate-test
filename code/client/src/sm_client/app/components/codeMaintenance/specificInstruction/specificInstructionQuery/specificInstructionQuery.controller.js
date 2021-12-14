// LINT_TAG D0C3549F19653F42FD8A0C79E86A413B3112A1F9F8ACB8236F5D8615DA0DF461
'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import lodash from 'lodash';

class SpecificInstructionQueryController extends SpecificInstructionController {
    constructor(specificInstructionQueryService, dataService, $state, specificInstructionDomain, $stateParams, $q, $scope, $location, $timeout, mdManufacturingPlanDomain, messageDialogBoxService) {
        super('specificinstructionquery', dataService, specificInstructionDomain, specificInstructionQueryService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService);
        super.activate();
        this.specificInstructionQueryService = specificInstructionQueryService;
        this.dataService = dataService;
        this.domain = specificInstructionDomain;
        this.domain.saveDataDisable = true;
        // this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.isCopyHeaderDisable = true;
        this.domain.reactivateDisable = true;
        this.domain.auditTrailDisable = true;
        this.domain.isCreatingNewSpecificInstruction = false;
        this.vari = this.dataService.returnLanguage();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "specificInstructionList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        if (this.isInMfgPlanSpecificInstruction()) {
            if (!this.$state.previousState.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions")) {
                this.domain.clearDomain();
            }
        } else if (!this.$state.previousState.name.includes("app.codemaintenance.specificinstruction")) {
            this.domain.clearDomain();
        }

        this.initializeVariables();
        if ( $stateParams.operationCode) {
            this.specificInstructionQuery.operationCode = $stateParams.operationCode;
            this.domain.operationCodeToUse = $stateParams.operationCode;
            this.performQuery(true);
        } else {
            this.domain.operationCodeToUse = null;
        }

        this.setCurrentOpFilter(false);

        this.domain.createNewDisable = !this.canCreateSpecificInstruction();

        $scope.$on( 'MANUFACTURING_PLAN_RECORD_CHANGED', function ( event, args ) {
            self.domain.clearDomain();
            self.getOperationStepsOfRoutingUnderMFGPlan();
        });

        $scope.$on( 'OPERATION_STEP_SELECTION_CHANGED', function ( event, args ) {
            self.broadCastToRefreshSpecList();
        });

        $scope.$on('CREATE_SPECIFIC_INSTRUCTION', () => {
            self.domain.createNewRecord = true;
            $state.go(self.urlNavigateToDetails);
        });

        $scope.$on( 'CURRENT_OPERATION_SWITCH_TOGGLED', function ( event, args ) {
            if (self.domain.showCurrentOperationSelected == false) {
                self.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist");
            }
        });
    }

    initializeVariables() {
        this.specificInstructionQuery = {
            "activeRecords": true
        };
        this.domain.usingChildren = false;
    }

    clear() {
        this.initializeVariables();
    }

    operationCodeSet() {

    }

    canCreateSpecificInstruction() {
        return !(
            this.domain.accessType != 'E' ||
            lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.RStatus', 'A') == 'I' ||
            (this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW') ||
            (this.isFromMfgPlan && (!this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E')) ||
            (this.isFromMfgPlan && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
        );
    }

    performQuery(fromOperationScreen) {
        if (this.specificInstructionQuery.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.specificInstructionQuery.workOrder);
        }
        if (this.specificInstructionQuery.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.specificInstructionQuery.partNumber);
        }
        let params = {
            "operationCode": this.specificInstructionQuery.operationCode,
            "stepOrder":     this.specificInstructionQuery.stepOrder,
            "subStepOrder":  this.specificInstructionQuery.subStepOrder,
            "partNumber":    this.specificInstructionQuery.partNumber,
            "partRevision":  this.specificInstructionQuery.partRevision,
            "workOrder":     this.specificInstructionQuery.workOrder,
            "routeCode":     this.specificInstructionQuery.routeCode,
            "routeNumber":   this.specificInstructionQuery.routeNumber,
            "rStatus":       this.specificInstructionQuery.activeRecords == true ? "A" : (this.specificInstructionQuery.activeRecords == false ? "I" : this.specificInstructionQuery.activeRecords),
            "businessUnit":  this.userData.businessUnit,
            "planNumber":    this.specificInstructionQuery.planNumber,
            "queryLbu":      this.domain.usingChildren
        };

        this.specificInstructionQueryService.getSpecificInstructionQueryResult(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#specificInstructionQueryWarningModal").modal("show");
            } else {
                this.domain.isListCreatedOutsideOfPlan = true;
                if (data.specificInstructionList) {
                    this.domain.specificInstructionGridData = data.specificInstructionList;
                    this.domain.currentRecordIndex = 0;
                } else {
                    this.domain.specificInstructionGridData = [];
                }
                this.domain.activeRecords = this.specificInstructionQuery.activeRecords;
                this.domain.firstLoad = true;
                if (this.domain.specificInstructionGridData.length == 1) {
                    this.domain.currentSelectedSpecificInstructionRecord = this.domain.specificInstructionGridData[0];
                    if (this.isInMfgPlanSpecificInstruction()) {
                        this.state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails');
                    } else {
                        this.state.go('app.codemaintenance.specificinstruction.specificinstructiondetails');
                    }
                } else if (this.domain.specificInstructionGridData.length > 1 || (this.domain.specificInstructionGridData.length == 0 && !fromOperationScreen)) {
                    if (this.domain.specificInstructionGridData.length > 1) {
                        this.setRecord(this.domain.specificInstructionGridData[0]);
                    }
                    if (this.isInMfgPlanSpecificInstruction()) {
                        this.state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist');
                    } else {
                        this.state.go('app.codemaintenance.specificinstruction.specificinstructionlist');
                    }
                } else if (this.domain.specificInstructionGridData.length == 0 && fromOperationScreen) {
                    let stateParams = {
                        "invokeCreateNew": true,
                        "initialValues":   {
                            "operationCode": this.specificInstructionQuery.operationCode
                        }
                    };
                    if (this.isInMfgPlanSpecificInstruction()) {
                        this.state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails');
                    } else {
                        this.state.go('app.codemaintenance.specificinstruction.specificinstructiondetails');
                    }
                }
            }
        });
    }

    openPartNumber() {
        openPartNumberFindForm(this);
    }

    partNumberFindFormGridClickOK(partNumberSelectedRows) {
        angular.element("#partNumberQuery").modal("hide");
        if (partNumberSelectedRows.length > 0) {
            this.specificInstructionQuery.partNumber = partNumberSelectedRows[0].partNumber;
        }
    }

    openRouteCodeFindForm() {
        angular.element('#routeCodeQuery').modal('show');
        openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(routeCode) {
        angular.element('#routeCodeQuery').modal('hide');
        this.specificInstructionQuery.routeCode = routeCode.routeCode;
    }

    openOperationFindForm() {
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_ROUTING" );
        angular.element("#OperationFind").modal("show");
        openOperationFindForm( this, findFormParams );
    }

    selectOperationFind(selectRow) {
        angular.element("#OperationFind").modal("hide");
        this.specificInstructionQuery.operationCode = selectRow[0].operationCode;
    }

    openWorkOrderFindForm () {
        angular.element("#WorkOrderFind").modal("show");
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind ( selectedRow ) {
        angular.element("#WorkOrderFind").modal("hide");
        this.specificInstructionQuery.workOrder = selectedRow.workOrder;
    }
}
export default SpecificInstructionQueryController;
