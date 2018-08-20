// LINT_TAG 65F0E67474317BE2E0F4525E4088156A76FE850D9617ACCA8E3FD5707FE090D7
'use strict';
import $log from 'hlog';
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
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class WorkOrderController extends MasterDataController {
    constructor(workOrderService, dataService, $state, mdworkorderdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('workOrder', dataService, mdworkorderdomain, workOrderService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.userData = dataService.getUser().getUserData();
        this.domain = mdworkorderdomain;
        this.workOrderService = workOrderService;
        this.parentScope = $scope.$parent.$parent.vm;
        if (this.domain.currentWorkOrderData === undefined || this.domain.currentWorkOrderData === null) {
            this.domain.currentWorkOrderData = {};
        }

        let self = this;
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
            self.domain.currentWorkOrderData = self.domain.selectedListRow;
            self.domain.alreadyCreated = true;
        });

        $scope.$on('WORK_ORDER_CREATE', function (event, arg) {
            self.activate();
        });

        this.activate();
    }

    activate() {
        if(this.domain.selectedListRow) {
            this.domain.currentWorkOrderData = this.domain.selectedListRow        
        }
        this.loadDefaultData();
        this.checkViewOnlyState();
        this.duplicateWO = false;
        this.isOrderQtyBlank = false;
        this.skipSpecificRouting = false;
        if(this.domain.newRecord && !this.domain.alreadyCreated) {
            this.domain.currentWorkOrderData = {};
            this.populateFields();
            this.domain.alreadyCreated = true;
        }
    }

    loadDefaultData() {
        this.workOrderStatusList = [
            {"id":"REL", "name":"REL Released"},
            {"id":"WIP", "name":"WIP Work In Progress"}, 
            {"id":"CLS", "name":"CLS Closed"}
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
                    data.typeList.forEach( function(item) {
                        let obj = {};
                        obj.id = item.workOrderType;
                        obj.name = (item.workOrderTypeDesc ? item.workOrderTypeDesc : item.workOrderType);
                        tempList.push(obj);
                    });
                    this.typeList = tempList;
                }
            }
        });

    }

    populateFields () {
        if(!this.domain.currentWorkOrderData.workOrderStatus) {
            this.domain.currentWorkOrderData.workOrderStatus = 'REL';
        }
        if(!this.domain.currentWorkOrderData.workOrderType) {
            this.domain.currentWorkOrderData.workOrderType = 'P';
        }
    }

    saveRecord() {
        if (!this.domain.currentWorkOrderData.orderQty && this.domain.currentWorkOrderData.orderQty !== 0 ) {
            this.warningMessage = this.vari[0].ENTER_ORDER_QTY;
            angular.element('#warningMessWorkOrder').modal('show');
            this.isOrderQtyBlank = true;
        }else if(!this.skipPartValidation){
            this.warningMessage = this.vari[0].YES_NO_PART_NUMBER;
            angular.element('#partNumYesNoModel').modal('show');
        }else {
            let params = {
                businessUnit: this.userData.businessUnit,
                isNew: this.domain.newRecord,
                skipSpecificRouting: this.skipSpecificRouting,
                workOrderRecord: this.domain.currentWorkOrderData,
            }
            var self = this;
            this.dataService.saveOrUpdateWorkOrderData(params).then(data => {
                $log.info('woList: ', data);
                if (data.data.message) {
                    if (data.data.message == "DUPLICATE_WORK_ORDER") {
                        self.warningMessage = self.vari[0].DUPLICATE_WORK_ORDER_EXISTS;
                        angular.element('#warningMessWorkOrder').modal('show');
                        self.duplicateWO = true;
                    }else if(data.data.message == "WANT_TO_CREATE_WO_SPECIFIC_ROUTING_USING_ROUTE_CODE"){
                        let routeCode = data.data.routeCodeSn;
                        self.warningMessage = self.vari[0].WANT_TO_CREATE_WO_SPECIFIC_ROUTING_USING_ROUTE_CODE;
                        self.warningMessage = self.warningMessage.replace("%1%", routeCode);
                        angular.element('#createSpecificRoutingYesNo').modal('show');
                        self.skipSpecificRouting = false;
                    } else {
                        self.warningMessage = self.getVariMessage(data.data.message);
                        angular.element('#warningMessWorkOrder').modal('show');
                    }
                } else {
                    if (self.domain.newRecord == true) {
                        self.domain.currentGridResults.push(data.data.workOrderRecord);
                        self.domain.currentWoRecordIndex = (self.domain.currentGridResults.length - 1);
                        self.domain.selectedListRow = data.data.workOrderRecord;
                    } else {
                        self.domain.currentGridResults[self.domain.currentWoRecordIndex] = data.data.workOrderRecord;
                        self.domain.selectedListRow = data.data.workOrderRecord;
                    }
                    self.domain.newRecord = false;
                    self.domain.alreadyCreated = true;
                    self.domain.recordEdited = false;
                }
            });
        }

    }

    checkViewOnlyState() {
        this.viewOnlyState = false;
        if (!this.domain.active) {
            this.viewOnlyState = true;
        }
    }

    okClick() {
        if (this.duplicateWO) {
            angular.element('#warningMessWorkOrder').on('hidden.bs.modal', (e) => {
                $('#workOrder').focus();
            });
        } else if (this.isOrderQtyBlank) {
            angular.element('#warningMessWorkOrder').on('hidden.bs.modal', (e) => {
                $('#orderQty').focus();
            });
        }
    }

    createSpecificRoutingYes(){
        angular.element('#createSpecificRoutingYesNo').modal('hide');
        this.skipSpecificRouting = false;
    }

    createSpecificRoutingNo(){
        angular.element('#createSpecificRoutingYesNo').modal('hide');
        this.skipSpecificRouting = true;
    }

    validateAndPopulatePartNumData(){
        if(this.domain.currentWorkOrderData.partNumber){
            this.validatePartNumAndPopulateData();
        }else {
            this.clearPartAssociatedData();
        }

    }

    useRoutingTemplate(){
        this.useRoutingTemplate = true;
        this.warningMessage = this.vari[0].ROUTING_ALREADY_EXISTS;
        angular.element('#createRoutingYesNo').modal('show');
    }

    useWorkOrderRouting(){
        this.useWorkOrderRouting = true;
        this.warningMessage = this.vari[0].ROUTING_ALREADY_EXISTS;
        angular.element('#createRoutingYesNo').modal('show');
    }

    createRoutingYes(){
        angular.element('#createRoutingYesNo').modal('hide');
        if(this.useRoutingTemplate){
            this.openRouteCode();
            this.useRoutingTemplate = false;
        }else if(this.useWorkOrderRouting){
            this.queryWorkOrder();
            this.useWorkOrderRouting = false;
        }
    }

    createRoutingNo(){
        angular.element('#createRoutingYesNo').modal('hide');
    }

    validatePartNumAndPopulateData() {
        let params = {
            businessUnit: this.userData.businessUnit,
            partNumber: this.domain.currentWorkOrderData.partNumber,
            workOrder: this.domain.currentWorkOrderData.workOrder
        }
        this.dataService.validatePartNumAndPopulateData(params)
            .then(data => {
                $log.info('partValidateAndData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessWorkOrder').modal('show');
                } else {
                    if (data.data.isValid == false) {
                        this.warningMessage = this.vari[0].YES_NO_PART_NUMBER;
                        this.skipPartValidation = false;
                        angular.element('#partNumYesNoModel').modal('show');
                    } else {
                        this.domain.currentWorkOrderData.partRevision = data.data.partRevision;
                        this.domain.currentWorkOrderData.snPattern = data.data.snPattern;
                        this.domain.currentWorkOrderData.partStdCost = data.data.partStdCost;
                        this.domain.currentWorkOrderData.planner = data.data.partPlanner;
                        this.domain.currentWorkOrderData.productGroup = data.data.prodGroup;
                        this.domain.currentWorkOrderData.productSubgroup = data.data.productSubgroup;
                        this.domain.currentWorkOrderData.fracasIdentifier = data.data.fracasIdentifier;
                        this.skipPartValidation = true;
                    }
                }
            });
    }

    clearPartAssociatedData(){
        this.domain.currentWorkOrderData.partRevision = "";
        this.domain.currentWorkOrderData.snPattern = "";
        this.domain.currentWorkOrderData.partStdCost = "";
        this.domain.currentWorkOrderData.planner = "";
        this.domain.currentWorkOrderData.productGroup = "";
        this.domain.currentWorkOrderData.productSubgroup = "";
        this.domain.currentWorkOrderData.fracasIdentifier = "";
    }

    partNumValidateYes(){
        angular.element('#partNumYesNoModel').modal('hide');
        this.skipPartValidation = true;
    }

    partNumValidateNo(){
        angular.element('#partNumYesNoModel').modal('hide');
        this.skipPartValidation = false;
        $('#partNumber').focus();
    }

    //Find Forms
    queryWorkOrder() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }
    selectWorkOrderFind (data){
        this.domain.currentWorkOrderData.workOrder = data[0].workOrder;
    }

    insertPartNumber() {
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(data) {
        angular.element('#partNumberQuery').modal('hide');
        this.domain.currentWorkOrderData.partNumber = data[0].partNumber;
        this.validateAndPopulatePartNumData();
    }

    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this, null);
    }

    projectFindFormGridClickOK(data){
        this.domain.currentWorkOrderData.project = data[0].project;
    }

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }

    contractFindFormGridClickOK (data) {
        this.domain.currentWorkOrderData.contract = data[0].contract;
    }
    
    queryProductGroup() {
        angular.element('#productGroupQuery').modal('show');
        openProductGroupFindForm(this);
    }

    productGroupFindFormGridClickOK(data) {
        this.domain.currentWorkOrderData.productGroup = data[0].productGroup;
    }

    openProductSubGroupFindForm() {
        angular.element('#productSubGroupQuery').modal('show');
        openProductSubGroupFindForm(this);
    }

    productSubGroupFindFormGridClickOK(data) {
        this.domain.currentWorkOrderData.productSubGroup = data[0].productSubGroup;
    }
    
    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(data) {
        this.domain.currentWorkOrderData.customerId = data[0].customer;
    }

    openRouteCode() {
        angular.element("#routeCodeQuery").modal("show");
        openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(routeCodeRowData){
        this.warningMessage = this.vari[0].ROUTING_TEMPLATE_APPLIED_WO;
        this.warningMessage = this.warningMessage.replace("%1%", routeCodeRowData.routeCode);
        angular.element('#warningMessWorkOrder').modal('show');
        this.domain.currentWorkOrderData.templateRouteCodeUsed = routeCodeRowData.routeCode;
        this.domain.currentWorkOrderData.templateRouteRevUsed = routeCodeRowData.routeRev;// May be it's a counter.
        this.domain.currentWorkOrderData.templateRouteNumberUsed = routeCodeRowData.routeNumber;
        this.domain.currentWorkOrderData.mrpRouteRev = routeCodeRowData.mrpRouteRev;
        this.domain.currentWorkOrderData.woRoutingTemplate = "";
        this.domain.currentWorkOrderData.woRoutingTemplateRev = "";
    }

    selectWorkOrderFind(data){
        this.warningMessage = OPERATION_STEP_APPLIED_WO;
        this.warningMessage = this.warningMessage.replace("%1%", data.workOrder);
        angular.element('#warningMessWorkOrder').modal('show');
        this.domain.currentWorkOrderData.woRoutingTemplate = data.templateRouteCodeUsed;
        this.domain.currentWorkOrderData.woRoutingTemplateRev = data.templateRouteRevUsed;
        this.domain.currentWorkOrderData.templateRouteCodeUsed = "";
        this.domain.currentWorkOrderData.templateRouteRevUsed = "";
        this.domain.currentWorkOrderData.templateRouteNumberUsed = "";
        this.domain.currentWorkOrderData.mrpRouteRev = "";
    }
}

export default WorkOrderController;
