'use strict';
import $log from 'hlog';
import OperationToCommonRelationController from '../operationToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';


class OperationToCommonQueryController extends OperationToCommonRelationController {
    constructor(operationToCommonQueryService, dataService, $state, operationtocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('operationToCommonQuery', dataService, operationtocommonrelationdomain,operationToCommonQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.operationToCommonQueryService = operationToCommonQueryService;
        this.domain = operationtocommonrelationdomain;
        this.warningMessage = "";

        this.operationCode = "";
        this.operationDesc = "";
        //this.initializeVariables();
        let self1= this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self1.dataService.returnLanguage();
        });
    }

    // intializeVariables(){

    // }
    performQuery(){
        let params={
            "operationCode": this.operationCode ? this.operationCode.toUpperCase() : "",
            "operationDesc": this.operationDesc,
            "businessUnit": this.userData.businessUnit,
            "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        }
        this.operationToCommonQueryService.getOperationCodeQueryResult(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message;
                angular.element("#operationToCommonQueryWarningModal").modal("show");
            }
            else{
                if(data.operationCodeList){
                    this.domain.operationToCommonGridData = data.operationCodeList;
                }
                else{
                    this.domain.operationToCommonGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedOperationRecord = {};
                this.$state.go("app.operationtocommonrelation.operationtocommonlist");
            }
        });
    }
    clear(){
        this.operationCode = "";
        this.operationDesc = "";
    }
}

export default OperationToCommonQueryController;
