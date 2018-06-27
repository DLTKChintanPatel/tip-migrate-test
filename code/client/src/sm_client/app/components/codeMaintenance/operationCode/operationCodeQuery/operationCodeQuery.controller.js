'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';

class OperationCodeQueryController extends OperationCodeController {
    constructor(operationCodeQueryService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('operationCodeQuery', dataService, operationcodedomain,operationCodeQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.operationCodeQueryService = operationCodeQueryService;
        this.domain = operationcodedomain;
        this.warningMessage = ""
        if(!this.$state.previousState.name.includes("app.operationcode")){
            this.domain.clearDomain();
        }
        this.initializeVariables();
        let self1= this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self.dataService.returnLanguage();
        });


    }

    initializeVariables(){
        this.operationMethodList ={
            "": this.vari[0].BLANK,
            "I": this.vari[0].IN_PROCESS_INSPECTION,
            "S": this.vari[0].SIMPLE_TEST_INSPECTION,
            "N": this.vari[0].NORMAL_MANUFACTURING,
        };
        this.reqSfeWitnessList =['','N','M','P'];
        this.launchExternalType = "";
        this.activeRecords = "A";
        this.appliesToIp ="T";
        this.appliesToNc = "F";
        this.appliesToRouting = "T";
        this.appliesToSpc = "F";
        this.useAsDevhistRec = "F";
        this.opControlFromHost = "F";
        this.opControlInspection = "F";
        this.opControlManufacturing = "T";
        this.opControlOsp = "F";
        this.reworkStep = "F";

        this.operationCode = "";
        this.operationDesc = "";
        this.routeCode = "";
        this.useForFaiProcessing = "T";

        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
    }

    performQuery(){
        let params ={
            operationCode: this.operationCode? this.operationCode.toUpperCase() : "",
            operationDesc: this.operationDesc,
            rStatus: this.activeRecords,
            appliesToIp: this.appliesToIp,
            appliesToRouting: this.appliesToRouting,
            appliesToNc: this.appliesToNc,
            appliesToSpc: this.appliesToSpc,
            businessUnit: this.userData.businessUnit,
            useAsDevhistRec: this.useAsDevhistRec,
            routeCode: this.routeCode,
            launchExternalType: this.launchExternalType,
            opControlFromHost: this.opControlFromHost,
            opControlInspection: this.opControlInspection,
            opControlManufacturing: this.opControlManufacturing,
            opControlOsp: this.opControlOsp,
            reworkStep: this.reworkStep,
            useForFaiProcessing: this.useForFaiProcessing,
            reqSfeWitness: this.reqSfeWitness
        };
        this.operationCodeQueryService.getOperationCodeQueryResult(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element("#operationCodeQueryWarningModal").modal("show");
            }
            else{
                if(data.operationCodeList){
                    this.domain.operationCodeGridData = data.operationCodeList
                }
                else{
                    this.domain.operationCodeGridData = []
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedOperationRecord = {};
                this.$state.go("app.operationcode.operationcodelist");

            }
        })
    }

    clear(){
        this.initializeVariables();
    }

    operationMethodSet(){
        if(this.launchExternalType != 'N'){
            this.reqSfeWitness = "";
        }
    }
    openRouteCode(){
        angular.element("#routeCodeQuery").modal("show");
        openRouteCodeFindForm(this);
    }

    routeCodeFindFormGridClickOK(routeCodeSelectedRow){
        this.routeCode = routeCodeSelectedRow.routeCode
    }

}

export default OperationCodeQueryController;
