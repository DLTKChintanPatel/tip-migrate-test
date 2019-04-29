// LINT_TAG B15C49E4FB4BD558DF7F67AD5E35798874FB93738FF661224F0F5B0CBC1E989
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import {
    openSpecificInstructionsForm
} from "../specificInstruction/specificInstructionQuery/specificInstructionQuery.controller";

class OperationCodeController extends ComponentController{
    constructor(name, dataService, operationcodedomain, operationcodeservice, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.domain = operationcodedomain
        this.opCodeScope = $scope;
        this.Scope = $scope.vm;
        this.userData = this.dataService.getUser().getUserData();
        // if(!this.userData.menuAccessMap.SFEfrmGOperation828){
        //     this.warningMessage = "You are not authorized to access operation Codes";
        //     this.$state.go('error', {data: this.warningMessage });
        // } else if(this.userData.menuAccessMap.SFEfrmGOperation828.accessType == "E"){
        //     this.screenViewOnly = false;
        // } else if (this.userData.menuAccessMap.SFEfrmGOperation828.accessType =="V"){
        //     this.screenViewOnly = true;
        // }
         this.vari = this.dataService.returnLanguage();
        // if (!this.vari) {
        //     this.initLanguage($timeout);
        // }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.initializeStateVariables();
    }

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' + year);
        return frmtDate;
    }

        
    setRecord(record, scope){
        this.domain.currentSelectedOperationRecord = record;
        this.opCodeScope.$broadcast('OPERATION_RECORD_CHANGED');
    }

    // Navigation
    prevRecord() {
        if (this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    nextRecord() {
        if (this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentOperationCodeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
        }

    }

    firstRecord() {
        if (this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
        }

    }

    lastRecord() {
        if (this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentOperationCodeGridResults.length - 1;
            this.setRecord(this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex], this.Scope);
        }
    }

    // save data
    saveData(){
        this.opCodeScope.$broadcast('SAVE_DATA');
    }

    cancelData(){
        this.opCodeScope.$broadcast('CANCEL_DATA');
    }

    createNewOperationCode(){
        this.opCodeScope.$broadcast('CREATE_OPERATION_CODE');
    }

    deleteOperationCode(){
        this.opCodeScope.$broadcast('DELETE_OPERATION_CODE');
    }

    reactiveOperationCode(){
        this.domain.currentSelectedOperationRecord.rstatus ="A";
        let params ={
            isOperationCodeDetailUpdated : true,
            isOpCodeToSkillLevelRelUpdated: false,
            isOpCodeToDefectCodeRelUpdated: false,
            operationRecord: this.domain.currentSelectedOperationRecord,
            opeartionCodeToSkillLevelList: [],
            operationCodeToDefectCodeList:[]
        }
        this.dataService.saveOrUpdateOperationCodeData(params).then(data =>{
            if(data.data.message == "DUPLICATE_OPERATION_CODE"){
                this.warningMessage = this.vari[0][data.data.message]
                angular.element("#operationCodeDetailsWarningModal").modal("show")
            }
            else if(data.data.message ){
                this.warningMessage = data.data.message
                angular.element("#operationCodeDetailsWarningModal").modal("show")
            }
            else{
                if(this.domain.operationCodeGridData && this.domain.operationCodeGridData.length > 0){
                    let rowIndex = this.domain.operationCodeGridData.indexOf(this.domain.currentSelectedOperationRecord);
                    if(rowIndex > -1){
                        this.domain.operationCodeGridData.splice(rowIndex, 1)
                    }
                }
                if(this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 0){
                    let rowIndex = this.domain.currentOperationCodeGridResults.indexOf(this.domain.currentSelectedOperationRecord);
                    if(rowIndex > -1){
                        this.domain.currentOperationCodeGridResults.splice(rowIndex, 1)
                    }
                }
                
                this.domain.currentSelectedOperationRecord = {};
                if(this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode"))
                {
                    this.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist");
                }
                else
                {
                    this.$state.go("app.operationcode.operationcodelist");
                }
            }
        })
    }

    openCopyOperationModal(){
        if(this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.operationCode){
            this.newOperationCode = ""
            this.newOperationCodeDesc = ""
            angular.element("#copyOperationCodeModal").modal("show")
        }
    }

    copyOperation(){
        if((this.domain.currentSelectedOperationRecord.operationCode != this.newOperationCode) && (this.newOperationCode != "")){
            let params = {
                businessUnit: this.domain.currentSelectedOperationRecord.businessUnit,
                oldOperationCode: this.domain.currentSelectedOperationRecord.operationCode,
                newOperationCode: this.newOperationCode? this.newOperationCode.toUpperCase(): "",
                newOperationCodeDesc: this.newOperationCodeDesc,
                newPlanNumber: this.newPlanNumber,
                oldPlanNumber: this.domain.currentSelectedOperationRecord.planNumber,
                oldPlanRevision: this.domain.currentSelectedOperationRecord.planRevision
            }
            this.dataService.copyOperationCode(params).then(data =>{
                if(data.data.message == "DUPLICATE_OPERATION_CODE"){
                    this.warningMessage = this.vari[0].DUPLICATE_OPERATION_CODE
                    angular.element("#copyOperationCodeModal").modal("hide")
                    angular.element("#operationCodeWarningModal").modal("show")
                }
                else if(data.data.message){
                    this.warningMessage = data.data.message
                    angular.element("#copyOperationCodeModal").modal("hide")
                    angular.element("#operationCodeWarningModal").modal("show")
                } 
                else{
                    if(data.data.operationRecord){
                        this.domain.operationCodeGridData.push(data.data.operationRecord);
                        this.domain.currentRecordIndex = this.domain.operationCodeGridData.indexOf(data.data.operationRecord)
                        // this.domain.currentOperationCodeGridResults.push(data.data.operationRecord)
                        this.domain.currentSelectedOperationRecord = data.data.operationRecord
                        this.opCodeScope.$broadcast('OPERATION_RECORD_CHANGED');
                    }
                }
            })

        }
        else{
            if(this.domain.currentSelectedOperationRecord.operationCode == this.newOperationCode){
                this.warningMessage = this.vari[0].DUPLICATE_OPERATION_CODE
                angular.element("#copyOperationCodeModal").modal("hide")
                angular.element("#operationCodeWarningModal").modal("show")
            }
            else if(!this.newOperationCode || this.newOperationCode == ""){
                this.warningMessage = this.vari[0].ENTER_OPERATION_CODE
                angular.element("#copyOperationCodeModal").modal("hide")
                angular.element("#operationCodeWarningModal").modal("show")
            }
        }
    }

    warningModalClickOk(){
        if(this.warningMessage == this.vari[0].DUPLICATE_OPERATION_CODE || this.warningMessage == this.vari[0].ENTER_OPERATION_CODE){
            angular.element("#operationCodeWarningModal").modal("hide")
            angular.element("#copyOperationCodeModal").modal("show")
        }
    }

    openSpecificInstructions() {
        this.$state.go("app.codemaintenance.specificinstruction.specificinstructionquery", 
        {operationCode : (this.domain.currentSelectedOperationRecord ? this.domain.currentSelectedOperationRecord.operationCode : null)});
    }

    initializeStateVariables()
    {
        this.navigateToOperationCodeQueryTab();
        this.navigateToOperationCodeListTab();
        this.navigateToOperationCodeDetailsTab();
        this.navigateToOperationCodeDataCaptureTab();
        this.navigateToOperationCodeSkillLevelRelationTab();
        this.navigateToOperationCodeDefectCodeRelationTab();
    }

    navigateToOperationCodeQueryTab()
    {
        if(this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode")) {
            this.queryState = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodequery";
        } else {
            this.queryState = "app.operationcode.operationcodequery";
        }
    }

    navigateToOperationCodeListTab()
    {
        if(this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode"))
        {
            this.listState = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist";
        }
        else
        {
            this.listState = "app.operationcode.operationcodelist";
        }
    }

    navigateToOperationCodeDetailsTab()
    {
        if(this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode"))
        {
            this.codeDetailsState = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedetails";
        }
        else
        {
            this.codeDetailsState = "app.operationcode.operationcodedetails"
        }
    }

    navigateToOperationCodeDataCaptureTab()
    {
        if(this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode"))
        {
            this.dataCaptureState = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedatacapture";
        }
        else
        {
            this.dataCaptureState = "app.operationcode.operationcustomdatacapture";
        }
    }

    navigateToOperationCodeSkillLevelRelationTab()
    {
        if(this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode"))
        {
            this.skillLevelRelationState = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeskilllevelrelation";
        }
        else
        {
            this.skillLevelRelationState = "app.operationcode.operationcodeskilllevelrelation";
        }
    }

    navigateToOperationCodeDefectCodeRelationTab()
    {
        if(this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode"))
        {
            this.defectCodeRelationState = "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedefectcoderelation";
        }
        else
        {
            this.defectCodeRelationState = "app.operationcode.operationcodedefectrelation";
        }
    }
}

export default OperationCodeController;
