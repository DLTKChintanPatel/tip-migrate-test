// LINT_TAG 37A1D24A5AA031F1BBAA60166949ED0998D4F6CD6596DF63E10831FF31E96FA1
'use strict';
import WorkInstructionController from '../workInstruction.controller';
import $log from 'hlog';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openProductGroupFindForm } from '../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openRouteCodeFindForm } from '../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openNonconformanceFindForm } from '../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFind/workCenterFind.controller';
import { openDepartmentFindForm } from '../../common/departmentFindForm/departmentFindForm.controller';
import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openRepairOrderFindForm } from '../../common/repairOrderFindForm/repairOrderFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openSkillLevelFindForm } from '../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openWorkOrderTypeFindForm } from '../../common/workOrderTypeFindForm/workOrderTypeFindForm.controller';
import lodash from 'lodash';

class WorkInstructionQueryController extends WorkInstructionController {
    constructor ( dataService, workinstructiondomain, workInstructionQueryservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService ) {
        super(dataService, workinstructiondomain, workInstructionQueryservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService);

        this.domain = workinstructiondomain;
        this.Scope = $scope.vm;
        this.stateParam = $stateParams;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if (!this.domain.workInstructions || !this.domain.workInstructions.queryType) {
            this.domain.workInstructions.queryType = "workOrder";
        }

        if ($stateParams && $stateParams.data) {
            this.queryApply();
        }

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        } else {
            this.domain.accessType = this.userData.menuAccessMap.SFEfrmSfeWorkInstructions822.accessType;
        }
        this.loadDropDownInfo();

        this.domain.workInstructions.disallowApprove = true;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        let self = this;
        this.findFormLoaded = {};

        $scope.$on( 'tip:logout', () => {
            $log.info( " tip:logout" );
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
    }

    loadDropDownInfo() {
        this.loadFracasIdentifierList();
        this.loadWarehouseList();
        this.loadWoStatusList();
    }

    updateQueryData(type) {
        this.domain.queryData = {};
        this.domain.dataObject = {};
        this.domain.workInstructions = {};
        this.domain.workInstructions.header = {};
        this.domain.workInstructions.queryType = type;
        this.domain.workInstructions.disallowApprove = true;
    }

    queryRouting() {
        if (this.domain.queryData.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.domain.queryData.workCenter);
        }
        this.domain.workInstructions = {};
        this.domain.workInstructions.header = {};
        this.domain.workInstructions.queryType = "routing";
        this.domain.queryData.routingTypeList = this.getQueryRoutingTypeList();

        this.domain.selectedRouting = null;
        let params = {
            "businessUnit":         this.userData.businessUnit,
            "routeCode":            this.domain.queryData.routeCode ? this.domain.queryData.routeCode.toUpperCase() : "",
            "description":          this.domain.queryData.description,
            "routingNumber":        this.domain.queryData.routingNumber,
            "routingReleased":      this.domain.queryData.routingReleased === true ? 'T' : this.domain.queryData.routingReleased === false ? 'F' : null,
            "routeRev":             this.domain.queryData.routeRev,
            "mrpRevision":          this.domain.queryData.mrpRevision,
            "alternate":            this.domain.queryData.alternate,
            "hostOrganization":     this.domain.queryData.hostOrganization,
            "orgRouteCode":         this.domain.queryData.orgRouteCode,
            "ncNumber":             this.domain.queryData.ncNumber,
            "dateRevisedFrom":      this.domain.queryData.dateRevisedFrom ? this.dateToFrmtDate(this.domain.queryData.dateRevisedFrom) : null,
            "dateRevisedTo":        this.domain.queryData.dateRevisedTo ? this.dateToFrmtDate(this.domain.queryData.dateRevisedTo) : null,
            "whoModified":          this.domain.queryData.revisedBy,
            "routingTypeList":      this.domain.queryData.routingTypeList, //routeType
            "operationCode":        this.domain.queryData.operationCode,
            "workCenter":           this.domain.queryData.workCenter,
            "departmentCode":       this.domain.queryData.departmentCode,
            "processCode":          this.domain.queryData.processCode,
            "toolNumber":           this.domain.queryData.toolNumber,
            "skillLevel":           this.domain.queryData.skillLevel,
            "rStatus":              "A",
            "allowMaxRecordsLimit": true
        };
        this.dataService.getRoutingList(params)
            .then(data => {
                $log.info('routingList: ', data);
                if (data.data.message && !this.isMessageTypeInfo(data.data.message, data.data.messageType, this.messageDialogBoxService)) {
                    this.domain.workInstructions.disallowApprove = true;
                    this.warningMessage = data.data.message;
                    angular.element('#generalWorkInstructionQueryWarningModal').modal('show');
                } else {
                    this.domain.workInstructions.routingList = data.data.routeList;
                    if (!this.domain.workInstructions.routingList || (this.domain.workInstructions.routingList && this.domain.workInstructions.routingList.length == 0)) {
                        this.domain.workInstructions.disallowApprove = true;
                    }
                    this.navigateToListTab();
                }
            });
    }

    clearRouting() {
        this.domain.queryData = {};
        this.queryRouteType = {};
    }

    queryRouteTypeChange(type) {
        if (type == 'primary') {
            this.queryRouteType.standard = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.other = false;
            if (this.queryRouteType.primary == true) {
                this.domain.queryData.routeType = "P";
            } else {
                this.queryRouteType.primary = null;
                this.queryRouteType = null;
                this.domain.queryData.routeType = null;
            }
        } else if (type == 'standard') {
            this.queryRouteType.primary = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.other = false;
            if (this.queryRouteType.standard == true) {
                this.domain.queryData.routeType = "S";
            } else {
                this.queryRouteType = null;
                this.domain.queryData.routeType = null;
            }
        } else if (type == 'rework') {
            this.queryRouteType.primary = false;
            this.queryRouteType.standard = false;
            this.queryRouteType.other = false;
            if (this.queryRouteType.rework == true) {
                this.domain.queryData.routeType = "R";
            } else {
                this.queryRouteType = null;
                this.domain.queryData.routeType = null;
            }
        } else if (type == 'other') {
            this.queryRouteType.primary = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.standard = false;
            if (this.queryRouteType.other == true) {
                this.domain.queryData.routeType = "O";
            } else {
                this.queryRouteType = null;
                this.domain.queryData.routeType = null;
            }
        } else {
            this.queryRouteType = null;
            this.domain.queryData.routeType = null;
        }
    }

    clearAllFields() {
        this.domain.dataObject.mdWorkOrder = "";
        this.domain.dataObject.mdWOStatus = "";
        this.domain.dataObject.mdWOType = "";
        this.domain.dataObject.mdPartNumber = "";
        this.domain.dataObject.mdPartRevision = "";
        this.domain.dataObject.mdSNPatternFormat = "";
        this.domain.dataObject.mdDateAddedToSystemFrom = "";
        this.domain.dataObject.mdDateAddedToSystemTo = "";
        this.domain.dataObject.mdSubJobNumber = "";
        this.domain.dataObject.mdCustomerNumber = "";
        this.domain.dataObject.mdOrderQty = "";
        // date released
        this.domain.dataObject.mdDateCompletionScheduledFrom = "";
        this.domain.dataObject.mdDateCompletionScheduledTo = "";
        this.domain.dataObject.mdContract = "";
        this.domain.dataObject.mdWOPriority = "";
        this.domain.dataObject.mdWOOffset = "";
        this.domain.dataObject.mdPlanner = "";
        this.domain.dataObject.mdProject = "";
        this.domain.dataObject.mdBOMConfigID = "";
        this.domain.dataObject.mdProductGroup = "";
        this.domain.dataObject.mdProdSubGroup = "";
        this.domain.dataObject.mdAcctClassCode = "";
        this.domain.dataObject.mdRepairNum = "";
        this.domain.dataObject.mdWorkSupervisor = "";
        this.domain.dataObject.mdFracasIdentifier = "";
        this.domain.dataObject.mdWareHouse = "";
        //Serial Number
        //Current SN Assigment only
        this.domain.dataObject.mdPartStandardCost = null;
        this.domain.dataObject.mdActualCost = null;
        this.domain.dataObject.mdTotalIncurCost = null;
        this.domain.dataObject.mdRoutingTemplateUsed = "";
        this.domain.dataObject.mdRoutingTemplateRev = "";
        this.domain.dataObject.mdRoutingNum = "";
        this.domain.dataObject.mdMRPRev = "";
        this.domain.dataObject.mdWOTemplateUsed = "";
        this.domain.dataObject.mdWOTemplateRev = "";
        this.domain.dataObject.mdRoutingType = "";

        this.domain.dataObject.mdDateReleasedFrom = null;
        this.domain.dataObject.mdDateReleasedTo = null;
        this.domain.dataObject.mdSerialNumber = "";
        this.domain.dataObject.currentSNAssignment = undefined;
        this.domain.dataObject.routingReleased = undefined;
        this.domain.dataObject.fromHost = undefined;
    }

    queryApply() {
        this.domain.workInstructions = {};
        this.domain.workInstructions.header = {};
        this.domain.workInstructions.queryType = "workOrder";
        this.domain.selectedRouting = null;
        let params = this.setBaseParams();

        //isFromDashBoard
        if (this.stateParam && this.stateParam.data) {
            params.dashboardBU = this.stateParam.data.params.businessUnit;
            params.isFromDashboard = true;
            params.dashboardSelectedGroup = this.stateParam.data.params.approvalGroup ? this.stateParam.data.params.approvalGroup : "";
        }

        if (this.domain.dataObject.mdWorkOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.dataObject.mdWorkOrder);
        }
        if (this.domain.dataObject.mdPartNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.dataObject.mdPartNumber);
        }
        if (this.domain.dataObject.mdCustomerNumber) {
            this.dataService.addMRUEntry('customerNumberMRU', this.domain.dataObject.mdCustomerNumber);
        }

        this.dataService.getWOQueryResult( params ).then( data => {
            $log.info( "getWOQueryResult: ", data );
            if ( data.data.message && !this.isMessageTypeInfo(data.data.message, data.data.messageType, this.messageDialogBoxService)) {
                this.domain.workInstructions.disallowApprove = true;
                this.warningMessage = this.getVariMessage( data.data.message );
                angular.element( '#generalWorkInstructionQueryWarningModal' ).modal( 'show' );
            } else {
                this.domain.workInstructions.workOrderList = data.data.workOrderQueryResult;
                if (!this.domain.workInstructions.workOrderList || (this.domain.workInstructions.workOrderList && this.domain.workInstructions.workOrderList.length == 0)) {
                    this.domain.workInstructions.disallowApprove = true;
                }
                this.navigateToListTab();
            }
        } );
    }

    setBaseParams() {
        return {
            "loginId":                 this.userData.loginId ? this.userData.loginId : null,
            "businessUnit":            this.userData.businessUnit ? this.userData.businessUnit : null,
            // "rStatus":                 this.domain.dataObject.mdActive ? "A" : "I",
            "workOrder":               this.domain.dataObject.mdWorkOrder ? this.domain.dataObject.mdWorkOrder.toUpperCase() : null,
            "workOrderStatus":         this.domain.dataObject.mdWOStatus ? Array(this.domain.dataObject.mdWOStatus) : [],
            "workOrderType":           this.domain.dataObject.mdWOType ? this.domain.dataObject.mdWOType : null,
            "partNumber":              this.domain.dataObject.mdPartNumber ? this.domain.dataObject.mdPartNumber : null,
            "partRevision":            this.domain.dataObject.mdPartRevision ? this.domain.dataObject.mdPartRevision : null,
            "snPattern":               this.domain.dataObject.mdSNPatternFormat ? this.domain.dataObject.mdSNPatternFormat : null,
            "adddateFrom":             this.domain.dataObject.mdDateAddedToSystemFrom ? this.dateToFrmtDate(this.domain.dataObject.mdDateAddedToSystemFrom) : null,
            "adddateTo":               this.domain.dataObject.mdDateAddedToSystemTo ? this.dateToFrmtDate(this.domain.dataObject.mdDateAddedToSystemTo) : null,
            "subjobNum":               this.domain.dataObject.mdSubJobNumber ? this.domain.dataObject.mdSubJobNumber : null,
            "customerId":              this.domain.dataObject.mdCustomerNumber ? this.domain.dataObject.mdCustomerNumber : null,
            "orderQty":                this.domain.dataObject.mdOrderQty ? this.domain.dataObject.mdOrderQty : null,
            // date released
            "dateReleasedFrom":        this.domain.dataObject.mdDateReleasedFrom ? this.dateToFrmtDate(this.domain.dataObject.mdDateReleasedFrom) : null,
            "dateReleasedTo":          this.domain.dataObject.mdDateReleasedTo ? this.dateToFrmtDate(this.domain.dataObject.mdDateReleasedTo) : null,
            "schCompleteDateFrom":     this.domain.dataObject.mdDateCompletionScheduledFrom ? this.dateToFrmtDate(this.domain.dataObject.mdDateCompletionScheduledFrom) : null,
            "schCompleteDateTo":       this.domain.dataObject.mdDateCompletionScheduledTo ? this.dateToFrmtDate(this.domain.dataObject.mdDateCompletionScheduledTo) : null,
            "contract":                this.domain.dataObject.mdContract ? this.domain.dataObject.mdContract : null,
            "woPriority":              this.domain.dataObject.mdWOPriority ? this.domain.dataObject.mdWOPriority : null,
            "woOffset":                this.domain.dataObject.mdWOOffset ? this.domain.dataObject.mdWOOffset : null,
            "planner":                 this.domain.dataObject.mdPlanner ? this.domain.dataObject.mdPlanner : null,
            "project":                 this.domain.dataObject.mdProject ? this.domain.dataObject.mdProject : null,
            "bomConfigId":             this.domain.dataObject.mdBOMConfigID ? this.domain.dataObject.mdBOMConfigID : null,
            "productGroup":            this.domain.dataObject.mdProductGroup ? this.domain.dataObject.mdProductGroup : null,
            "productSubgroup":         this.domain.dataObject.mdProdSubGroup ? this.domain.dataObject.mdProdSubGroup : null,
            "acctClassCode":           this.domain.dataObject.mdAcctClassCode ? this.domain.dataObject.mdAcctClassCode : null,
            "repairNumber":            this.domain.dataObject.mdRepairNum ? this.domain.dataObject.mdRepairNum : null,
            "workSupervisor":          this.domain.dataObject.mdWorkSupervisor ? this.domain.dataObject.mdWorkSupervisor : null,
            "fracasIdentifier":        this.domain.dataObject.mdFracasIdentifier ? this.domain.dataObject.mdFracasIdentifier : null,
            "warehouse":               this.domain.dataObject.mdWareHouse ? this.domain.dataObject.mdWareHouse : null,
            "serialNmber":             this.domain.dataObject.mdSerialNumber ? this.domain.dataObject.mdSerialNumber : null,
            "currentSNAssignment":     this.domain.dataObject.currentSNAssignment == true ? 'T' : (this.domain.dataObject.currentSNAssignment == false ? 'F' : this.domain.dataObject.currentSNAssignment),
            "partStdCost":             this.domain.dataObject.mdPartStandardCost ? this.domain.dataObject.mdPartStandardCost : null,
            "actualCost":              this.domain.dataObject.mdActualCost ? this.domain.dataObject.mdActualCost : null,
            "totalIncurredCost":       this.domain.dataObject.mdTotalIncurCost ? this.domain.dataObject.mdTotalIncurCost : null,
            "templateRouteCodeUsed":   this.domain.dataObject.mdRoutingTemplateUsed ? this.domain.dataObject.mdRoutingTemplateUsed : null,
            "templateRouteRevUsed":    this.domain.dataObject.mdRoutingTemplateRev ? this.domain.dataObject.mdRoutingTemplateRev : null,
            "templateRouteNumberUsed": this.domain.dataObject.mdRoutingNum ? this.domain.dataObject.mdRoutingNum : null,
            "mrpRouteRev":             this.domain.dataObject.mdMRPRev ? this.domain.dataObject.mdMRPRev : null,
            "routeReleased":           this.domain.dataObject.routingReleased == true ? 'T' : (this.domain.dataObject.routingReleased == false ? 'F' : this.domain.dataObject.routingReleased),
            "routingFromHost":         this.domain.dataObject.fromHost == true ? 'T' : (this.domain.dataObject.fromHost == false ? 'F' : this.domain.dataObject.fromHost),
            "woRoutingTemplate":       this.domain.dataObject.mdWOTemplateUsed ? this.domain.dataObject.mdWOTemplateUsed : null,
            "woRoutingTemplateRev":    this.domain.dataObject.mdWOTemplateRev ? this.domain.dataObject.mdWOTemplateRev : null,
            "routeType":               this.domain.dataObject.mdRoutingType ? this.domain.dataObject.mdRoutingType : null,
            "changeEventParent":       this.isNullOrUndefined(this.domain.queryData.changeEventParent) ? null : (this.domain.queryData.changeEventParent ? "T" : "F")
        };
    }

    queryWorkOrder() {
        this.isFromWo = true;
        this.findFormLoaded.workOrder = true;
        setTimeout(() => {
            angular.element("#WorkOrderFind").modal("show");
            openWorkOrderFindForm(this);
        }, 0);
    }

    insertPartNumber() {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        this.domain.dataObject.mdPartNumber = selectedRow[0].partNumber;
        this.domain.dataObject.mdPartRevision = selectedRow[0].partRevision;
    }

    openContractFindForm() {
        this.findFormLoaded.contract = true;
        setTimeout(() => {
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        this.domain.dataObject.mdContract = selectedRow[0].contract;
    }

    openProjectFindForm() {
        let findFormParams = {};
        // findFormParams.useProgramToProject = 'F'; // Need to discuss for this param //this.ncType.useProgramToProject;
        // findFormParams.programCode = this.domain.dataObject.programCode;
        this.findFormLoaded.project = true;
        setTimeout(() => {
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this, findFormParams);
        }, 0);
    }

    projectFindFormGridClickOK(rowData) {
        angular.element('#projectQuery').modal('hide');
        this.domain.dataObject.mdProject = rowData[0].project;
        this.domain.dataObject.mdContract = rowData[0].contract;
        this.domain.dataObject.mdWOPriority = rowData[0].priorityRating;
    }

    queryProductGroup() {
        this.findFormLoaded.productGroup = true;
        setTimeout(() => {
            angular.element('#productGroupQuery').modal('show');
            openProductGroupFindForm(this);
        }, 0);
    }

    openProductSubGroupFindForm() {
        this.findFormLoaded.productSubGroup = true;
        setTimeout(() => {
            angular.element('#productSubGroupQuery').modal('show');
            openProductSubGroupFindForm(this);
        }, 0);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        this.domain.dataObject.mdProdSubGroup = selectedRow[0].productSubgroup;
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        this.domain.dataObject.mdProductGroup = selectedRow[0].productGroup;
    }

    openCustomerFindForm() {
        this.findFormLoaded.customer = true;
        setTimeout(() => {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        this.domain.dataObject.mdCustomerNumber = selectedRow[0].customer;
    }

    openRouteCode() {
        this.findFormLoaded.routeCode = true;
        setTimeout(() => {
            angular.element("#routeCodeQuery").modal("show");
            openRouteCodeFindForm(this);
        }, 0);
    }

    routeCodeFindFormGridClickOK(routeCodeSelectedRow) {
        this.domain.dataObject.mdRoutingTemplateUsed = routeCodeSelectedRow.routeCode;
    }

    drilldownPlanner() {
        this.viewInfoDrilldown(this.domain.dataObject.mdPlanner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.domain.dataObject.mdWorkSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR);
    }

    openNcNumber() {
        this.findFormLoaded.nonconformance = true;
        setTimeout(() => {
            angular.element('#nonconformanceQuery').modal('show');
            openNonconformanceFindForm(this);
        }, 0);
    }

    nonconformanceFindFormGridClickOK(rowData) {
        angular.element('#nonconformanceQuery').modal('hide');
        this.domain.queryData.ncNumber = rowData.ncnumber;
    }

    openOperation() {
        var params = {
            "appliesTo": [ "APPLIES_TO_ROUTING" ],
        };
        this.findFormLoaded.operation = true;
        setTimeout(() => {
            angular.element('#OperationFind').modal('show');
            openOperationFindForm(this, params);
        }, 0);
    }

    selectOperationFind(rowData) {
        angular.element('#OperationFind').modal('hide');
        this.domain.queryData.operationCode = rowData[0].operationCode;
    }

    openWorkCenter() {
        this.findFormLoaded.workCenter = true;
        setTimeout(() => {
            angular.element('#workCenterQuery').modal('show');
            openWorkCenterFindForm(this);
        }, 0);
    }

    workCenterFindFormGridClickOK(rowData) {
        angular.element('#workCenterQuery').modal('hide');
        this.domain.queryData.workCenter = rowData.workCenter;
    }

    openDepartmentCode() {
        this.findFormLoaded.department = true;
        setTimeout(() => {
            angular.element('#departmentQuery').modal('show');
            openDepartmentFindForm(this);
        }, 0);
    }

    departmentFindFormGridClickOK(rowData) {
        angular.element('#departmentQuery').modal('hide');
        this.domain.queryData.departmentCode = rowData[0].deptCode;
    }

    openProcessCode() {
        this.findFormLoaded.processCode = true;
        setTimeout(() => {
            angular.element('#processCodeQuery').modal('show');
            openProcessCodeFindForm(this);
        }, 0);
    }

    processCodeFindFormGridClickOK(rowData) {
        angular.element('#processCodeQuery').modal('hide');
        this.domain.queryData.processCode = rowData[0].processCode;
    }

    selectWorkOrderFind ( row ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );

        if (row) {
            if (this.isFromWo) {
                this.domain.dataObject.mdWorkOrder = row.workOrder;
                this.isFromWo = false;
            } else {
                this.domain.dataObject.mdWOTemplateUsed = row.workOrder;
            }
        }
    }

    loadFracasIdentifierList() {
        let params = {
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getFracasIdentifierList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#generalWorkInstructionQueryWarningModal").modal("show");
            } else {
                this.fracasIdentifierList = data.data.fracasIdentifierStringList;
            }
        });
    }

    loadWarehouseList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };
        this.dataService.findWarehouseList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#generalWorkInstructionQueryWarningModal").modal("show");
            } else {
                this.gWarehouseList = data.data.warehouseNameList;
            }
        });
    }

    loadWoStatusList() {
        this.workOrderStatusList = [
            {
                "name": "REL Released",
                "code": "REL"
            },
            {
                "name": "WIP Work In Progress",
                "code": "WIP"
            },
            {
                "name": "CLS Closed",
                "code": "CLS"
            },
            {
                "name": "",
                "code": ""
            }
        ];
    }

    openAssetNumberFindForm() {
        this.findFormLoaded.assetNumber = true;
        setTimeout(() => {
            angular.element( '#assetNumberQuery' ).modal( 'show' );
            openAssetNumberFindForm( this );
        }, 0);
    }
    assetNumberFindFormGridClickOK(data) {
        this.domain.queryData.toolNumber = data[0].toolNum;
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
    }

    findSkillLevel() {
        this.findFormLoaded.skillLevel = true;
        setTimeout(() => {
            openSkillLevelFindForm(this);
            angular.element("#skillLevelQuery").modal("show");
        }, 0);
    }

    skillLevelFindFormGridClickOK(result) {
        this.domain.queryData.skillLevel = result.skillLevel;
        angular.element("#skillLevelQuery").modal("hide");
    }

    openLoginFindForm() {
        this.findFormLoaded.loginId = true;
        setTimeout(() => {
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this, false);
        }, 0);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        this.domain.dataObject.mdWorkSupervisor = data[0].loginId;
    }

    findRepairOrder() {
        this.findFormLoaded.repairOrder = true;
        setTimeout(() => {
            angular.element('#repairOrderQuery').modal('show');
            openRepairOrderFindForm(this, false);
        }, 0);
    }

    repairOrderFindFormGridClickOK(data) {
        angular.element('#repairOrderQuery').modal('hide');
        if (data && data.repairNumber) {
            this.domain.dataObject.mdRepairNum = data.repairNumber;
        }
    }

    openWorkOrderTypeFindForm() {
        this.findFormLoaded.workOrderType = true;
        setTimeout(() => {
            angular.element('#WorkOrderTypeFind').modal('show');
            openWorkOrderTypeFindForm(this, false);
        }, 0);
    }

    selectWorkOrderTypeFind(data) {
        angular.element('#WorkOrderTypeFind').modal('hide');
        if (data && data.workOrderType) {
            this.domain.dataObject.mdWOType = data.workOrderType;
        }
    }

    getQueryRoutingTypeList() {
        let queryRouteType = [];
        let primary = lodash.get(this, 'queryRouteType.primary');
        let standard = lodash.get(this, 'queryRouteType.standard');
        let rework = lodash.get(this, 'queryRouteType.rework');
        let other = lodash.get(this, 'queryRouteType.other');
        if (primary === true || this.isNullOrUndefined(primary)) {
            queryRouteType.push("P");
        }
        if (standard === true || this.isNullOrUndefined(standard)) {
            queryRouteType.push("S");
        }
        if (rework === true || this.isNullOrUndefined(rework)) {
            queryRouteType.push("R");
        }
        if (other === true || this.isNullOrUndefined(other)) {
            queryRouteType.push("O");
        }
        return queryRouteType;
    }
}

export default WorkInstructionQueryController;
