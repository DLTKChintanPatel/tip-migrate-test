// LINT_TAG 922D7C41ECD312C14AF230ED5AD85FA51F5087DFF83948A4BC7B649BF8EBF1F7
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../../components/components.controller';
import {openLoginIdFindForm} from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import {openLocationFindForm} from '../../../../common/locationFindForm/locationFindForm.controller';
import {openWorkCenterFindForm} from '../../../../common/workCenterFind/workCenterFind.controller';
import {openAssetNumberFindForm} from '../../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import {openWorkOrderFindForm} from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import {openFactoryFindForm} from '../../../../common/factoryFindForm/factoryFindForm.controller';
import {openProgramFindForm} from '../../../../common/programFindForm/programFindForm.controller';

class issuedToUpdateController extends ComponentController {
    constructor(issuedToUpdateService, dataService, $state, $stateParams, $q, $scope, messageDialogBoxService, $timeout) {
        super('issuedtoUpdate', dataService, $state, $q, $scope);

        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup('tip:logout');
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.scope = $scope;
        this.issuedToUpdateService = issuedToUpdateService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = [];
        this.userData = this.dataService.getUser().getUserData();
        this.activate();
        this.domain = {};
        this.domain.queryData = {};
        this.checkStockRoom(this.userData);
        this.domain.queryData.loginId = this.userData.loginId;
        this.domain.queryData.firstName = this.userData.firstName;
        this.domain.queryData.lastName = this.userData.lastName;
        this.domain.requestingEmployee = {
            ...this.domain.queryData
        }
        this.init();
    }

    init(){
        this.domain.statusList = ['OE'];
        this.selectTool = false;
        this.domain.gtSetup = {};
        this.requestingEmployee = {};
        this.invalidHeader = true;
        if(this.objectIsEmpty(this.domain.gtSetup) || this.domain.gtSetup.gtType){
            this.getGtType();
        }
    }
    
    activate() {
        $('#loginId').focus();
        // let params = {
        //      businessUnit: this.userData.businessUnit
        // };
        // this.dataService.listissuetoUpdate( params )
        //     .then( data => {
        //         $log.info( 'listissuetoUpdate: ', data );
        //         if ( data.data.message ) {
        //             this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
        //             angular.element('#warningMesslistAssetRepairQuery').modal('show');
        //         } else {
        //             this.domain.originalGridData = data.data.gtToolUseList;
        //             this.domain.queryData=data.data.gtToolUseList[0];
        //             this.domain.queryData.isNew=false;
        //             this.domain.currentRecordIndex = null;
        //             this.domain.currentSelectedRecord = null;
        //         }
        //     } );
    }

    getRequestEmployee(){
        if(!this.domain.queryData.loginId == null || !this.domain.queryData.loginId == ''){
            let params = {
                loginId: this.domain.queryData.loginId,
                businessUnit: this.userData.businessUnit
            };

            this.issuedToUpdateService.getLoginIdList(params).then(data => {
                if(data.message){
                    this.showWarningMessage(data.message);
                } else if( !data.loginIdList || data.loginIdList.length == 0){
                    this.domain.queryData.loginId = '';
                    this.domain.queryData.firstName = '';
                    this.domain.queryData.lastName = '';
                    this.domain.queryData.deptNum = '';
                    this.domain.requestingEmployee = {};
                } else{
                    this.domain.queryData.loginId = data.loginIdList[0].loginId;
                    this.domain.queryData.firstName = data.loginIdList[0].firstName;
                    this.domain.queryData.lastName = data.loginIdList[0].lastName;
                    this.domain.queryData.deptNum = data.loginIdList[0].deptNum;
                    this.domain.requestingEmployee = {
                        loginId: data.loginIdList[0].loginId,
                        firstName: data.loginIdList[0].firstName,
                        lastName: data.loginIdList[0].lastName,
                        deptNum: data.loginIdList[0].deptNum
                    };
                }
            });
        }
    }

    listissuetoUpdate(params) {
        return this.dataService.listissuetoUpdate(params).then(result => result.data);
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {};
        this.domain.queryData.commentsOutText = "";
        this.queryData = [];
        this.selectTool = false;
    }

    queryData() {
        $log.info('queryData');
        let params = {
            loginId: this.domain.queryData.loginId,
            firstName: this.domain.queryData.firstName,
            lastName: this.domain.queryData.lastName,
            deptNum: this.domain.queryData.deptNum,
            toolNum: this.domain.queryData.toolNum,
            locateCode: this.domain.queryData.locateCode,
            workCenter: this.domain.queryData.workCenter,
            comments: this.domain.queryData.comments
        };
        this.listStockRoomLocation(params)
            .then(data => {
                $log.info('listStockRoomLocation: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistStockRoomLocationQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtLocationList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            });
    }

    // triggerSave() {
    //     this.segmentScope.$broadcast('SAVE_DATA');
    // }

    /*
    saveData() {
        let params = {


            toolNum: this.domain.queryData.toolNum,
            gtype: this.domain.queryData.gtype,
            toolNumStatus: this.domain.queryData.toolNumStatus,
            outEmployee: this.domain.queryData.outEmployee,
            inEmployee: this.domain.queryData.inEmployee,
            outDate: this.domain.queryData.outDate,
            inDate: this.domain.queryData.inDate,
            dueDate: this.domain.queryData.dueDate,
            toolUseInMtsn: this.domain.queryData.toolUseInMtsn,
            toolUseOutMtsn: this.domain.queryData.comments,
            workOrder: this.domain.queryData.workOrder,
            outQty: this.domain.queryData.outQty,
            outLocation: this.domain.queryData.outLocation,
            inLocation: this.domain.queryData.inLocation,
            outStockRoom: this.domain.queryData.outStockRoom,
            inStockRoom: this.domain.queryData.inStockRoom,
            project: this.domain.queryData.project,
            deptNum: this.domain.queryData.deptNum,
            toolUseGroup: this.domain.queryData.toolUseGroup,
            businessUnit: this.domain.queryData.businessUnit,
            parentToolNum: this.domain.queryData.parentToolNum,
            factoryCode: this.domain.queryData.factoryCode,
            programCode: this.domain.queryData.programCode,
            contract: this.domain.queryData.contract,
            gtStatusCode: this.domain.queryData.gtStatusCode,

            workCenter: this.domain.queryData.workCenter,
            issuedToLocation: this.domain.queryData.locateCode,

        }
        this.SaveOrUpdateIssuetoUpdate(params)
            .then(data => {
                $log.info('SaveOrUpdateIssuetoUpdate: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetCategoryFormView').modal('show');
                } else {
                    // if (this.domain.newRecord == true) {
                    //     this.domain.originalGridData.push(data.category);
                    //     this.domain.originalGridData.push(data.categoryDesc);
                    //     this.domain.currentRecordIndex = (this.domain.originalGridData.length - 1);
                    // } else {
                    //     this.domain.originalGridData[this.domain.currentRecordIndex].category = data.category;
                    //     this.domain.originalGridData[this.domain.currentRecordIndex].categoryDesc = data.categoryDesc;
                    // }
                    // this.domain.currentSelectedRecord.category = data.category;
                    // this.domain.currentSelectedRecord.categoryDesc = data.categoryDesc;
                    // //this.domain.viewOnly = true;
                    // this.domain.saveCancel();
                    // this.segmentScope.$broadcast('RECORD_CHANGED');
                    alert("successfully updated");
                    this.domain.queryData.loginId = "";
                    this.domain.queryData.firstName = "";
                    this.domain.queryData.lastName = "";
                    this.domain.queryData.deptNum = "";
                    this.domain.queryData.toolNum = "";
                    this.domain.queryData.locateCode = "";
                    this.domain.queryData.workCenter = "";
                    this.domain.queryData.comments = "";
                }

            });

    }*/

    saveData(){
        let params = {
            transactionList: [this.domain.queryData],
            gtType: this.userData.gtData.gtype,
            stockRoom: this.userData.gtData.stockRoom,
            employee: this.domain.queryData.loginId,
            businessUnit: this.userData.businessUnit
        };

        this.issuedToUpdateService.saveGtIssuedToUpdate(params).then(result => {
            if(result.message){
                this.showWarningMessage(result.message);
            } else{
                this.clearQuery()
            }
        });
    }

    checkAssetNumberValidity() {
        let params = {
            toolNum: this.domain.queryData.toolNum,
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getAssetNumberList(params).then(data => {
            if (data.data.gtMasterResponseList.length == 0) {
                this.domain.queryData.toolNum = "";
                let warningMessage = this.vari[0].ENTER_VALID_ASSET_NUMBER;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else{
                this.getGtToolUse();
            }
        });
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        //this.domain.queryData = rowData[0];
        this.domain.queryData.loginId = rowData[0].loginId;
        this.domain.queryData.firstName = rowData[0].firstName;
        this.domain.queryData.lastName = rowData[0].lastName;
        this.domain.queryData.deptNum = rowData[0].deptNum;
    }

    openAssetNumberFindForm(){
        angular.element('#assetNumberQuery').modal('show');
        
        let statusList = this.domain.statusList;
        let gtData = {
            gtype: this.userData.gtData.gtype,
            stockRoom: this.userData.gtData.stockRoom,
            readOnly: true
        };
        openAssetNumberFindForm(this, false, gtData, {
            statusList: [...statusList]
        });
    }

    assetNumberFindFormGridClickOK(rowData){
        angular.element('#assetNumberQuery').modal('hide');
        this.domain.queryData.toolNum = rowData[0].toolNum;
        this.domain.queryData.gtype = rowData[0].gtype;
        this.domain.queryData.businessUnit = rowData[0].businessUnit;
        this.domain.queryData.gtMasterPk = rowData[0].gtMasterPk;
        this.domain.queryData.location = rowData[0].location;
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this);
    }

    locationFindFormGridClickOK(rowData) {
        angular.element('#locationQuery').modal('hide');
        // this.domain.queryData = rowData[0];
        this.domain.queryData.locationCode = rowData[0].locateCode;
    }

    openWorkCenterFindForm() {
        openWorkCenterFindForm(this);
    }

    openWorkOrderFindForm() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(rowData){
        angular.element('#WorkOrderFind').modal('hide');
        this.domain.queryData.workOrder = rowData.workOrder;
    }

    openProgramCodeFindForm(){
        angular.element('#programQuery').modal('show');
        openProgramFindForm(this);
    }

    programFindFormGridClickOK(rowData){
        angular.element('#programQuery').modal('hide');
        this.domain.queryData.programCode = rowData[0].programCode;
    }

    openFactoryFindForm() {
        openFactoryFindForm(this);
    }

    workCenterFindFormGridClickOK(rowData) {
        angular.element('#workCenterQuery').modal('hide');
        this.domain.queryData.workCenter = rowData.workCenter;
    }

    factoryFindFormGridClickOK(rowData) {
        angular.element('#factoryQuery').modal('hide');
        this.domain.queryData.factoryCode = rowData[0].factoryCode;
    }

    SaveOrUpdateIssuetoUpdate(params) {
        return this.dataService.SaveOrUpdateIssuetoUpdate(params).then(result => result.data);
    }

    getGtToolUse(){
        if(this.domain.queryData.toolNum != null && this.domain.queryData.toolNum != ''){
            let params = {
                toolNum: this.domain.queryData.toolNum,
                gtype: this.domain.queryData.gtype,
                toolNumStatus: 'O',
                businessUnit: this.domain.queryData.businessUnit 
            }
            this.issuedToUpdateService.getGtToolUse(params).then(result => {
                if(result.message){
                    this.showWarningMessage(result.message);
                } else if(result.gtToolUse == null){
                    let message = this.vari[0].PLEASE_ENTER_A_VALID_ASSET_NUMBER_1_BEFORE_CONTINUING;
                    message = message.replace('%1%', this.domain.queryData.toolNum);
                    this.showWarningMessage(message);
                } else{
                    let memoParams = {
                        moduleType: "GT",
                        rStatus: "A",
                        businessUnit: this.userData.businessUnit, 
                        mtsn: result.gtToolUse.toolUseOutMtsn
                    }
                    this.dataService.getMemoText(memoParams).then(res => {
                        if(res.data.message){

                        } else{
                            this.domain.queryData.commentsOutText = res.data.text;
                            this.domain.queryData.gtToolUsePk = result.gtToolUse.gtToolUsePk;
                            this.domain.queryData.locationCode = result.gtToolUse.issuedToLocation;
                            this.domain.queryData.factoryCode = result.gtToolUse.factoryCode;
                            this.domain.queryData.workCenter = result.gtToolUse.workCenter;
                            this.domain.queryData.workOrder = result.gtToolUse.workOrder;
                            this.domain.queryData.programCode = result.gtToolUse.programCode;
                            this.selectTool = true;
                        }
                    });
                }
            });
        }
    }

    getGtType() {
        let params = {
            businessUnit: this.userData.businessUnit,
            gtType: this.userData.gtData.gtype
        };
        this.issuedToUpdateService.getGtType(params).then(data => {
            this.domain.gtSetup = data.gtType;
        });
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    allowCreate() {
        return this.domain.queryData.toolNum && this.domain.queryData.toolNum.length;
    }
}

export default issuedToUpdateController;
