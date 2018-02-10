'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var fromModuleScreen = "";

class ReassigneeFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'assigneeFindForm';
        this.dataService = dataService
        this.assigneeListGridContainer = 'assigneeListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();

    }
    
    initialize(){
        this.assigneeListGridConfig = this.getAssigneeListGridConfig();
        this.assigneeListGridData = [];
        this.assigneeFindForm = {}
        this.searchBy = 'personOrApprGroup';
        this.isNewAssigneeValid = false
        this.errorShow = false
    }

    loadContacts() {
        this.defaultContacts = parentScope.defaultContacts;
        if (!this.newWhoResp && this.defaultContacts && this.defaultContacts.length > 0 ) {
            this.newWhoResp = this.defaultContacts[0].id;
            this.isNewAssigneeValid = true;
        }
        return true;
    }

    clearFieldsForAssigneeFindForm(){
        this.assigneeFindForm = {};
        this.assigneeRowData ={};
        this.assigneeListGridData ={};
    }

    findAssigneeModalClickCancel(){
        angular.element('#findAssigneeModel').modal('hide');
        if((fromModuleScreen == "AM_IDENTIFICATION") || (fromModuleScreen =="NC_APPROVALS") || (fromModuleScreen == "CA_APPROVALS")){
            angular.element('#reassignModel').modal('hide');
        }
        else{
            angular.element('#reassignModel').modal('show');
        }
       

    }

    queryToFindAssignee(){
        openTab(event, 'findAssigneeQueryResult')
        this.assigneeRowData ={}
        let apprGroup;
        if(this.assigneeFindForm.apprGrp){
            apprGroup = this.assigneeFindForm.apprGrp.toUpperCase()
        }
        let params = {
            isSearchByPerson: this.searchBy == 'personOrApprGroup'? true: false,
            isSearchByCommCode: this.searchBy == 'commCode'? true: false,
            isSearchByEndUsePartModelNumber: this.searchBy == 'endUsePartOrModelNum'?  true: false,
            departmentNumber:this.assigneeFindForm.departmentNumber,
            loginId: this.assigneeFindForm.loginId,
            apprGrp: apprGroup,
            description: this.assigneeFindForm.description,
            firstName: this.assigneeFindForm.firstName,
            lastName: this.assigneeFindForm.lastName,
            email: this.assigneeFindForm.email,
            businessUnit: this.userData.businessUnit,
            commodityCode: this.assigneeFindForm.commodityCode,
            title: this.assigneeFindForm.title,
            endUsePartNum: this.assigneeFindForm.endUsePartNum,
        }
        this.dataService.findAssigneeList(params).then(data => {
            if(data.data.message){
                this.warningMessage = data.message;
                angular.element('#warningMess').modal('show');
            }
            else{
                this.assigneeListGridData = data.data.assigneeRecordList;
            }
        })
    }

    getAssigneeListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = []
        gridConfig['columns'] = this.getAssigneeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);  
            var dataGrid = getGridInstance(this.assigneeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.assigneeRowData = e.component.getSelectedRowsData(0)[0];
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.assigneeRowData = e.data;
        }
        return gridConfig; 
    }

    getAssigneeListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'loginId',
                caption: lang.LOGIN_ID,
            },
            {
                alignment: 'center',
                dataField: 'forceLoginIdUse',
                caption: lang.FORCE_LOGINID_USE,
            },
            {
                alignment: 'center',
                dataField: 'apprGrp',
                caption: lang.APPR_GRP,
            },
            {
                alignment: 'center',
                dataField: 'departmentCode',
                caption: lang.DEPARTMENT_CODE,
            },
            {
                alignment: 'center',
                dataField: 'departmentName',
                caption: lang.DEPARTMENT_NAME,
            },
            {
                alignment: 'center',
                dataField: 'departmentNumber',
                caption: lang.DEPARTMENT_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'modelNumber',
                caption: lang.MODEL_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'commodityCode',
                caption: lang.COMMODITY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'groupName',
                caption: lang.GRP_NAME,
            },
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'ncEscalationEmailUser',
                caption: lang.NC_ESCALATION_EMAIL_USER,
            },
            {
                alignment: 'center',
                dataField: 'firstName',
                caption: lang.FIRST_NAME,
            },
            {
                alignment: 'center',
                dataField: 'lastName',
                caption: lang.LAST_NAME,
            },

            {
                alignment: 'center',
                dataField: 'telephone',
                caption: lang.TELEPHONE_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'email',
                caption: lang.EMAIL,
            },
            {
                alignment: 'center',
                dataField: 'titleOccupation',
                caption: lang.TITLE_OCCUPATION,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
            },
        ]

        return columns;
          
    }

    reassignCmntOkClick(){
        if(fromModuleScreen == "NC" && parentScope.ncType.forceReassignComment == 'T'){
            if(!this.reassignComntText || this.reassignComntText.length == 0){
                $("#reassignCmntTextArea").css("border-color","red");
                return
            }
        }
        else if(fromModuleScreen == "CA" && parentScope.caType.forceReassignComment == 'T'){
            if(!this.reassignComntText || this.reassignComntText.length == 0){
                $("#reassignCmntTextArea").css("border-color","red");
                return
            }
        }
        if(!this.userData.restrictSupplier && !this.newWhoResp){
            $("#newAssignee").css("border-color","red");
            this.errorShow = true
            return
        }
        
        angular.element('#reassignModel').modal('hide');
        this.reassign(); 
        
    }

    commentTextChanged(){
        if((fromModuleScreen == "NC" && parentScope.ncType.reasCmntPrmpt == 'T') || (fromModuleScreen == "CA" && parentScope.caType.reasCmntPrmpt == 'T')){
            if(parentScope.userData.restrictSupplier){
                if(this.reassignComntText){
                    this.isNewAssigneeValid = true;
                }
                else{
                    this.isNewAssigneeValid = false;
                }
            }else{
                if(this.reassignComntText){
                    if(this.newWhoResp){
                        this.isNewAssigneeValid = true;
                    }
                    else{
                        this.isNewAssigneeValid = false;
                    }
                }
                else{
                    this.isNewAssigneeValid = true;
                }
            }
        }
    }

    reassignCmntCancelClick(){
        this.reassignComntText ="";
        this.newWhoResp = ""
        this.isNewAssigneeValid = false;
        this.errorShow = false
        $("#newAssignee").css("border-color","");
        angular.element('#reassignModel').modal('hide');
    }

    findAssignee(){
        angular.element('#reassignModel').modal('hide');
        angular.element('#findAssigneeModel').modal('show');
    }

    assigneeGridClickOK(){
        var dataGrid = getGridInstance(this.assigneeListGridContainer);
        let assigneeRowData = dataGrid.getSelectedRowsData()[0];
        if(assigneeRowData){
            if(assigneeRowData.apprGrp || assigneeRowData.description){
                this.newWhoResp = assigneeRowData.apprGrp;
            }
            else{
                this.newWhoResp = assigneeRowData.loginId;
            }

            if(fromModuleScreen == "AM_IDENTIFICATION"){
                parentScope.setValueFromAssigneeFindForm(this.newWhoResp);
                angular.element('#findAssigneeModel').modal('hide');
            }
            else if(parentScope.isCreateApprovalGroup){
                if(fromModuleScreen == "CA_APPROVALS"){
                    parentScope.createCAApprovalGroup(this.newWhoResp);
                }
                else if(fromModuleScreen == "NC_APPROVALS"){
                    parentScope.createNCApprovalGroup(this.newWhoResp);
                }
            }else if(parentScope.addApprovalGrp){
                if(fromModuleScreen == "CA_APPROVALS"){
                    parentScope.createCAApprovalGroup(this.newWhoResp);
                }
                else if(fromModuleScreen == "NC_APPROVALS"){
                    parentScope.createNCApprovalGroup(this.newWhoResp);
                }
            } else {
                if(this.newWhoResp){
                    this.isNewAssigneeValid = true;
                    angular.element('#findAssigneeModel').modal('hide');
                    angular.element('#reassignModel').modal('show');
                }else{
                    angular.element('#findAssigneeModel').modal('hide');
                    angular.element('#reassignModel').modal('show');
                }
            }
            this.clearFieldsForAssigneeFindForm();
        }
        
        
    }

    reassign(){
        switch( fromModuleScreen ) {
            case "NC":
                this.reassignNc();
                break;
            case "CA":
                this.reassignCa();
                break;
            case "AM":
                this.reassignAm();
                break;
            case "SI":     			
                this.reassignSi();
                break;
        }
    }

    reassignNc(){
        if(!this.isNullOrEmpty(parentScope.ncRecord.ncsn)){
            let params = {
                businessUnit: this.userData.businessUnit,
                supplierNumber: parentScope.ncRecord.ncSupplier,
                ncsn: parentScope.ncRecord.ncsn,
                reassignComntText: this.reassignComntText,
                newNcWhoResp: this.newWhoResp,
                isSupplier: this.userData.restrictSupplier? true: false
            }
            this.dataService.reassignNc(params).then(data =>{
                if(data.data.message){
                    parentScope.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                }
                else{
                    parentScope.updateNcRecordFieldAfterReassign(data.data.ncRecord);
                    parentScope.warningMessage = this.vari[0].NC_REASSIGNED_TO + " " + data.data.ncRecord.ncWhoResp;
                    angular.element('#warningMess').modal('show');
                }
            });
        }
        else{
            parentScope.warningMessage = this.vari[0].SAVE_NC_FIRST
            angular.element('#warningMess').modal('show');
        }
    }

    reassignCa(){
        if(!this.isNullOrEmpty(parentScope.caRecord.casn)){
            let params = {
                businessUnit: this.userData.businessUnit,
                supplierNumber: parentScope.caRecord.caSupplier,
                casn: parentScope.caRecord.casn,
                reassignComntText: this.reassignComntText,
                newCaWhoResp: this.newWhoResp,
                isSupplier: this.userData.restrictSupplier? true: false
            }
            this.dataService.reassignCa(params).then(data =>{
                if(data.data.message){
                    parentScope.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                }
                else{
                    parentScope.updateNcRecordFieldAfterReassign(data.data.caRecord);
                    parentScope.warningMessage = this.vari[0].CA_REASSIGNED_TO + " " + data.data.caRecord.caWhoResp;
                    angular.element('#warningMess').modal('show');
                }
            });
        }
        else{
            parentScope.warningMessage = this.vari[0].SAVE_CA_FIRST
            angular.element('#warningMess').modal('show');
        }
    }

    reassignAm() {
        parentScope.reassignAm(this.newWhoResp);
    }

    reassignSi() {
        parentScope.reassignSi(this.newWhoResp);
    }

    isSingleCase(value) {
        if ( value == value.toUpperCase() ) {
            return null;
        } else if ( value == value.toLowerCase() ) {
            return null;
        } else {
            return this.vari[0].INVALID_MIXED;
        }
    }

    validateAssignee(){
        let params ={
            loginId: this.newWhoResp,
        }
        //check for mixed case, which is instant fail without the need for a server call.
        let msg = this.isSingleCase(this.newWhoResp);
        if ( msg ) {
            parentScope.warningMessage = msg;
            $("#newAssignee").css("border-color","red");
            this.isNewAssigneeValid = false
            this.errorShow = true
        } else {
            this.dataService.validateAssignToData(params, true).then(data =>{
                
                if(data.data.message){
                    parentScope.warningMessage = data.data.message;
                    $("#newAssignee").css("border-color","red");
                    this.isNewAssigneeValid = false
                    this.errorShow = true
                }
                else{
                    $("#newAssignee").css("border-color","");
                    this.isNewAssigneeValid = true
                    this.errorShow = false
                }
            });
        }
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

}

export function openReassignModal(parentType, pageScope, fromModule) {
    parentScope = pageScope;
    fromModuleScreen = fromModule
    if ( pageScope.userData.restrictSupplier ) {
        defaultContacts = pageScope.defaultContacts;
        selectContact = defaultContacts[0].id;
    } 
    openTab(event, 'findAssigneeQuery')
    switch ( fromModuleScreen ) {
        case "NC":
            if ( pageScope.ncType.reasCmntPrmpt != 'T' ) {
                $('#commentSection').hide();
            }
            break;
        case "CA":
            if ( pageScope.caType.reasCmntPrmpt != 'T' ) {
                $('#commentSection').hide();
            }
            break;
        case "AM":
            $('#commentSection').hide();
            break;
        case "SI":
            $('#commentSection').hide();
            break;
        default:
            break;
    }
}

export function openPersonApprovalGroupModal(pageScope, fromModule){
    parentScope = pageScope;
    fromModuleScreen = fromModule;
    openTab(event, 'findAssigneeQuery');
    angular.element('#findAssigneeModel').modal('show');
}

export default ReassigneeFindFormController;