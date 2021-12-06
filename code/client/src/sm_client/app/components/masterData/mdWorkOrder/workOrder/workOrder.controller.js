// LINT_TAG AAB6BA6AA4FAABA33D6C01238E21069F9A751665026E57DBACFB9D2E104E987E
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
//import MDWorkOrderController from '../mdWorkOrder.controller';
import MasterDataController from '../../masterData.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProjectFindForm } from '../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../common/contractFindForm/contractFindForm.controller';
import { openProductGroupFindForm } from '../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class WorkOrderController extends MasterDataController {
    constructor(workOrderService, dataService, $state, mdworkorderdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('workOrder', dataService, mdworkorderdomain, workOrderService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.userData = dataService.getUser().getUserData();
        this.domain = mdworkorderdomain;
        this.workOrderService = workOrderService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.workOrderData = {};
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};
        let self = this;
        self.partNumberMRUValues = self.dataService.getMRUList('partNumberMRU');
        self.customerNumberMRUValues = self.dataService.getMRUList('customerNumberMRU');
        self.workOrderMRUValues = self.dataService.getMRUList('workOrderMRU');
        $scope.$on('tip:logout', () => {
            $log.info("workOrder tip:logout");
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

        $scope.$on('WO_RECORD_CHANGED', function () {
            self.activate();
        });

        $scope.$on('WORK_ORDER_SAVE', function (event, arg) {
            self.saveRecord();
        });

        $scope.$on('WORK_ORDER_CHANGED', function (event, arg) {
            self.domain.newRecord = false;
            self.activate();
        });

        $scope.$on('WORK_ORDER_CREATE', function (event, arg) {
            self.activate();
        });

        this.checkBoxValueChanged = () =>{
            self.dataChanged();
        };

        $scope.$on('$stateChangeStart', function(event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessWorkOrder').modal('show');
            }
        });

        this.activate();
        let partNumTemp = document.getElementById("partNumber");
        if (partNumTemp) {
            partNumTemp.onchange = function () {
                if (!self.isDataLoading) {
                    self.pnChanged = true;
                    self.isPnMessageFromSave = false;
                    self.skipPartValidation = false;
                }
                self.dataChanged();
            };
        }
    }

    activate() {
        let self = this;
        this.isDataLoading = true;
        if (this.domain.selectedListRow && !this.domain.newRecord) {
            this.workOrderData = angular.copy(this.domain.selectedListRow);
        } else if (this.domain.newRecord) {
            this.domain.selectedListRow.planApprovalStatus = "APPROVED";
            this.workOrderData = {};
            this.workOrderData.whoModifiedRouting = this.userData.loginId;
            this.workOrderData.planApprovalStatus = "APPROVED";
            let currentDate = new Date();
            currentDate = this.frmtDateDetailedToDate(currentDate);
            this.workOrderData.dateModifiedRouting = currentDate;
        }
        this.getWoStepRelationData();
        this.loadDefaultData();
        this.convertDate();
        this.checkViewOnlyState();
        this.duplicateWO = false;
        this.isOrderQtyBlank = false;
        this.skipSpecificRouting = true;
        this.isPnMessageFromSave = false;
        this.pnChanged = false;
        this.mfgPlan = null;
        if (this.domain.newRecord) {
            this.populateFields();
        }
        setTimeout(function() {
            self.isDataLoading = false;
        }, 600);
        this.getProjectData(false);
        this.getWorkOrderAssociatedPlan();
    }

    dataChanged(evnt) {
        if (!this.isDataLoading) {
            this.domain.recordEdited = true;
        }
    }

    loadDefaultData() {
        this.workOrderStatusList = [
            { "id": "REL", "name": "REL Released" },
            { "id": "WIP", "name": "WIP Work In Progress" },
            { "id": "CLS", "name": "CLS Closed" }
        ];
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.workOrderService.getPreWOQueryData(params).then(data => {
            $log.info("getPreWOQueryData: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessWorkOrder').modal('show');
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
                if (data.typeList) {
                    let tempList = [];
                    if (data.typeList.length && !this.workOrderData.workOrderType) {
                        this.workOrderData.workOrderType = data.typeList[0].workOrderType;
                    }
                    data.typeList.forEach( function(item) {
                        let obj = {};
                        obj.id = item.workOrderType;
                        obj.name = item.workOrderType + (item.workOrderTypeDesc ? " - " + item.workOrderTypeDesc : "");
                        tempList.push(obj);
                    });
                    this.typeList = tempList.sort((a, b) => (a.name > b.name) ? 1 : -1);
                }
            }
        });
    }

    populateFields () {
        if (!this.workOrderData.workOrderStatus) {
            this.workOrderData.workOrderStatus = 'REL';
        }
    }

    completeWO() {
        this.orderCloseValidation(true);
    }

    saveRecord() {
        var self = this;
        if (this.isManufacturingPlanRequired() && this.isNullOrEmpty(this.workOrderData.partRevision)) {
            this.messageDialogBoxService.show(this.getVariMessage('PARTREV_REQUIRED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                self.setFieldFocus("partRevision");
            });
        } else if (this.isManufacturingPlanRequired() && this.isNullOrEmpty(this.workOrderData.mrpRouteRev)) {
            this.messageDialogBoxService.show(this.getVariMessage('ENTER_MRP_REVISION'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                self.setFieldFocus("mrpRouteRev");
            });
        } else if ((!this.workOrderData.orderQty && this.workOrderData.orderQty !== 0) || this.workOrderData.orderQty == 0) {
            this.warningMessage = this.vari[0].ENTER_ORDER_QTY;
            angular.element('#warningMessWorkOrder').modal('show');
            this.isOrderQtyBlank = true;
        } else if (this.workOrderData.orderQty < 0) {
            this.warningMessage = this.vari[0].ENTER_POSITIVE_ORDER_QTY;
            angular.element('#warningMessWorkOrder').modal('show');
            this.isOrderQtyBlank = true;
        } else if (!this.skipPartValidation && this.pnChanged && !this.isPnMessageFromSave) {
            this.isPnMessageFromSave = true;
            this.warningMessage = this.vari[0].YES_NO_PART_NUMBER;
            angular.element('#partNumYesNoModel').modal('show');
        } else {
            let params = {
                "businessUnit":         this.userData.businessUnit,
                "isNew":                this.domain.newRecord,
                "specificRoutingInit":  this.specificRoutingInit,
                "skipSpecificRouting":  this.skipSpecificRouting,
                "workOrderRecord":      this.convertDatesForServer(this.workOrderData),
                "woOperationStepsList": this.opStepListGridData,
                "priority":             this.workOrderData.priority
            };
            if (this.domain.newRecord && this.workOrderData.workOrder) {
                this.dataService.addMRUEntry('workOrderMRU', this.workOrderData.workOrder);
            }
            if (this.workOrderData.partNumber) {
                this.dataService.addMRUEntry('partNumberMRU', this.workOrderData.partNumber);
            }
            if (this.workOrderData.customerId) {
                this.dataService.addMRUEntry('customerNumberMRU', this.workOrderData.customerId);
            }
            this.dataService.saveOrUpdateWorkOrderData(params).then(data => {
                $log.info('woList: ', data);
                if (data.data.message) {
                    if (data.data.message == "DUPLICATE_WORK_ORDER") {
                        self.warningMessage = self.vari[0].DUPLICATE_WORK_ORDER_EXISTS;
                        angular.element('#warningMessWorkOrder').modal('show');
                        self.duplicateWO = true;
                    } else if (data.data.message == "WANT_TO_CREATE_WO_SPECIFIC_ROUTING_USING_ROUTE_CODE") {
                        let routeCode = data.data.routeCodeSn;
                        self.warningMessage = self.vari[0].WANT_TO_CREATE_WO_SPECIFIC_ROUTING_USING_ROUTE_CODE;
                        self.warningMessage = self.warningMessage.replace("%1%", routeCode);
                        angular.element('#createSpecificRoutingYesNo').modal('show');
                        self.specificRoutingInit = false;
                        self.skipSpecificRouting = true;
                    } else if (data.data.message == "ROUTE_ASSOCIATED_WITH_ITEM_MASTER_NOT_FOUND") {
                        let routeCode = data.data.routeCodeSn;
                        self.warningMessage = self.getVariMessage(data.data.message);
                        self.warningMessage = self.warningMessage.replace("%1%", routeCode);
                        angular.element('#warningMessWorkOrder').modal('show');
                    } else {
                        self.warningMessage = self.getVariMessage(data.data.message);
                        angular.element('#warningMessWorkOrder').modal('show');
                    }
                } else {
                    if (data.data.workOrderManufacturingPlan && data.data.workOrderManufacturingPlan.message) {
                        this.warningMessage = this.getVariMessage(data.data.workOrderManufacturingPlan.message);
                        angular.element("#warningMessWorkOrder").modal('show');
                    }

                    let params1 = {
                        "businessUnit": this.userData.businessUnit,
                        "workOrder":    this.workOrderData.workOrder
                    };
                    this.workOrderService.getWorkOrder(params1).then(data1 => {
                        if (data1.message) {
                            this.warningMessage = this.vari[0][data1.message] ? this.vari[0][data1.message] : data1.message;
                            angular.element('#warningMessWorkOrder').modal('show');
                        } else {
                            this.isDataLoading = true;
                            if (self.domain.selectedListRow == null) {
                                self.domain.selectedListRow = {};
                            }
                            if (data1.workOrder == null) {
                                data1.workOrder = {};
                            }
                            self.domain.selectedListRow = {
                                ...self.workOrderData,
                                ...data1.workOrder
                            };
                            if (self.domain.newRecord == true) {
                                self.domain.currentGridResults.push(angular.copy(self.domain.selectedListRow));
                                self.domain.currentWoRecordIndex = (self.domain.currentGridResults.length - 1);
                            } else {
                                self.domain.currentGridResults[self.domain.currentWoRecordIndex] = angular.copy(self.domain.selectedListRow);
                            }
                            self.domain.selectedListRow.priority = params.priority;
                            this.workOrderData = angular.copy(this.domain.selectedListRow);
                            this.convertDates(this.workOrderData);
                            this.opStepListGridData = data.data.woOperationStepsList;
                            self.domain.newRecord = false;
                            self.domain.recordEdited = false;
                            self.skipSpecificRouting = true;
                            self.specificRoutingInit = false;
                            setTimeout(() => {
                                this.isDataLoading = false;
                            }, 600);
                            this.getProjectData(false);
                        }
                    });
                }
            });
        }
    }

    checkViewOnlyState() {
        this.viewOnlyState = this.domain.screenIsViewOnly || (
            this.workOrderData &&
            this.workOrderData.businessUnit &&
            this.workOrderData.businessUnit != this.userData.businessUnit);

        if (!this.domain.active && !this.domain.newRecord) {
            this.viewOnlyState = true;
        }
    }

    okClick() {
        let self = this;
        if (this.duplicateWO) {
            self.setFieldFocus("workOrder");
        } else if (this.isOrderQtyBlank) {
            self.setFieldFocus("orderQty");
        }
    }

    setFieldFocus(fieldId) {
        setTimeout(function() {
            $('#' + fieldId).focus();
        }, 200);
    }

    createSpecificRoutingYes() {
        angular.element('#createSpecificRoutingYesNo').modal('hide');
        this.skipSpecificRouting = false;
        this.saveRecord();
    }

    createSpecificRoutingNo() {
        angular.element('#createSpecificRoutingYesNo').modal('hide');
        this.skipSpecificRouting = true;
        this.saveRecord();
    }

    validateAndPopulatePartNumData() {
        if (this.workOrderData.partNumber && this.workOrderData.partNumber != "") {
            this.workOrderData.partNumber = this.workOrderData.partNumber.toUpperCase();
            if (!this.skipPartValidation && this.pnChanged) {
                this.validatePartNumAndPopulateData();
            }
        } else {
            this.mfgPlan = null;
            this.clearPartAssociatedData();
        }
    }

    useRoutingTmplt() {
        this.useWorkOrderRouting = false;
        this.useRoutingTemp = true;
        this.warningMessage = this.vari[0].ROUTING_ALREADY_EXISTS;
        angular.element('#createRoutingYesNo').modal('show');
    }

    useWorkOrderRoutingTmplt() {
        this.useRoutingTemplate = false;
        this.useWORouting = true;
        this.warningMessage = this.vari[0].ROUTING_ALREADY_EXISTS;
        angular.element('#createRoutingYesNo').modal('show');
    }

    createRoutingYes() {
        angular.element('#createRoutingYesNo').modal('hide');
        if (this.useRoutingTemp) {
            this.openRouteCode();
            this.useRoutingTemp = false;
        } else if (this.useWORouting) {
            this.queryWorkOrderRouting();
            this.useWORouting = false;
        }
    }

    createRoutingNo() {
        angular.element('#createRoutingYesNo').modal('hide');
        this.useRoutingTemp = false;
        this.useWORouting = false;
    }

    populatePartData(pn) {
        $log.info("populatePartData: ", pn);
        this.workOrderData.partRevision = pn.partRevision;
        if ( pn.snPattern ) {
            this.workOrderData.snPattern = pn.snPattern;
        }
        this.workOrderData.partStdCost = pn.partStdCost;
        this.workOrderData.planner = pn.partPlanner;
        this.workOrderData.productGroup = pn.prodGroup;
        this.workOrderData.productSubgroup = pn.productSubgroup;
        this.workOrderData.routeCodeSn = pn.routeCodeSn;
        if (pn.fracasIdentifier) {
            this.workOrderData.fracasIdentifier = pn.fracasIdentifier;
        }
        this.skipPartValidation = true;
        this.specificRoutingInit = true;
        this.workOrderData.manufacturingPlanRequired = lodash.get(pn, 'manufacturingPlanRequired', 'F');
        this.getWorkOrderAssociatedPlan();
    }

    validatePartNumAndPopulateData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.workOrderData.partNumber ? this.workOrderData.partNumber.toUpperCase() : "",
            "workOrder":    this.workOrderData.workOrder ? this.workOrderData.workOrder.toUpperCase() : ""
        };
        this.dataService.validatePartNumAndPopulateData(params).then(data => {
            $log.info('partValidateAndData: ', data);
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessWorkOrder').modal('show');
            } else {
                if (data.data.isValid == false) {
                    this.warningMessage = this.vari[0].YES_NO_PART_NUMBER;
                    this.skipPartValidation = false;
                    this.mfgPlan = null;
                    // this. validPnQuestionAsked = true;
                    angular.element('#partNumYesNoModel').modal('show');
                } else {
                    this.populatePartData(data.data);
                }
            }
        });
    }

    clearPartAssociatedData() {
        this.workOrderData.partRevision = "";
        this.workOrderData.snPattern = "";
        this.workOrderData.partStdCost = "";
        this.workOrderData.planner = "";
        this.workOrderData.productGroup = "";
        this.workOrderData.productSubgroup = "";
        this.workOrderData.fracasIdentifier = "";
        this.specificRoutingInit = false;
    }

    partNumValidateYes() {
        angular.element('#partNumYesNoModel').modal('hide');
        this.skipPartValidation = true;
        if (this.isPnMessageFromSave) {
            this.saveRecord();
        }
    }

    partNumValidateNo() {
        angular.element('#partNumYesNoModel').modal('hide');
        this.skipPartValidation = false;
        $('#partNumber').focus();
    }

    //Start Find Forms
    queryWorkOrder() {
        this.findFormLoaded.tipWorkOrderFindForm = true;
        this.timeout(() => {
            this.queryWO = true;
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this);
        }, 0);
    }

    queryWorkOrderTemplateUsed() {
        this.findFormLoaded.tipWorkOrderFindForm = true;
        this.timeout(() => {
            this.queryWO = false;
            this.queryWOTemplateUsed = true;
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this);
        }, 0);
    }

    queryWorkOrderRouting() {
        this.findFormLoaded.tipWorkOrderFindForm = true;
        this.timeout(() => {
            this.queryWO = false;
            this.queryWOTemplateUsed = false;
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this);
        }, 0);
    }

    selectWorkOrderFind(data) {
        let self = this;
        angular.element('#WorkOrderFind').modal('hide');
        if (this.queryWO) {
            this.domain.currentWorkOrderData.workOrder = data.workOrder;
        } else if (this.queryWOTemplateUsed) {
            this.domain.currentWorkOrderData.woRoutingTemplate = data.workOrder;
        } else {
            if (data.workOrder) {
                let params = {
                    "workOrder":    data.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.dataService.getWorkOrder(params).then(data1 => {
                    data = data1.data;
                    if (data.message) {
                        self.warningMessage = self.getVariMessage(data.message);
                        angular.element('#warningMessWorkOrder').modal('show');
                    } else if (data.workOrder) {
                        let woData = data.workOrder;
                        self.domain.currentWorkOrderData.woRoutingTemplate = woData.workOrder;
                        self.warningMessage = self.vari[0].OPERATION_STEP_APPLIED_WO;
                        self.warningMessage = self.warningMessage.replace("%1%", woData.workOrder);
                        angular.element('#warningMessWorkOrder').modal('show');
                        self.workOrderData.woRoutingTemplate = woData.workOrder;
                        self.workOrderData.woRoutingTemplateRev = woData.routeRev;
                        self.workOrderData.templateRoutingSeqIdUsed = "";
                        self.workOrderData.templateRouteCodeUsed = "";
                        self.workOrderData.templateRouteRevUsed = "";
                        self.workOrderData.templateRouteNumberUsed = "";
                        self.workOrderData.mrpRouteRev = "";
                        self.skipSpecificRouting = false;
                        self.domain.recordEdited = true;
                        self.getWorkOrderAssociatedPlan();
                    }
                });
            }
        }
    }

    insertPartNumber() {
        this.findFormLoaded.tipPartNumberFindForm = true;
        this.timeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(data) {
        angular.element('#partNumberQuery').modal('hide');
        this.workOrderData.partNumber = data[0].partNumber;
        this.populatePartData(data[0]);
        this.dataChanged();
        // this.validateAndPopulatePartNumData();
    }

    openProjectFindForm() {
        this.findFormLoaded.tipProjectFindForm = true;
        this.timeout(() => {
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this, null);
        }, 0);
    }

    projectFindFormGridClickOK(data) {
        angular.element('#projectQuery').modal('hide');
        this.workOrderData.project = data[0].project;
        this.workOrderData.contract = data[0].contract;
        this.workOrderData.woPriority = data[0].priorityRating;
        this.workOrderData.projectDesc = data[0].projectDesc;
        this.dataChanged();
    }

    openContractFindForm() {
        this.findFormLoaded.tipContractFindForm = true;
        this.timeout(() => {
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK (data) {
        angular.element('#contractQuery').modal('hide');
        this.workOrderData.contract = data[0].contract;
        this.dataChanged();
    }

    queryProductGroup() {
        this.findFormLoaded.tipProductGroupFindForm = true;
        this.timeout(() => {
            angular.element('#productGroupQuery').modal('show');
            openProductGroupFindForm(this);
        }, 0);
    }

    productGroupFindFormGridClickOK(data) {
        angular.element('#productGroupQuery').modal('hide');
        this.workOrderData.productGroup = data[0].productGroup;
        this.dataChanged();
    }

    openProductSubGroupFindForm() {
        this.findFormLoaded.tipProductSubGroupFindForm = true;
        this.timeout(() => {
            angular.element('#productSubGroupQuery').modal('show');
            openProductSubGroupFindForm(this);
        }, 0);
    }

    productSubGroupFindFormGridClickOK(data) {
        angular.element('#productSubGroupQuery').modal('hide');
        this.workOrderData.productSubgroup = data[0].productSubgroup;
        this.dataChanged();
    }

    openCustomerFindForm() {
        this.findFormLoaded.tipCustomerFindForm = true;
        this.timeout(() => {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(data) {
        angular.element('#customerQuery').modal('hide');
        this.workOrderData.customerId = data[0].customer;
        this.dataChanged();
    }

    openRouteCode() {
        this.findFormLoaded.tipRouteCodeFindForm = true;
        this.timeout(() => {
            angular.element("#routeCodeQuery").modal("show");
            openRouteCodeFindForm(this, null, null, null, "APPROVED");
        }, 0);
    }

    routeCodeFindFormGridClickOK(routeCodeRowData) {
        angular.element("#routeCodeQuery").modal("hide");
        this.warningMessage = this.vari[0].ROUTING_TEMPLATE_APPLIED_WO;
        this.warningMessage = this.warningMessage.replace("%1%", routeCodeRowData.routeCode);
        angular.element('#warningMessWorkOrder').modal('show');
        this.workOrderData.templateRouteCodeUsed = routeCodeRowData.routeCode;
        this.workOrderData.templateRouteRevUsed = routeCodeRowData.routeRev;// May be it's a counter.
        this.workOrderData.templateRouteNumberUsed = routeCodeRowData.routeNumber;
        this.workOrderData.templateRoutingSeqIdUsed = routeCodeRowData.routingSequenceId;
        //this.workOrderData.mrpRouteRev = routeCodeRowData.mrpRouteRev;
        this.workOrderData.planNumber = routeCodeRowData.planNumber;
        this.workOrderData.planRevision = routeCodeRowData.planRevision;
        this.workOrderData.woRoutingTemplate = "";
        this.workOrderData.woRoutingTemplateRev = "";
        this.skipSpecificRouting = false;
        this.domain.recordEdited = true;
        this.dataChanged();
        this.getWorkOrderAssociatedPlan();
    }

    // End Find Form

    convertDate() {
        this.dateModifiedRouting = this.dateToFrmtDateDetailed(this.workOrderData.dateModifiedRouting);
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.workOrderData.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR);
    }

    drilldownPlanner() {
        this.viewInfoDrilldown(this.workOrderData.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    getWoStepRelationData() {
        this.opStepListGridData = [];
        if (this.domain.selectedListRow && this.domain.selectedListRow.workOrder) {
            let params = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "routeRev":     this.domain.selectedListRow.routeRev,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            this.dataService.getWoOpStepRel(params)
                .then(data => {
                    $log.info('operationList: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#warningMessWorkOrder').modal('show');
                    } else {
                        this.opStepListGridData = data.data.woOpStepList;
                    }
                });
        }
    }

    orderCloseValidation(completeWorkOrder) {
        let params = {
            "orderNum":     this.domain.selectedListRow.workOrder,
            "businessUnit": this.domain.selectedListRow.businessUnit
        };

        this.dataService.woCloseValidation(params)
            .then(data => {
                $log.info('operationList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessWorkOrder').modal('show');
                } else {
                    this.orderCloseValidationResultsList = data.data.results;
                    this.woCanClose = data.data.canClose;

                    if (this.woCanClose == "N" &&  this.orderCloseValidationResultsList.length > 0) {
                        let message;
                        let finalMessage = "";
                        for (let i = 0; i < this.orderCloseValidationResultsList.length; i++) {
                            message = this.orderCloseValidationResultsList[i];
                            finalMessage = finalMessage + "\n" + message;
                        }
                        this.warningMessage = finalMessage;
                        angular.element('#warningMessWorkOrder').modal('show');
                    } else if (completeWorkOrder && this.woCanClose != "N") {
                        this.workOrderData.workOrderStatus = "CLS";
                        this.saveRecord();
                    } else if (!completeWorkOrder && this.woCanClose == "Y") {
                        this.warningMessage = this.vari[0].WORK_ORDER_CAN_BE_CLOSED;
                        angular.element('#warningMessWorkOrder').modal('show');
                    }
                }
            });
    }

    openLoginIdFindForm() {
        this.findFormLoaded.tipLoginIdFindForm = true;
        this.timeout(() => {
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this);
        }, 0);
    }

    loginIdFindFormGridClickOK(selectedRows) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRows && selectedRows[0] && selectedRows[0].loginId) {
            this.workOrderData.workSupervisor = selectedRows[0].loginId;
            this.dataChanged();
        }
    }

    getProjectData(isProjectChanged) {
        if (!this.isNullOrEmpty(this.workOrderData.project)) {
            let params = {
                "project":      this.workOrderData.project,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element('#warningMessWorkOrder').modal('show');
                } else {
                    let projectList = data.data.projectList;
                    if (projectList && projectList.length > 0) {
                        this.workOrderData.projectDesc = projectList[0].projectDesc;
                        if (isProjectChanged) {
                            this.workOrderData.contract = projectList[0].contract;
                            this.workOrderData.woPriority = projectList[0].priorityRating;
                        }
                    }
                }
            });
        }
    }

    isManufacturingPlanRequired() {
        return lodash.get(this, 'workOrderData.manufacturingPlanRequired', 'F') === 'T';
    }

    enableRoutingTemplateAndWoRoutingBtn() {
        return (
            (this.workOrderData.workOrder && !this.isManufacturingPlanRequired()) ||
            (this.isManufacturingPlanRequired() && this.mfgPlan && this.mfgPlan.planApprovalStatus === 'APPROVED') ||
            (this.isManufacturingPlanRequired() && this.mfgPlan && this.mfgPlan.planApprovalStatus !== 'APPROVED' && this.mfgPlan.priorPlanOnHold !== 'T')
        );
    }

    disableRoutingTemplateAndWoRoutingBtn() {
        return (
            this.viewOnlyState ||
            this.domain.newRecord ||
            !this.workOrderData.workOrder ||
            (this.isManufacturingPlanRequired() && this.mfgPlan && this.mfgPlan.planApprovalStatus !== 'APPROVED' && this.mfgPlan.priorPlanOnHold === 'T') ||
            !this.enableRoutingTemplateAndWoRoutingBtn()
        );
    }

    getWorkOrderAssociatedPlan() {
        let self = this;

        if (self.domain.newRecord || self.isNullOrEmpty(self.workOrderData.partNumber)) {
            return;
        }

        let params = {
            "partNumber":   self.workOrderData.partNumber,
            "partRevision": self.workOrderData.partRevision,
            "alternate":    self.workOrderData.alternate,
            "mrpRouteRev":  self.workOrderData.mrpRouteRev,
            "businessUnit": self.userData.businessUnit
        };
        self.workOrderService.getWorkOrderAssociatedPlan(params).then(data => {
            if (data.message) {
                self.messageDialogBoxService.show(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.mfgPlan = data.mfgPlan;
            }
        });
    }
}

export default WorkOrderController;
