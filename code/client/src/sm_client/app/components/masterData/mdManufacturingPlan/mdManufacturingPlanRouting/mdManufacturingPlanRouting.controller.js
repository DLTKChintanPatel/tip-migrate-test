// LINT_TAG 78E96BB2EC210EFC2CEB1521AD7FCAE9884E552A64820F381948D545BFF8B4B7
'use strict';
import MdManufacturingPlanController from '../mdManufacturingPlan.controller';
import GridController, { getGridInstance } from '../../../grid/grid.controller';
import $log from 'hlog';
import { openMassUpdateWorkOrder } from '../../mdRouting/mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import lodash from 'lodash';

class MdManufacturingPlanRoutingController extends MdManufacturingPlanController {
    constructor ( name, dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, mdManufacturingPlanRoutingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super( name, dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.mdManufacturingPlanRoutingService = mdManufacturingPlanRoutingService;
        this.continueModelGen = [];
        this.selectRouteStepsGridContainer = "selectRouteStepsGridContainer";
        var self = this;
        this.domain.routeScreenReadOnly = false;
        if ( this.userData.menuAccessMap.MDfrmRouting953.accessType == "V" || !this.userData.menuAccessMap.MDfrmRouting953 ||
                !this.domain.ifMfgPlanLatest() || this.planAccessType != 'E') {
            this.domain.routeScreenReadOnly = true;
            if ( !this.userData.menuAccessMap.MDfrmRouting953 ) {
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_ROUTING;
                this.$state.go( 'error', { "data": this.warningMessage } );
            }
        }

        if (this.domain.displayDetail == null) {
            this.domain.displayDetail = false;
        }

        if (!this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            if (this.name == "mdManufacturingPlanRouting") {
                this.domain.routeCodeDataLoaded = false;
                this.getManufacturingPlanRouteCodeData();
                this.domain.findRoutingStart = false;
            }
            this.domain.routeScreenReadOnly = this.domain.routeScreenReadOnly || this.domain.currentSelectedRecord.planApprovalStatus != "NEW"
            || this.domain.currentSelectedRecord.rStatus == 'I';
        } else {
            this.domain.routeScreenReadOnly = true;
        }

        this.isBUOracleERPIntegrated = this.getBUIntegratedInterfaceInfo("ORACLE");

        if ($state.previousState.name != "app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting") {
            this.getSfeSetup();
        }

        $scope.$on( 'MANUFACTURING_PLAN_RECORD_CHANGED', ( event, arg ) => {
            this.getManufacturingPlanRouteCodeData();
            this.domain.findRoutingStart = false;
            this.domain.routeScreenReadOnly = this.userData.menuAccessMap.MDfrmRouting953.accessType == "V" || !this.userData.menuAccessMap.MDfrmRouting953;
            this.domain.routeScreenReadOnly = this.domain.routeScreenReadOnly || this.domain.currentSelectedRecord.planApprovalStatus != "NEW"
            || this.domain.currentSelectedRecord.rStatus == 'I';
            this.domain.routeScreenReadOnly = this.domain.routeScreenReadOnly || this.planAccessType != 'E' || !this.domain.ifMfgPlanLatest();
        } );

        $scope.$on("MASS_UPDATE_WORK_ORDER", () => {
            if (this.name == this.domain.currentScreenName && this.domain.currentSelectedRecord.planApprovalStatus != "NEW") {
                this.messageDialogBoxService.show(this.getVariMessage("DO_YOU_WANT_TO_SEARCH_FOR_AND_UPDATE_ANY_RELATED_OPEN_WORK_ORDERS_TO_INCORPORATE_THIS_CHANGE"),
                    this.enums.MESSAGE_DIALOG_BOX.YESNO).then(resp => {
                    if (resp == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.openMassUpdate();
                    }
                });
            }
            if (this.domain.fromRemoveRouting) {
                this.domain.routingData = {};
                this.domain.fromRemoveRouting = false;
            }
        });
        this.selectFirstRouteHistory = false;
    }

    getManufacturingPlanRouteCodeData() {
        let params = {
            "planNumber":   this.domain.currentSelectedRecord.planNumber,
            "planRevision": this.domain.currentSelectedRecord.planRevision,
            "businessUnit": this.userData.businessUnit
        };
        if (params.planNumber && params.planRevision && params.businessUnit) {
            this.dataService.getManufacturingPlanRouteCode(params).then(data=> {
                console.log(data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (!data.data) {
                        data.data = {};
                    }
                    this.domain.clonedRoutingData = angular.copy(data.data);
                    this.domain.routingData = data.data;
                    if (this.domain.routingData.gRouteCode) {
                        this.loadRoutingOperationsData(this.domain.routingData.gRouteCode);
                    } else {
                        this.domain.routingData.gRouteCode = {};
                        this.domain.routingData.operationSteps = [];
                        this.domain.mfgPlanReportOpStepGridData = [];
                        this.domain.clonedRoutingData = angular.copy(this.domain.routingData);
                        this.scope.$broadcast('ROUTING_CHANGED');
                    }
                }
            });
        }
    }

    getRouteCodeData(routeData, limitOpMethods) {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "alternate":         routeData.alternate,
            "routingSequenceId": routeData.routingSequenceId,
            "routeRev":          routeData.routeRev,
            "routeNumber":       routeData.routeNumber,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "mrpRouteRev":       routeData.mrpRouteRev,
            "rStatus":           "A"
        };
        if (limitOpMethods) {
            params.launchExternalTypeList = this.domain.alwEditRouteInspStepOnly ? this.domain.allowedOpMethods : null;
        }
        return this.dataService.getRoutingData(params)
            .then(data => {
                $log.info('routingList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalRoutingWarningModal').modal('show');
                } else {
                    return data.data;
                }
            });
    }

    navigateToRouteTab() {
        this.$state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingroute');
    }

    getSfeSetup() {
        return this.getSfePwadmin(this.messageDialogBoxService)
            .then(data => {
                if (this.isNullOrEmptyString(data.message)) {
                    this.domain.sfeSetup = data.sfePwAdmin;
                    this.domain.alwEditRouteInspStepOnly = lodash.get(this.domain, "sfeSetup.alwEditRouteInspStepOnly", "F") == "T";
                }
            });
    }

    allowCreate() {
        let result = true;
        if (this.domain.routeRecordEdited == true
            || !this.objectIsEmpty(this.domain.routingData.gRouteCode)
            || this.domain.routeScreenReadOnly
            || this.domain.findRoutingStart
            || this.domain.currentSelectedRecord.planApprovalStatus != 'NEW'
        ) {
            result = false;
        }
        return result;
    }

    createRouting() {
        this.domain.routingData = {};
        this.domain.newRouteRecord = true;
        this.domain.displayDetail = true;
        this.domain.routingData.gRouteCode = {
            "routeRev":           1,
            "whoModified":        this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "workOrder":          "N/A",
            "supersedePrev":      "F",
            "routingSequenceId":  0,
            "routeType":          "S",
            "routeReleased":      "T",
            "routeNumber":        1,
            "planNumber":         this.domain.currentSelectedRecord.planNumber,
            "planRevision":       this.domain.currentSelectedRecord.planRevision,
            "planApprovalStatus": "NEW"
        };

        this.scope.$broadcast('ROUTING_CREATE');
    }

    requestSave() {
        if (this.domain.newRouteRecord) {
            this.saveRouting();
        } else {
            this.warningMessage = this.vari[0].APPLY_SESSION_CHANGES;
            this.continueModelGen = this.saveRouting;
            angular.element('#yesRoutingWarningModal').modal('show');
        }
    }

    modelYes() {
        this.continueModelGen();
    }

    saveRouting() {
        this.scope.$broadcast('ROUTING_SAVE');
    }

    cancelRouting() {
        this.domain.routeRecordEdited = false;
        this.domain.newRouteRecord = false;
        this.domain.routingData = angular.copy(this.domain.clonedRoutingData);
        this.scope.$broadcast('ROUTING_CHANGED');
    }

    canAudit() {
        return !this.domain.routeRecordEdited && !this.objectIsEmpty(this.domain.routingData) && !this.objectIsEmpty(this.domain.routingData.gRouteCode) && this.domain.currentSelectedRecord.planApprovalStatus == 'NEW';
    }

    openAuditHistory() {
        this.historyRouteCodeGridData = [];
        this.historyRouteCodeGridContainer = 'historyRouteCodeGridContainer';
        this.historyRouteCodeGridConfig = this.getHistoryRouteCodeGridConfig(this);

        this.historyOpStepsGridData = [];
        this.historyOpStepsGridContainer = 'historyOpStepsGridContainer';
        this.historyOpStepsGridConfig = this.getHistoryOpStepsGridConfig(this);
        const routeData = this.domain.routingData.gRouteCode;
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "alternate":         routeData.alternate,
            "routingSequenceId": routeData.routingSequenceId,
            "routingNumber":     routeData.routeNumber,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "mrpRouteRev":       routeData.mrpRouteRev

        };
        this.dataService.getRoutingAuditList(params)
            .then(data => {
                $log.info('routingList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalRoutingWarningModal').modal('show');
                } else {
                    this.selectFirstRouteHistory = true;
                    let historyGrid = getGridInstance(this.historyRouteCodeGridContainer);
                    if (historyGrid) {
                        historyGrid.deselectAll();
                    }
                    this.historyRouteCodeGridData = data.data.routeCodeList;
                    angular.element('#mfgRouteAuditModal').modal('show');
                }
            });
    }

    getHistoryRouteCodeGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getHistoryRouteCodeColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 || this.selectFirstRouteHistory) {
                this.selectFirstRouteHistory = false;
                e.component.selectRowsByIndexes(0);
            }
            self.setVisibility(self.historyRouteCodeGridContainer, 'routeReleased', !self.isBUOracleERPIntegrated);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 0) {
                this.getRouteCodeAuditData(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    getHistoryOpStepsGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getHistoryOpStepsColumns(this.vari[0]);
        gridConfig.columnMinWidth = 100;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    getRouteCodeAuditData(routeData) {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "routeRev":          routeData.routeRev,
            "alternate":         routeData.alternate,
            "rStatus":           routeData.rStatus,
            "routingSequenceId": routeData.routingSequenceId,
            "routeNumber":       routeData.routeNumber,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "mrpRouteRev":       routeData.mrpRouteRev
        };
        this.dataService.getRoutingData(params)
            .then(data => {
                $log.info('routingList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalRoutingWarningModal').modal('show');
                } else {
                    this.historyOpStepsGridData = data.data.operationSteps;
                }
            });
    }

    getHistoryRouteCodeColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'routeCode',
            "caption":   lang.ROUTE_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'routeDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'routeRev',
            "caption":   lang.ROUTING_REVISION
        },
        {
            "alignment": 'center',
            "dataField": 'routeReleased',
            "caption":   lang.ROUTING_RELEASED
        },
        {
            "alignment": 'center',
            "dataField": 'mrpRouteRev',
            "caption":   lang.MPR_REVISION
        },
        {
            "alignment": 'center',
            "dataField": 'routeType',
            "caption":   lang.ROUTING_TYPE
        },
        {
            "alignment": 'center',
            "dataField": 'alternate',
            "caption":   lang.ALTERNATE
        },
        {
            "alignment": 'center',
            "dataField": 'hostOrganization',
            "caption":   lang.HOST_ORG
        },
        {
            "alignment": 'center',
            "dataField": 'routingSequenceId',
            "caption":   lang.ROUTE_SEQ_ID
        },
        {
            "alignment": 'center',
            "dataField": 'origRouteCode',
            "caption":   lang.ORIGINAL_ROUTE_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'supersedePrev',
            "caption":   lang.SUPERSEDE_PREVIOUS_REVISIONS
        },
        {
            "alignment": 'center',
            "dataField": 'ncnumber',
            "caption":   lang.NC_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'ncsn',
            "caption":   lang.NCSN
        },
        {
            "alignment": 'center',
            "dataField": 'ncLetter',
            "caption":   lang.NC_LETTER
        },
        {
            "alignment": 'center',
            "dataField": 'lineNumber',
            "caption":   lang.LINE_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'dateModified',
            "caption":   lang.DATE_REVISED
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        ];
        return columns;
    }

    getHistoryOpStepsColumns(lang) {
        let columns = [ {
            "alignment":    'center',
            "dataField":    'stepOrder',
            "caption":      lang.STEP_ORDER,
            "allowEditing": true
        },
        {
            "alignment":    'center',
            "dataField":    'stepOrderDesc',
            "caption":      lang.STEP_ORDER_DESCRIPTION,
            "allowEditing": true
        },
        {
            "alignment":    'center',
            "dataField":    'stepOrderSub',
            "caption":      lang.SUB_STEP_ORDER,
            "allowEditing": true
        },
        {
            "alignment":    'center',
            "dataField":    'operationCode',
            "caption":      lang.OPERATION_CODE,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'launchExternalType',
            "caption":      lang.OPERATION_METHOD,
            "allowEditing": false
        },
        {
            "alignment":          'center',
            "dataField":          'opControlInspection',
            "caption":            lang.INSPECTION,
            "dataType":           'boolean',
            "allowEditing":       false,
            "calculateCellValue": function (data) {
                let cellvalue = data.opControlInspection == 'T';
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'opControlManufacturing',
            "caption":            lang.MANUFACTURING,
            "dataType":           'boolean',
            "allowEditing":       false,
            "calculateCellValue": function (data) {
                let cellvalue = data.opControlManufacturing == 'T';
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'opControlOsp',
            "caption":            lang.OSP,
            "dataType":           'boolean',
            "allowEditing":       false,
            "calculateCellValue": function (data) {
                let cellvalue = data.opControlOsp == 'T';
                return cellvalue;
            },
        },
        {
            "alignment":    'center',
            "dataField":    'deptCode',
            "caption":      lang.DEPARTMENT_CODE,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'workCenter',
            "caption":      lang.WORK_CENTER,
            "allowEditing": false
        },
        {
            "alignment":          'center',
            "dataField":          'reworkStep',
            "caption":            lang.REWORK_STEP,
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                return (data.reworkStep == 'T');
            },
        },
        {
            "alignment":    'center',
            "dataField":    'reworkType',
            "caption":      lang.REWORK_TYPE,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'operationHours',
            "caption":      lang.OPERATION_HOURS,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'altOperation',
            "caption":      lang.ALTERNATE_OPERATION,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'priorityOverrideType',
            "caption":      lang.PRIORITY_OVERRIDE_TYPE,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'opcodeRevision',
            "caption":      lang.OPERATION_CODE_REVISION,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'fromHost',
            "caption":            lang.FROM_HOST,
            "dataType":           'boolean',
            "allowEditing":       false,
            "cssClass":           'readonly',
            "calculateCellValue": function (data) {
                return (data.fromHost == 'T');
            },
        },
        {
            "alignment":    'center',
            "dataField":    'hostMrpType',
            "caption":      lang.HOST_MRP_TYPE,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostOrganization',
            "caption":      lang.HOST_ORG,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostLastImportDate',
            "caption":      lang.HOST_IMPORT_DATE,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'routeNumber',
            "caption":      lang.ROUTING_NUMBER,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'routingSequenceId',
            "caption":      lang.ROUTE_SEQ_ID,
            "allowEditing": false
        },
        ];
        return columns;
    }

    // plan related functionalities

    allowUpdatingRoute() {
        return !this.domain.findRoutingStart && !this.domain.routeScreenReadOnly && !this.objectIsEmpty(this.domain.routingData.gRouteCode)
        && this.domain.routingData.gRouteCode.planApprovalStatus == 'NEW';
    }

    canSaveOrCancel() {
        return this.domain.routeRecordEdited && this.domain.currentSelectedRecord.planApprovalStatus == 'NEW' && this.isCurrentScreenRouteCodeSubTab();
    }

    isCurrentScreenRouteCodeSubTab() {
        return this.$state.current.name.includes('app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingroute');
    }

    canFindRouting() {
        return !this.domain.routeScreenReadOnly
            && !this.domain.routeRecordEdited
            && (this.objectIsEmpty(this.domain.routingData.gRouteCode) ? true : (this.domain.routingData.gRouteCode.planNumber ?
                (this.domain.routingData.gRouteCode.planNumber != this.domain.currentSelectedRecord.planNumber
                    || this.domain.routingData.gRouteCode.planRevision != this.domain.currentSelectedRecord.planRevision) : true))
            && this.domain.currentSelectedRecord.planApprovalStatus == 'NEW';
    }

    canCopyPlan() {
        return !this.domain.routeScreenReadOnly && !this.domain.findRoutingStart
            && !this.objectIsEmpty(this.domain.routingData.gRouteCode)
            && this.domain.routingData.gRouteCode.planNumber == this.domain.currentSelectedRecord.planNumber
            && this.domain.routingData.gRouteCode.planRevision == this.domain.currentSelectedRecord.planRevision
            && this.domain.currentSelectedRecord.planApprovalStatus == 'NEW';
    }

    openMassUpdate() {
        openMassUpdateWorkOrder(this, this.domain.oldRouteCode, this.domain.routingData.gRouteCode.routeRev);
    }

    findRouting() {
        angular.element("#routeCodeQuery").modal('show');
        this.fromCopyPlan = false;
        openRouteCodeFindForm(this, false, true, null);
    }

    copyPlanClick() {
        this.messageDialogBoxService.show("SELECT_COPY_OP_STEP_REL", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                angular.element("#routeCodeQuery").modal('show');
                this.fromCopyPlan = true;
                this.currentSelectedIndex = null;
                this.defaultSelectAll = true;
                this.launchExternalTypeList = this.domain.alwEditRouteInspStepOnly ? this.domain.allowedOpMethods : null;
                openRouteCodeFindForm(this, false, true);
            }
        });
    }

    routeCodeFindFormGridClickOK(routeCode) {
        if (this.objectIsEmpty(routeCode)) {
            return;
        }
        this.getRouteCodeData(routeCode, this.fromCopyPlan).then(data => {
            if (data) {
                if (this.fromCopyPlan) {
                    this.initSelectRouteStepModal(data);
                } else {
                    this.domain.findRoutingStart = true;
                    this.domain.displayDetail = true;
                    this.domain.routingData.gRouteCode = data.routeCode;
                    this.domain.routingData.gRouteCode.partNumber = routeCode.partNumber;
                    this.domain.routingData.gRouteCode.partRevision = routeCode.partRevision;
                    this.domain.routingData.operationSteps = data.operationSteps;
                    this.scope.$broadcast('ROUTING_CHANGED');
                }
            }
        });
    }

    loadRoutingOperationsData(routeCode) {
        if (!this.objectIsEmpty(routeCode)) {
            this.getRouteCodeData(routeCode).then(data => {
                if (data) {
                    this.domain.routingData.operationSteps = data.operationSteps;
                    this.domain.mfgPlanReportOpStepGridData = angular.copy(this.domain.routingData.operationSteps);
                    this.domain.clonedRoutingData = angular.copy(this.domain.routingData);
                    this.scope.$broadcast('ROUTING_CHANGED');
                }
            });
        }
    }

    canAddToPlan() {
        return this.domain.findRoutingStart == true && !this.objectIsEmpty(this.domain.routingData.gRouteCode) && this.domain.currentSelectedRecord.planApprovalStatus == 'NEW';
    }

    addToPlanClick() {
        this.warningMessage = this.vari[0].WOULD_YOU_LIKE_TO_APPLY_THIS_ROUTING_TO_THE_CURRENTLY_SELECTED_MANUFACTURING_PLAN;
        this.continueModelGen = this.addToPlan;
        angular.element('#yesRoutingWarningModal').modal('show');
    }

    warnMismatchPlanNumber() {
        if ((this.domain.currentSelectedRecord && this.domain.routingData.gRouteCode && this.domain.routingData.gRouteCode.planNumber > 0)
        && (this.domain.currentSelectedRecord.planNumber != this.domain.routingData.gRouteCode.planNumber)) {
            let warnMessage = this.vari[0].ADD_A_ROUTING_AND_ASSOCIATED_INSTRUCTION_FROM_A_DIFFERENT_PART_NUMBER_AND_OR_PART_REVISION;
            warnMessage = warnMessage.replace('%1%', this.domain.routingData.gRouteCode.partNumber);
            return this.showWarningMessage(warnMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    return true;
                } else {
                    return false;
                }
            });
        } else {
            return new Promise((resolve, error) => {
                resolve(true);
            });
        }
    }

    warnMismatchAlternate() {
        let responsePromise = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.NO);
        const planAlternate = lodash.get(this, 'domain.currentSelectedRecord.alternate', null);
        const routeAlternate = lodash.get(this, 'domain.routingData.gRouteCode.alternate', null);
        if (this.isNullOrEmptyString(routeAlternate)) {
            responsePromise = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.NO);
        } else if (planAlternate != routeAlternate) {
            let message = this.getVariMessage("THE_ROUTING_ALTERNATE_VALUE_1_DOES_NOT_MATCH_THE_MANUFACTURING_PLAN_ALTERNATE_VALUE_2_UPDATE");
            message = message.replace('%1%', routeAlternate);
            message = message.replace('%2%', planAlternate);
            responsePromise = this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO);
        }
        return responsePromise;
    }

    addToPlan() {
        this.warnMismatchPlanNumber()
            .then(res => res ? this.warnMismatchAlternate() : this.enums.MESSAGE_DIALOG_BOX.CANCEL)
            .then(res => {
                if (res != this.enums.MESSAGE_DIALOG_BOX.CANCEL) {
                    let params = {
                        "planNumber":             this.domain.currentSelectedRecord.planNumber,
                        "planRevision":           this.domain.currentSelectedRecord.planRevision,
                        "mrpRouteRev":            this.domain.currentSelectedRecord.mrpRouteRev,
                        "routeCode":              this.domain.routingData.gRouteCode,
                        "businessUnit":           this.userData.businessUnit,
                        "overwritePlanAlternate": res == this.enums.MESSAGE_DIALOG_BOX.YES
                    };
                    this.dataService.addRouteToPlanForMfg(params)
                        .then(result => result.data)
                        .then(data => {
                            if (data.message) {
                                this.warningMessage = data.message;
                                if (this.warningMessage == "DUPLICATE_PLAN_EXISTS_WITH_PART_NUMBER_PART_REVISION_ALTERNATE_MRP_REVISION_AND_ROUTE_NUMBER") {
                                    let msg = this.getVariMessage(this.warningMessage);
                                    if (this.objectIsEmpty(data.duplicatePlanDetails)) {
                                        data.duplicatePlanDetails = {};
                                    }

                                    const messageSubKeys = [ 'planNumber', 'partNumber', 'partRevision', 'alternate', 'mrpRouteRev', 'routeNumber' ];
                                    messageSubKeys.forEach(subKey => {
                                        msg = msg.replace(`%${subKey}%`, data.duplicatePlanDetails[subKey] ? data.duplicatePlanDetails[subKey] : 'null');
                                    });
                                    this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                this.domain.oldRouteCode = this.domain.routingData.gRouteCode;
                                if (data.routeCode) {
                                    this.populateRouteFieldsOfCurrentSelectedPlan(data.routeCode, data.updatedPlan);
                                }
                                this.domain.routingData.gRouteCode = data.routeCode;
                                this.domain.clonedRoutingData = angular.copy(this.domain.routingData);
                                this.domain.findRoutingStart = false;
                                if (params.overwritePlanAlternate) {
                                    this.domain.currentSelectedRecord.alternate = this.domain.routingData.gRouteCode.alternate;
                                }
                                if (!this.isNullOrEmpty(this.domain.routingData.gRouteCode.mrpRouteRev) && this.domain.currentSelectedRecord.mrpRouteRev == "NEW") {
                                    this.domain.currentSelectedRecord.mrpRouteRev = this.domain.routingData.gRouteCode.mrpRouteRev;
                                }
                                this.domain.displayDetail = false;
                                this.scope.$broadcast('ROUTING_CHANGED');
                                this.domain.currentScreenName = this.name;
                                this.scope.$broadcast('MASS_UPDATE_WORK_ORDER');
                                this.loadRoutingOperationsData(this.domain.routingData.gRouteCode);
                            }
                        });
                }
            });
    }

    populateRouteFieldsOfCurrentSelectedPlan(routeCodeObj, updatedPlan) {
        this.domain.currentSelectedRecord.routeCode = routeCodeObj.routeCode;
        this.domain.currentSelectedRecord.routeNumberOfRouteCode = routeCodeObj.routeNumber;
        this.domain.currentSelectedRecordOriginalData.routeCode = routeCodeObj.routeCode;
        this.domain.currentSelectedRecordOriginalData.routeNumberOfRouteCode = routeCodeObj.routeNumber;
        if (updatedPlan) {
            const fields = [ "routeNumber", "mrpRouteRev" ];
            fields.forEach(field => {
                this.domain.currentSelectedRecord[field] = updatedPlan[field];
                this.domain.currentSelectedRecordOriginalData[field] = updatedPlan[field];
            });
        }
    }

    canRemoveRouting() {
        return !this.domain.routeScreenReadOnly && !this.objectIsEmpty(this.domain.routingData.gRouteCode) && !this.domain.findRoutingStart && this.domain.currentSelectedRecord.planApprovalStatus == 'NEW';
    }

    removeRoutingClick() {
        this.warningMessage = this.vari[0].WARNING_THE_ROUTING_RECORD_CURRENTLY_ASSOCIATED_WITH_THIS_MANUFACTURING_PLAN_WILL_NO_LONGER_BE_ASSOCIATED_AND_ALL_PLAN_NUMBER_SPECIFIC_OPERATION_CODE_AND_SPECIFIC_INSTRUCTIONS_WILL_BE_PERMANENTLY_DELETED;
        this.continueModelGen = this.removeRouting;
        angular.element('#yesRoutingWarningModal').modal('show');
    }

    removeRouting() {
        let params = {
            "planNumber":   this.domain.currentSelectedRecord.planNumber,
            "planRevision": this.domain.currentSelectedRecord.planRevision,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.removeRoutingFromPlanForMfg(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.oldRouteCode = this.domain.routingData.gRouteCode;
                    this.domain.routingData = {
                        "gRouteCode": data.routeCode
                    };
                    this.populateRouteFieldsOfCurrentSelectedPlan({});
                    this.domain.fromRemoveRouting = true;
                    this.domain.clonedRoutingData = {};
                    this.scope.$broadcast('ROUTING_CHANGED');
                    this.domain.currentScreenName = this.name;
                    this.scope.$broadcast('MASS_UPDATE_WORK_ORDER');
                }
            });
    }

    // route step select modal
    initSelectRouteStepModal(routingData) {
        this.selectRouteStepsGridData = routingData.operationSteps ? routingData.operationSteps : [];
        this.originalSelectCopySteps = angular.copy(this.selectRouteStepsGridData);
        this.saveCopyStepsGridData = angular.copy(this.selectRouteStepsGridData);
        this.clearSelectedStep();
        this.defaultSelectAll = true;
        this.selectRouteStepsGridConfig = this.getSelectRoutingStepsGridConfig();
        angular.element("#selectRouteStepsGrid").modal('show');
    }

    getSelectRoutingStepsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getHistoryOpStepsColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
        };

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.column && !this.isNullOrEmptyString(e.column.dataField)) {
                this.currentSelectedIndex = e.component.getVisibleRows().map(vrow => vrow.data).indexOf(e.data);
                e.component.selectRowsByIndexes(this.currentSelectedIndex, false);
            }
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' ) {
                if (e.dataField == 'stepOrder' || e.dataField == 'stepOrderDesc' || e.dataField == 'stepOrderSub') {
                    e.editorOptions.onValueChanged = (args) => {
                        e.setValue(args.value);
                        this.hasEditedSelectedStep = true;
                        this.currentSelectedStep = e.row.data;
                        this.enableEditOption = true;
                    };
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!e.component.hasEditData()) {
                    e.component.editRow(e.rowIndex);
                }
            }
        };

        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
            if (this.defaultSelectAll) {
                this.defaultSelectAll = false;
                e.component.selectAll();
            } else if (this.currentSelectedIndex != null) {
                e.component.selectRowsByIndexes(this.currentSelectedIndex, false);
            }
        };

        return gridConfig;
    }

    continueCopyRoute() {
        let dataGrid = getGridInstance(this.selectRouteStepsGridContainer);
        let routeSteps = dataGrid.getSelectedRowsData();
        if (routeSteps.length) {
            let hasDup = false;
            let res = null;
            for (let i = 0; i < routeSteps.length; i++) {
                let step = routeSteps[i];
                res = this.domain.routingData.operationSteps.find( item => {
                    return item.stepOrder == step.stepOrder && item.stepOrderSub == step.stepOrderSub;
                });
                if ( res ) {
                    hasDup = true;
                    break;
                }
            }
            if ( hasDup ) {
                this.messageDialogBoxService.show("STEP_EXIST_MFG_PLAN_COPY_OVER", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.initiateCopyRoute(routeSteps);
                    } else {
                        angular.element("#selectRouteStepsGrid").modal('show');
                    }
                });
            } else {
                this.initiateCopyRoute(routeSteps);
            }
        }
    }

    initiateCopyRoute(routeSteps) {
        this.getUserDecisionOnFromHostValue(routeSteps).then(copyStepsAsHostObj => {
            this.doCopy(routeSteps, copyStepsAsHostObj);
        });
    }

    getUserDecisionOnFromHostValue(routeStepsToBeCopiedFrom) {
        let deferred = this.$q.defer();

        let copyStepsAsHostObj = this.getDefaultCopySetpsAsHostObj();

        let existingOperationSteps = lodash.get(this, "domain.routingData.operationSteps", null);

        if (lodash.isEmpty(routeStepsToBeCopiedFrom)) {
            deferred.resolve(copyStepsAsHostObj);
            return deferred.promise;
        }

        let nonMatchingStepsFromHost = this.hasAnyNonMatchingStepsFromHostToBeCopied(routeStepsToBeCopiedFrom, existingOperationSteps);

        copyStepsAsHostObj.nonMatchingStepsFromHost = nonMatchingStepsFromHost;

        if (!lodash.isEmpty(nonMatchingStepsFromHost)) {
            this.messageDialogBoxService.show(this.getVariMessage("YOU_HAVE_SELECTED_HOST_STEP_RECORDS_TO_COPY_DO_YOU_WANT_TO_COPY_THEM_AS_HOST_RECORDS"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    copyStepsAsHostObj.copyAsHostForNonMatchingStepsFromHost = "T";
                    deferred.resolve(copyStepsAsHostObj);
                } else {
                    deferred.resolve(copyStepsAsHostObj);
                }
            });
        } else {
            deferred.resolve(copyStepsAsHostObj);
        }

        return deferred.promise;
    }

    hasAnyNonMatchingStepsFromHostToBeCopied(routeStepsToBeCopiedFrom, existingOperationSteps) {
        if (lodash.isEmpty(existingOperationSteps)) {
            return routeStepsToBeCopiedFrom.filter(routeStep => routeStep.fromHost == "T");
        }

        let nonMatchingStepsFromHost = [];
        routeStepsToBeCopiedFrom.forEach(routeStep => {
            if (!existingOperationSteps.some(step => step.stepOrder == routeStep.stepOrder && step.stepOrderSub == routeStep.stepOrderSub)
                && routeStep.fromHost == "T") {
                nonMatchingStepsFromHost.push(routeStep);
            }
        });
        return nonMatchingStepsFromHost;
    }

    doCopy(routeSteps, copyStepsAsHostObj) {
        let self = this;
        routeSteps.forEach(routeStep => {
            routeStep.operationCode = routeStep.operationCode.toUpperCase();
        });

        if (this.objectIsEmpty(copyStepsAsHostObj)) {
            copyStepsAsHostObj = this.getDefaultCopySetpsAsHostObj();
        }

        let params = {
            "businessUnit":       this.userData.businessUnit,
            "routeCode":          this.domain.routingData.gRouteCode,
            "operationSteps":     routeSteps,
            "initOperationSteps": this.originalSelectCopySteps,
            "planNumber":         this.domain.currentSelectedRecord.planNumber,
            "planRevision":       this.domain.currentSelectedRecord.planRevision,
            ...copyStepsAsHostObj
        };
        this.dataService.copyPlanRouteStepsForMfg(params).then(result => result.data).then(data => {
            if (data.message) {
                self.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.oldRouteCode = self.domain.routingData.gRouteCode;
                self.domain.routingData.gRouteCode = data.routeCode;
                self.domain.routingData.operationSteps = data.operationSteps;
                self.domain.clonedRoutingData = angular.copy(this.domain.routingData);
                self.scope.$broadcast('ROUTING_CHANGED');
                self.domain.currentScreenName = this.name;
                self.scope.$broadcast('MASS_UPDATE_WORK_ORDER');
                this.loadRoutingOperationsData(this.domain.routingData.gRouteCode);
            }
        });
    }

    getDefaultCopySetpsAsHostObj() {
        return {
            "nonMatchingStepsFromHost":              [],
            "copyAsHostForNonMatchingStepsFromHost": "F"
        };
    }

    goToMfgSpecificCriteria() {
        this.scope.$broadcast('GO_TO_MFG_SPECIFIC_INSTRUCTION');
    }

    disableSpecificInstructionFunc() {
        return !this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingopstep") || this.objectIsEmpty(this.domain.currentSelectedRoutingOperationStep);
    }

    clearSelectedStep() {
        this.hasEditedSelectedStep = false;
        this.currentSelectedStep = null;
        this.enableEditOption = false;
        let dataGrid = getGridInstance(this.selectRouteStepsGridContainer);
        dataGrid.refresh();
    }

    saveTempCopySteps() {
        let dataGrid = getGridInstance(this.selectRouteStepsGridContainer);
        dataGrid.saveEditData().then(() => {
            this.saveCopyStepsGridData = angular.copy(this.selectRouteStepsGridData);
            this.clearSelectedStep();
        });
    }

    cancelTempCopySteps() {
        let dataGrid = getGridInstance(this.selectRouteStepsGridContainer);
        dataGrid.cancelEditData();
        this.selectRouteStepsGridData = angular.copy(this.saveCopyStepsGridData);
        this.clearSelectedStep();
    }
}

export default MdManufacturingPlanRoutingController;
