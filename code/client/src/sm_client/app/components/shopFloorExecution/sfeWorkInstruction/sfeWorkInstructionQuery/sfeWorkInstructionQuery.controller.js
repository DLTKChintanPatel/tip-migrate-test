// LINT_TAG 1164FC048B2C50BA51C696B7285352EE067BFFCA5A346A7280B072BE33594DFA
'use strict';
import sfeWorkInstruction from '../sfeWorkInstruction.controller';
import $log from 'hlog';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProjectFindForm } from '../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../common/contractFindForm/contractFindForm.controller';
import { openProductGroupFindForm } from '../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openNonconformanceFindForm } from '../../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openWorkCenterFindForm } from '../../../common/workCenterFindForm/workCenterFindForm.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';
import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';

class sfeWorkInstructionQueryController extends sfeWorkInstruction {
    constructor ( dataService, shopfloorexecutiondomain, sfeWorkInstructionQueryservice, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super(dataService, shopfloorexecutiondomain, sfeWorkInstructionQueryservice, $state, $stateParams, $q, $scope, $timeout);
        
        this.domain = shopfloorexecutiondomain;
        this.Scope = $scope.vm;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if(!this.domain.workInstructions || !this.domain.workInstructions.queryType){
            this.domain.workInstructions.queryType = "routing"; 
        }

        this.queryData = {};
        this.dataObject = {};

        this.loadDropDownInfo()
    }

    loadDropDownInfo(){
        this.loadFracasIdentifierList();
        this.loadWarehouseList();
        this.loadWoStatusList();
    }

    updateQueryData(type){
        this.queryData = {};
        this.dataObject = {};
        this.domain.workInstructions = {};
        this.domain.workInstructions.header = {};
        this.domain.workInstructions.queryType = type;
    }

    queryRouting(){
        this.domain.workInstructions = {};
        this.domain.workInstructions.header = {};
        this.domain.workInstructions.queryType = "routing"; 

        this.domain.selectedRouting = null;
        let params = {
            businessUnit: this.userData.businessUnit,
            routeCode: this.queryData.routeCode ,
            description: this.queryData.description ,
            routingNumber: this.queryData.routingNumber ,
            routingReleased: this.queryData.routingReleased ,
            routeRev: this.queryData.routeRev ,
            mrpRevision: this.queryData.mrpRevision ,
            alternate: this.queryData.alternate ,
            hostOrganization: this.queryData.hostOrganization ,
            orgRouteCode: this.queryData.orgRouteCode ,
            ncNumber: this.queryData.ncNumber ,
            dateRevised: this.queryData.dateRevised ,
            whoModified: this.queryData.whoModifiedwhoModified ,
            routingType: this.queryData.routingType ,
            operationCode: this.queryData.operationCode ,
            workCenter: this.queryData.workCenter ,
            departmentCode: this.queryData.departmentCode ,
            processCode: this.queryData.processCode ,
            toolNumber: this.queryData.toolNumber ,
            skillLevel: this.queryData.skillLevel ,
            rStatus: "A" ,
        }
        this.dataService.getRoutingList(params)
            .then(data => {
                $log.info('routingList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalWorkInstructionQueryWarningModal').modal('show');
                }
                else{
                    this.domain.workInstructions.routingList = data.data.routeList;
                    this.navigateToListTab();
                }
            });
    }

    clearRouting(){
        this.queryData = {};
        this.queryRouteType = {};
    }

    queryRouteTypeChange(type){
        if(type == 'primary'){
            this.queryRouteType.standard = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.other = false;
            if(this.queryRouteType.primary == true){
              this.queryData.routeType = "P";  
            }else{
                this.queryRouteType.primary = null;
                this.queryRouteType = null;
                this.queryData.routeType = null;
            }   
        }else if(type == 'standard'){
            this.queryRouteType.primary = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.other = false;
            if(this.queryRouteType.standard == true){
                this.queryData.routeType = "S";  
            }else{
                this.queryRouteType = null;
                this.queryData.routeType = null;
            }  
        }else if(type == 'rework'){
            this.queryRouteType.primary = false;
            this.queryRouteType.standard = false;
            this.queryRouteType.other = false;
            if(this.queryRouteType.rework == true){
                this.queryData.routeType = "R";  
            }else{
                this.queryRouteType = null;
                this.queryData.routeType = null;
            }  
        }else if(type == 'other'){
            this.queryRouteType.primary = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.standard = false;
            if(this.queryRouteType.other == true){
                this.queryData.routeType = "O";  
            }else{
                this.queryRouteType = null;
                this.queryData.routeType = null;
            }  
        }else{
            this.queryRouteType = null;
            this.queryData.routeType = null;
        }
    }

    clearAllFields() {
        this.dataObject.mdWorkOrder = "";
        this.dataObject.mdWOStatus = "";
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
        //Serial Number
        //Current SN Assigment only
        this.dataObject.mdPartStandardCost = "";
        this.dataObject.mdActualCost = "";
        this.dataObject.mdTotalIncurCost = "";
        this.dataObject.mdRoutingTemplateUsed = "";
        this.dataObject.mdRoutingTemplateRev = "";
        this.dataObject.mdRoutingNum = "";
        this.dataObject.mdMRPRev = "";
        this.dataObject.routingReleased = "";
        this.dataObject.fromHost = "";
        this.dataObject.mdWOTemplateUsed = "";
        this.dataObject.mdWOTemplateRev = "";
        this.dataObject.mdRoutingType = "";
    }

    queryApply() {
        let params = this.setBaseParams();
        this.dataService.getWOQueryResult( params ).then( data => {
            $log.info( "getWOQueryResult: ", data );
            if ( data.data.message ) {
                this.warningMessage = this.getVariMessage( data.data.message );
                angular.element( '#generalWorkInstructionQueryWarningModal' ).modal( 'show' );
            } else {
                this.domain.workInstructions.workOrderList = data.data.workOrderQueryResult;
                this.navigateToListTab();
            }
        } );
    }

    setBaseParams() {
        return {
            "loginId": this.userData.loginId ? this.userData.loginId : null,
            "businessUnit": this.userData.businessUnit ? this.userData.businessUnit : null,
            "rStatus": this.dataObject.mdActive ? "A" : "I",
            "workOrder": this.dataObject.mdWorkOrder ? this.dataObject.mdWorkOrder : null,
            "workOrderStatus": this.dataObject.mdWOStatus ? this.dataObject.mdWOStatus : null,
            "workOrderType": this.dataObject.mdWOType ? this.dataObject.mdWOType : null,
            "partNumber": this.dataObject.mdPartNumber ? this.dataObject.mdPartNumber : null,
            "partRevision": this.dataObject.mdPartRevision ? this.dataObject.mdPartRevision : null,
            "snPattern": this.dataObject.mdSNPatternFormat ? this.dataObject.mdSNPatternFormat : null,
            "adddate": this.dataObject.mdDateAddedToSystem ? this.dataObject.mdDateAddedToSystem : null,
            "subjobNum": this.dataObject.mdSubJobNumber ? this.dataObject.mdSubJobNumber : null,
            "customerId": this.dataObject.mdCustomerNumber ? this.dataObject.mdCustomerNumber : null,
            "orderQty": this.dataObject.mdOrderQty ? this.dataObject.mdOrderQty : null,
            // date released
            "schCompleteDate": this.dataObject.mdDateCompletionScheduled ? this.dataObject.mdDateCompletionScheduled : null,
            "contract": this.dataObject.mdContract ? this.dataObject.mdContract : null,
            "woPriority": this.dataObject.mdWOPriority ? this.dataObject.mdWOPriority : null,
            "woOffset": this.dataObject.mdWOOffset ? this.dataObject.mdWOOffset : null,
            "planner": this.dataObject.mdPlanner ? this.dataObject.mdPlanner : null,
            "project": this.dataObject.mdProject ? this.dataObject.mdProject : null,
            "bomConfigId": this.dataObject.mdBOMConfigID ? this.dataObject.mdBOMConfigID : null,
            "productGroup": this.dataObject.mdProductGroup ? this.dataObject.mdProductGroup : null,
            "productSubgroup": this.dataObject.mdProdSubGroup ? this.dataObject.mdProdSubGroup : null,
            "acctClassCode": this.dataObject.mdAcctClassCode ? this.dataObject.mdAcctClassCode : null,
            "repairNumber": this.dataObject.mdRepairNum ? this.dataObject.mdRepairNum : null,
            "workSupervisor": this.dataObject.mdWorkSupervisor ? this.dataObject.mdWorkSupervisor : null,
            "fracasIdentifier": this.dataObject.mdFracasIdentifier ? this.dataObject.mdFracasIdentifier : null,
            "warehouse": this.dataObject.mdWareHouse ? this.dataObject.mdWareHouse : null,
            //Serial Number
            //Current SN Assigment only
            "partStdCost": this.dataObject.mdPartStandardCost ? this.dataObject.mdPartStandardCost : null,
            "actualCost": this.dataObject.mdActualCost ? this.dataObject.mdActualCost : null,
            "totalIncurredCost": this.dataObject.mdTotalIncurCost ? this.dataObject.mdTotalIncurCost : null,
            "templateRouteCodeUsed": this.dataObject.mdRoutingTemplateUsed ? this.dataObject.mdRoutingTemplateUsed : null,
            "templateRouteRevUsed": this.dataObject.mdRoutingTemplateRev ? this.dataObject.mdRoutingTemplateRev : null,
            "templateRouteNumberUsed": this.dataObject.mdRoutingNum ? this.dataObject.mdRoutingNum : null,
            "mrpRouteRev": this.dataObject.mdMRPRev ? this.dataObject.mdMRPRev : null,
            "routeReleased": this.dataObject.routingReleased ? this.dataObject.routingReleased : null,
            "routingFromHost": this.dataObject.fromHost ? this.dataObject.fromHost : null,
            "woRoutingTemplate": this.dataObject.mdWOTemplateUsed ? this.dataObject.mdWOTemplateUsed : null,
            "woRoutingTemplateRev": this.dataObject.mdWOTemplateRev ? this.dataObject.mdWOTemplateRev : null,
            "routeType": this.dataObject.mdRoutingType ? this.dataObject.mdRoutingType : null,
        }
    }

    queryWorkOrder() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }

    insertPartNumber() {
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        this.dataObject.mdPartNumber = selectedRow[0].partNumber;
        this.dataObject.mdPartRevision = selectedRow[0].partRevision;
    }

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        this.dataObject.mdContract = selectedRow[0].contract;
    }

    openProjectFindForm() {
        // let findFormParams = {};
        // findFormParams.useProgramToProject = 'F'; // Need to discuss for this param //this.ncType.useProgramToProject;
        // findFormParams.programCode = this.dataObject.programCode;

        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this, findFormParams);
    }

    projectFindFormGridClickOK(rowData) {
        angular.element('#projectQuery').modal('hide');
        this.dataObject.mdProject = rowData[0].project;
    }

    queryProductGroup() {
        angular.element('#productGroupQuery').modal('show');
        openProductGroupFindForm(this);
    }

    openProductSubGroupFindForm() {
        angular.element('#productSubGroupQuery').modal('show');
        openProductSubGroupFindForm(this);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        this.dataObject.mdProdSubGroup = selectedRow[0].productSubgroup;
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        this.dataObject.mdProductGroup = selectedRow[0].productGroup;
    }

    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        this.dataObject.mdCustomerNumber = selectedRow[0].customer;
    }

    openRouteCode() {
        angular.element("#routeCodeQuery").modal("show");
        openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(routeCodeSelectedRow) {
        this.dataObject.mdRoutingTemplateUsed = routeCodeSelectedRow.routeCode;
    }

    drilldownPlanner() {
        this.viewInfoDrilldown(this.dataObject.mdPlanner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.dataObject.mdWorkSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR);
    }

    openNcNumber() {
        angular.element('#nonconformanceQuery').modal('show');
        openNonconformanceFindForm(this);
    }

    nonconformanceFindFormGridClickOK(rowData){
        angular.element('#nonconformanceQuery').modal('hide');
        this.queryData.ncNumber = rowData.ncnumber;
    }

    openOperation(){
        var params = {
            appliesTo: ["APPLIES_TO_ROUTING"] ,
        }
        angular.element('#operationQuery').modal('show');
        openOperationFindForm(this,params);
    }

    selectOperationFind(rowData){
        angular.element('#operationQuery').modal('hide');
        this.queryData.operationCode = rowData.operationCode;
    }

    openWorkCenter() {
        angular.element('#workCenterQuery').modal('show');
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(rowData){
        angular.element('#workCenterQuery').modal('hide');
        this.queryData.workCenter = rowData.workCenter;
    }

    openDepartmentCode() {
        angular.element('#departmentQuery').modal('show');
        openDepartmentFindForm(this);
    }

    departmentFindFormGridClickOK(rowData){
        angular.element('#departmentQuery').modal('hide');
        this.queryData.departmentCode = rowData[0].deptCode;
    }

    openProcessCode() {
        angular.element('#processCodeQuery').modal('show');
        openProcessCodeFindForm(this);
    }

    processCodeFindFormGridClickOK(rowData){
        angular.element('#processCodeQuery').modal('hide');
        this.queryData.processCode = rowData[0].processCode;
    }

    selectWorkOrderFind ( row ) {
        super.selectWorkOrderFind ( row );
        if ( row ) {
            this.dataObject.mdWorkOrder = row.workOrder;
        }
    }
    loadFracasIdentifierList(){
        let params = {
            rStatus: "A",
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getFracasIdentifierList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message
                angular.element("#generalWorkInstructionQueryWarningModal").modal("show");
            }
            else{
                this.fracasIdentifierList = data.data.fracasIdentifierStringList
            }
        })
    }

    loadWarehouseList(){
        let params ={
            businessUnit: this.userData.businessUnit,
        }
        this.dataService.findWarehouseList(params).then(data => {
            if(data.data.message){
                this.warningMessage = data.data.message
                angular.element("#generalWorkInstructionQueryWarningModal").modal("show");
            }
            else{
                this.gWarehouseList = data.data.warehouseNameList
            }
        })
    }

    loadWoStatusList(){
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


}

export default sfeWorkInstructionQueryController;