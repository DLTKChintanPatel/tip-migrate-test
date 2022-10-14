// LINT_TAG F98BD36A1C4C418C0CC1E554ABB221C1B88D368722DDA4443725B38058F8C060
'use strict';
import $log from 'hlog';
// import MDWorkOrderController from '../mdWorkOrder.controller';
import MasterDataController from '../../masterData.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProjectFindForm } from '../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../common/contractFindForm/contractFindForm.controller';
import { openProductGroupFindForm } from '../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import lodash from 'lodash';

class WOQueryController extends MasterDataController {
    constructor(woQueryService, dataService, $state, mdworkorderdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('woQuery', dataService, mdworkorderdomain, woQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.domain = mdworkorderdomain;
        this.woQueryService = woQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.messageDialogBoxService = messageDialogBoxService;
        if (this.domain.queryData && this.domain.queryData != null) {
            //blank for now
        } else {
            this.initMiscProperties();
        }

        var self = this;
        this.userData = this.dataService.getUser().getUserData();
        self.partNumberMRUValues = self.dataService.getMRUList('partNumberMRU');
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList('customerNumberMRU');
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        this.findFormLoaded = {};

        //Bring this access code from mdWorkOrder.controller.js and done some refactor.
        // this.domain.screenIsViewOnly = false;
        // if ( !this.userData.menuAccessMap.MDfrmWorkOrder953 ) {
        //     this.warningMessage = this.vari[0].NOT_AUTHORIZED_ROUTING;
        //     this.$state.go( 'error', { "data": this.warningMessage } );
        // } else if ( this.userData.menuAccessMap.MDfrmWorkOrder953.accessType == "V" || !this.userData.menuAccessMap.MDfrmWorkOrder953.accessType ) {
        //     this.domain.screenIsViewOnly = true;
        // }

        this.domain.fromSfeWoPriorty = false;
        this.domain.isReadOnlyFromSfeWoPriority = true;
        if (this.$stateParams && this.$stateParams.module == "sfeWoPriority") {
            this.domain.fromSfeWoPriorty = true;
            this.domain.screenIsViewOnly = true;
            if (this.userData.menuAccessMap.SFEfrmWorkOrderPriority822.accessType == "E") {
                this.domain.isReadOnlyFromSfeWoPriority = false;
            }
        }

        if (this.$stateParams && this.$stateParams.module == "MD") {
            this.domain.screenIsViewOnly = false;
            if (this.domain.accessType == "V") {
                this.domain.screenIsViewOnly = true;
            }
        }

        if (this.$stateParams && this.$stateParams.module == "SFE") {
            this.domain.screenIsViewOnly = false;
            if (this.domain.accessType == "V") {
                this.domain.screenIsViewOnly = true;
            }
        }

        $scope.$on('tip:logout', () => {
            $log.info("woQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if (this.domain.queryData && this.domain.queryData != null) {
            this.dataObject = this.domain.queryData;
        } else {
            this.loadPreQueryData();
        }

        this.initializeWorkOrderStatuseLists();
        this.initiateWorkOrderStatusList();

        // $scope.$on('WORK_ORDER_CREATE', function(event,arg){
        //     this.$state.go('app.masterdata.mdworkorder.workorder');
        // });
    }

    initMiscProperties() {
        this.dataObject = {};
        this.userData = {};
    }

    loadPreQueryData() {
        this.dataObject.mdWOStatus = [ "REL", "WIP" ];
        // this.workOrderStatusList = [
        //     {
        //         "name": "REL Released",
        //         "code": "REL"
        //     },
        //     {
        //         "name": "WIP Work In Progress",
        //         "code": "WIP"
        //     },
        //     {
        //         "name": "CLS Closed",
        //         "code": "CLS"
        //     }
        // ];
        //this.dataObject.mdWOStatus = this.workOrderStatusList[0].code;
        this.dataObject.mdActive = true;
        this.dataObject.mdCurrentSNAssignment = true;
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.woQueryService.getPreWOQueryData(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#warningMessWOQuery').modal('show');
                } else {
                    let gFracasIdentifierList = [];
                    let gWarehouseList = [];
                    if (data.gFracasIdentifierList) {
                        for (let i = 0; i < data.gFracasIdentifierList.length; i++) {
                            gFracasIdentifierList.push(data.gFracasIdentifierList[i].fracasIdentifier);
                        }
                        this.fracasIdentifierList = gFracasIdentifierList;
                    }
                    if (data.gWarehouseList) {
                        for (let i = 0; i < data.gWarehouseList.length; i++) {
                            gWarehouseList.push(data.gWarehouseList[i].warehouse);
                        }
                        this.gWarehouseList = gWarehouseList;
                    }
                    this.domain.queryData = this.dataObject;
                }
            });
    }

    convertDates( elem ) {
        if ( elem.adddate ) {
            elem.adddate = new Date(elem.adddate);
        }
        if ( elem.jobdate ) {
            elem.jobdate = new Date(elem.jobdate);
        }
        if ( elem.schCompleteDate ) {
            elem.schCompleteDate = new Date(elem.schCompleteDate);
        }
        if ( elem.configEffDate ) {
            elem.configEffDate = new Date(elem.configEffDate);
        }
        if ( elem.dateModifiedRouting ) {
            elem.dateModifiedRouting = new Date(elem.dateModifiedRouting);
        }
        if ( elem.hostLastImportDate ) {
            elem.hostLastImportDate = new Date(elem.hostLastImportDate);
        }
    }

    initiateWorkOrderStatusList() {
        this.selectedWOStatusList = [
            {
                "key":     "REL",
                "display": "Released"
            },
            {
                "key":     "WIP",
                "display": "Started"
            }
        ];
    }

    queryApply() {
        if (this.dataObject.mdWorkOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.dataObject.mdWorkOrder);
        }
        if (this.dataObject.mdPartNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.dataObject.mdPartNumber);
        }
        if (this.dataObject.mdCustomerNumber) {
            this.dataService.addMRUEntry('customerNumberMRU', this.dataObject.mdCustomerNumber);
        }
        this.dataObject.mdWOStatus = [];
        lodash.forEach(this.selectedWOStatusList, (record) => {
            this.dataObject.mdWOStatus.push(record.key);
        });
        this.domain.queryData = this.dataObject;
        this.domain.active = this.dataObject.mdActive;
        this.domain.currentWoRecordIndex = 0;
        this.domain.selectedListRow = null;
        let params = this.setBaseParams();
        var self = this;
        this.woQueryService.getWOQueryResult( params ).then( data => {
            $log.info("getWOQueryResult: ", data);
            if (data.message && !self.isMessageTypeInfo(data.message, data.messageType, self.messageDialogBoxService)) {
                self.warningMessage = self.getVariMessage( data.message );
                angular.element('#warningMessWOQuery').modal('show');
            } else {
                self.workOrderQueryResult = data.workOrderQueryResult;
                // convert dates
                self.workOrderQueryResult.forEach( function(elem) {
                    self.convertDates(elem);
                } );
                self.domain.setOriginalGridData(self.workOrderQueryResult);
                self.domain.setCurrentGridResults(angular.copy(self.workOrderQueryResult));
                self.domain.setIsWoUpdating(false);
                self.domain.setIsWoCreating(false);
                self.domain.active = self.dataObject.mdActive;
                self.$state.go("app.masterdata.mdworkorder.wolist");
            }
        } );
    }

    queryWorkOrder(woFindField) {
        this.findFormLoaded.tipWorkOrderFindForm = true;
        this.timeout(() => {
            this.woFindField = woFindField;
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this);
        }, 0);
    }

    selectWorkOrderFind (data) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        this.dataObject[this.woFindField] = data.workOrder;
    }

    insertPartNumber() {
        this.findFormLoaded.tipPartNumberFindForm = true;
        this.timeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        this.dataObject.mdPartNumber = selectedRow[0].partNumber;
        this.dataObject.mdPartRevision = selectedRow[0].partRevision;
    }

    openContractFindForm() {
        this.findFormLoaded.tipContractFindForm = true;
        this.timeout(() => {
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        this.dataObject.mdContract = selectedRow[0].contract;
    }

    openProjectFindForm() {
        // let findFormParams = {};
        // findFormParams.useProgramToProject = 'F'; // Need to discuss for this param //this.ncType.useProgramToProject;
        // findFormParams.programCode = this.dataObject.programCode;

        this.findFormLoaded.tipProjectFindForm = true;
        this.timeout(() => {
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this);
        }, 0);
    }

    projectFindFormGridClickOK(rowData) {
        angular.element('#projectQuery').modal('hide');
        this.dataObject.mdProject = rowData[0].project;
        this.dataObject.mdContract = rowData[0].contract;
        this.dataObject.projectPriorityRating = rowData[0].priorityRating;
    }

    queryProductGroup() {
        this.findFormLoaded.tipProductGroupFindForm = true;
        this.timeout(() => {
            angular.element('#productGroupQuery').modal('show');
            openProductGroupFindForm(this);
        }, 0);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        this.dataObject.mdProductGroup = selectedRow[0].productGroup;
    }

    openProductSubGroupFindForm() {
        this.findFormLoaded.tipProductSubGroupFindForm = true;
        this.timeout(() => {
            angular.element('#productSubGroupQuery').modal('show');
            openProductSubGroupFindForm(this);
        }, 0);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        this.dataObject.mdProdSubGroup = selectedRow[0].productSubgroup;
    }

    openCustomerFindForm() {
        this.findFormLoaded.tipCustomerFindForm = true;
        this.timeout(() => {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        this.dataObject.mdCustomerNumber = selectedRow[0].customer;
    }

    openRouteCode() {
        this.findFormLoaded.tipRouteCodeFindForm = true;
        this.timeout(() => {
            angular.element("#routeCodeQuery").modal("show");
            openRouteCodeFindForm(this, null, null, null, "APPROVED");
        }, 0);
    }

    routeCodeFindFormGridClickOK(routeCodeSelectedRow) {
        angular.element("#routeCodeQuery").modal("hide");
        this.dataObject.mdRoutingTemplateUsed = routeCodeSelectedRow.routeCode;
    }

    openLoginFindForm() {
        this.findFormLoaded.tipLoginIdFindForm = true;
        this.timeout(() => {
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this, false);
        }, 0);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        this.dataObject.mdWorkSupervisor = data[0].loginId;
    }

    drilldownPlanner() {
        this.viewInfoDrilldown(this.dataObject.mdPlanner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.dataObject.mdWorkSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR);
    }

    setBaseParams() {
        return {
            "loginId":                 this.userData.loginId ? this.userData.loginId : null,
            "businessUnit":            this.userData.businessUnit ? this.userData.businessUnit : null,
            "RStatus":                 this.dataObject.mdActive ? 'A' : 'I',
            "workOrder":               this.dataObject.mdWorkOrder ? this.dataObject.mdWorkOrder : null,
            "workOrderStatus":         this.dataObject.mdWOStatus ? this.dataObject.mdWOStatus : [],
            "workOrderType":           this.dataObject.mdWOType ? this.dataObject.mdWOType : null,
            "partNumber":              this.dataObject.mdPartNumber ? this.dataObject.mdPartNumber : null,
            "partRevision":            this.dataObject.mdPartRevision ? this.dataObject.mdPartRevision : null,
            "snPattern":               this.dataObject.mdSNPatternFormat ? this.dataObject.mdSNPatternFormat : null,
            "adddateFrom":             this.dataObject.mdDateAddedToSystemFrom ? this.dateToFrmtDate(this.dataObject.mdDateAddedToSystemFrom) : null,
            "adddateTo":               this.dataObject.mdDateAddedToSystemTo ? this.dateToFrmtDate(this.dataObject.mdDateAddedToSystemTo) : null,
            "subjobNum":               this.dataObject.mdSubJobNumber ? this.dataObject.mdSubJobNumber : null,
            "customerId":              this.dataObject.mdCustomerNumber ? this.dataObject.mdCustomerNumber : null,
            "orderQty":                this.dataObject.mdOrderQty ? this.dataObject.mdOrderQty : null,
            // date released
            "dateReleasedFrom":        this.dataObject.mdDateReleasedFrom ? this.dateToFrmtDate(this.dataObject.mdDateReleasedFrom) : null,
            "dateReleasedTo":          this.dataObject.mdDateReleasedTo ? this.dateToFrmtDate(this.dataObject.mdDateReleasedTo) : null,
            "schCompleteDateFrom":     this.dataObject.mdDateCompletionScheduledFrom ? this.dateToFrmtDate(this.dataObject.mdDateCompletionScheduledFrom) : null,
            "schCompleteDateTo":       this.dataObject.mdDateCompletionScheduledTo ? this.dateToFrmtDate(this.dataObject.mdDateCompletionScheduledTo) : null,
            "contract":                this.dataObject.mdContract ? this.dataObject.mdContract : null,
            "woPriority":              this.dataObject.mdWOPriority ? this.dataObject.mdWOPriority : null,
            "woOffset":                this.dataObject.mdWOOffset ? this.dataObject.mdWOOffset : null,
            "planner":                 this.dataObject.mdPlanner ? this.dataObject.mdPlanner : null,
            "project":                 this.dataObject.mdProject ? this.dataObject.mdProject : null,
            "bomConfigId":             this.dataObject.mdBOMConfigID ? this.dataObject.mdBOMConfigID : null,
            "productGroup":            this.dataObject.mdProductGroup ? this.dataObject.mdProductGroup : null,
            "productSubgroup":         this.dataObject.mdProdSubGroup ? this.dataObject.mdProdSubGroup : null,
            "acctClassCode":           this.dataObject.mdAcctClassCode ? this.dataObject.mdAcctClassCode : null,
            "repairNumber":            this.dataObject.mdRepairNum ? this.dataObject.mdRepairNum : null,
            "workSupervisor":          this.dataObject.mdWorkSupervisor ? this.dataObject.mdWorkSupervisor : null,
            "fracasIdentifier":        this.dataObject.mdFracasIdentifier ? this.dataObject.mdFracasIdentifier : null,
            "serialNmber":             this.dataObject.mdSerialNumber ? this.dataObject.mdSerialNumber : null,
            "warehouse":               this.dataObject.mdWareHouse ? this.dataObject.mdWareHouse : null,
            "mdCurrentSNAssignment":   this.dataObject.mdCurrentSNAssignment == true ? 'T' : (this.dataObject.mdCurrentSNAssignment == false ? 'F' : this.dataObject.mdCurrentSNAssignment),
            "partStdCost":             this.dataObject.mdPartStandardCost ? this.dataObject.mdPartStandardCost : null,
            "actualCost":              this.dataObject.mdActualCost ? this.dataObject.mdActualCost : null,
            "totalIncurredCost":       this.dataObject.mdTotalIncurCost ? this.dataObject.mdTotalIncurCost : null,
            "templateRouteCodeUsed":   this.dataObject.mdRoutingTemplateUsed ? this.dataObject.mdRoutingTemplateUsed : null,
            "templateRouteRevUsed":    this.dataObject.mdRoutingTemplateRev ? this.dataObject.mdRoutingTemplateRev : null,
            "templateRouteNumberUsed": this.dataObject.mdRoutingNum ? this.dataObject.mdRoutingNum : null,
            "mrpRouteRev":             this.dataObject.mdMRPRev ? this.dataObject.mdMRPRev : null,
            "routeReleased":           this.dataObject.routingReleased == true ? 'T' : (this.dataObject.routingReleased == false ? 'F' : this.dataObject.routingReleased),
            "routingFromHost":         this.dataObject.fromHost == true ? 'T' : (this.dataObject.fromHost == false ? 'F' : this.dataObject.fromHost),
            "woRoutingTemplate":       this.dataObject.mdWOTemplateUsed ? this.dataObject.mdWOTemplateUsed : null,
            "woRoutingTemplateRev":    this.dataObject.mdWOTemplateRev ? this.dataObject.mdWOTemplateRev : null,
            "routeType":               this.dataObject.mdRoutingType ? this.dataObject.mdRoutingType : null,
            'planNumber':              this.dataObject.planNumber,
            'planRevision':            this.dataObject.planRevision,
            'alternate':               this.dataObject.alternate,
            'priority':                this.dataObject.priority,
            'taskName':                this.dataObject.taskName || null,
            'planningGroup':           this.dataObject.planningGroup || null,
            'lotCode':                 this.dataObject.lotCode ? this.dataObject.lotCode : null,
            'projectPriorityRating':   this.dataObject.projectPriorityRating || null,
            'prioritySequence':        this.dataObject.prioritySequence || null,
            'hostWorkOrderPriority':   this.dataObject.hostWorkOrderPriority || null,
            'groupNumber':             this.dataObject.groupNumber ? this.dataObject.groupNumber : null,
            'defaultBuildTo':          this.dataObject.defaultBuildTo ? this.dataObject.defaultBuildTo : null,
            'subassembly':             this.dataObject.subassembly ? this.dataObject.subassembly : null,
            'rawMaterial':             this.dataObject.rawMaterial ? this.dataObject.rawMaterial : null,
            'commonStock':             this.dataObject.commonStock ? this.dataObject.commonStock : null,
            'projAbbrev':              this.dataObject.projAbbrev ? this.dataObject.projAbbrev : null,
            'currentSNAssignment':     this.dataObject.mdCurrentSNAssignment == true ? 'T' : (this.dataObject.mdCurrentSNAssignment == false ? 'F' : this.dataObject.mdCurrentSNAssignment)
        };
    }

    clearAllFields() {
        this.dataObject.mdWorkOrder = "";
        this.dataObject.mdWOStatus = [];
        this.dataObject.mdWOType = "";
        this.dataObject.mdPartNumber = "";
        this.dataObject.mdPartRevision = "";
        this.dataObject.mdSNPatternFormat = "";
        this.dataObject.mdDateAddedToSystem = "";
        this.dataObject.mdSubJobNumber = "";
        this.dataObject.mdCustomerNumber = "";
        this.dataObject.mdOrderQty = "";
        // date released
        this.dataObject.mdDateCompletionScheduled = "";
        this.dataObject.mdContract = "";
        this.dataObject.mdWOPriority = "";
        this.dataObject.mdWOOffset = "";
        this.dataObject.mdPlanner = "";
        this.dataObject.mdProject = "";
        this.dataObject.mdBOMConfigID = "";
        this.dataObject.mdProductGroup = "";
        this.dataObject.mdProdSubGroup = "";
        this.dataObject.mdAcctClassCode = "";
        this.dataObject.mdRepairNum = "";
        this.dataObject.mdWorkSupervisor = "";
        this.dataObject.mdFracasIdentifier = "";
        this.dataObject.mdWareHouse = "";
        this.dataObject.mdSerialNumber = "";
        this.dataObject.mdCurrentSNAssignment = undefined;
        this.dataObject.mdPartStandardCost = "";
        this.dataObject.mdActualCost = "";
        this.dataObject.mdTotalIncurCost = "";
        this.dataObject.mdRoutingTemplateUsed = "";
        this.dataObject.mdRoutingTemplateRev = "";
        this.dataObject.mdRoutingNum = "";
        this.dataObject.mdMRPRev = "";
        this.dataObject.routingReleased = undefined;
        this.dataObject.fromHost = undefined;
        this.dataObject.mdWOTemplateUsed = "";
        this.dataObject.mdWOTemplateRev = "";
        this.dataObject.mdRoutingType = "";
        this.dataObject.mdDateReleasedFrom = null;
        this.dataObject.mdDateReleasedTo = null;
        this.dataObject.mdDateCompletionScheduledFrom = null;
        this.dataObject.mdDateCompletionScheduledTo = null;
        this.dataObject.mdDateAddedToSystemFrom = null;
        this.dataObject.mdDateAddedToSystemTo = null;
        this.dataObject.planNumber = "";
        this.dataObject.planRevision = "";
        this.dataObject.alternate = "";
        this.dataObject.taskName = "";
        this.dataObject.planningGroup = "";
        this.dataObject.lotCode = "";
        this.dataObject.groupNumber = "";
        this.dataObject.priority = "";
        this.dataObject.projectPriorityRating = "";
        this.dataObject.prioritySequence = "";
        this.dataObject.hostWorkOrderPriority = "";
        this.dataObject.mdActive = true;
    }

    selectAllOpenStatus() {
        if (!this.allOpenStatusSelected) {
            this.selectedWOStatusList = [
                {
                    "key":     "REL",
                    "display": "Released"
                },
                {
                    "key":     "WIP",
                    "display": "Started"
                }
            ];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.selectedWOStatusList = [];
            this.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        }
    }
}

export default WOQueryController;
