'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';


class ShopFloorExecutionController extends ComponentController{
    constructor(name, dataService, shopfloorexecutiondomain,shopfloorexecutionservice, $state, $stateParams, $q, $scope, $timeout){
        super(name, dataService, $state, $q, $scope);
        this.domain = shopfloorexecutiondomain; 
        this.Scope = $scope.vm;       
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.shopFloorExecutionService = shopfloorexecutionservice;
        this.completionsVisible = false
        this.skillLevelInfoGridContainer = "skillLevelInfoGridContainer"
        this.serialNumbersGridContainer = "serialNumbersGridContainer"
        this.viewTimeGridContainer = 'viewTimeGridContainer';
        this.skillLevelInfoGridData = [];
        this.serialNumbersGridData =[]
        this.viewTimeGridData = []
        this.laborType = "REG"
        if (!this.vari){
            this.initLanguage($timeout);
        }  

        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });
        this.getPwadmin();

        this.initAttachmentBars();
        this.serialNumbersDisabled = true
        this.isNcNumberDisabled = true
        // this.disableSubMenu();
        

    }

    initAttachmentBars() {
        this.resultsAttachSettings = {
            isViewOnly: true,
            moduleType: "G",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.setupAttachBars(this.resultsAttachSettings);

    }


    disableSubMenu(thisScope){
        thisScope.completionDisabled = true
        thisScope.shopDataDisabled = true
        thisScope.clockOnActive = false
        thisScope.clockOnDisable = true
    }

    subMenuDisableAll(thisScope){
        thisScope.completionDisabled = true
        thisScope.shopDataDisabled = true
        thisScope.clockOnActive = false
        thisScope.clockOnDisable = true
        thisScope.viewTimeDisabled = true
        thisScope.serialNumbersDisabled = true
        thisScope.fullScreenDisable = true
    }

    viewTimeEnable(thisScope){
        thisScope.viewTimeDisabled = false
        
        this.headerWorkOrder = '';
        this.headerOrderQuantity = '';
        this.headerPartNumber = '';
    }

    setHeader(wo, qty, pn) {
        this.headerWorkOrder = wo;
        this.headerOrderQuantity = qty;
        this.headerPartNumber = pn;
    }

    //get SFE PwAdmin Data
    getPwadmin(){
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        }
        this.dataService.getSFEPwAdmin(params)
            .then(data => {
                $log.info('get sfepwadmin: ', data.data);
                if (data.data.message) {
                    this.warningMessage = data.data.message
                    angular.element("#warningModalParent").modal("show");
                } else {
                    this.domain.setSfePwadmin(data.data.sfePwAdmin);
                    this.sfePwadmin = data.data.sfePwAdmin;
                    if(this.sfePwadmin && this.sfePwadmin.shopFloorManufacturing == "T"){
                        this.completionsVisible = true;
                    }
                }

            });
    }

    //Set the header information 
    setHeaderInfo(rowData, thisScope) {
        if(rowData){
            thisScope.woNumber = rowData.workOrder;
            thisScope.woStatus = rowData.workOrderStatus;
            thisScope.partNumber = rowData.partNumber;
            thisScope.partNumberDesc = rowData.partDesc;
            thisScope.partRevision = rowData.partRevision;
            thisScope.orderQty = rowData.orderQty;
            thisScope.routeRevision = rowData.routeRev; 
            thisScope.dateInSystem = rowData.adddate;
            thisScope.dateReleased = rowData.jobdate;
            thisScope.dateCompletionScheduled = rowData.schCompleteDate;
            thisScope.headerWorkOrder =  rowData.workOrder;
            thisScope.headerOrderQuantity = rowData.orderQty;
            thisScope.headerPartNumber = rowData.partNumber;
	        if(this.sfePwadmin.allowViewWorkOrderNotes == "T"){
	            this.loadMemoText(rowData, thisScope);
	        }
        }
    }

    //Memo text from G_MEMO_TEXT
    loadMemoText(rowData, thisScope){
        let descriptionMemoReqDto = {
            moduleType: "G",
            rStatus: "A",
            mtsn: rowData.workOrderNoteMtsn? rowData.workOrderNoteMtsn : 0,
            businessUnit: this.userData.businessUnit
        };
        this.dataService.getMemoText(descriptionMemoReqDto)
        .then(data => {
            thisScope.woNotes = data.data.text;
        });
    }

    clearHeader() {
        this.headerWorkOrder = '';
        this.headerOrderQuantity = '';
        this.headerPartNumber = '';
    }

    enableCompletion(thisScope){
        thisScope.completionDisabled = false
    }

    disableCompletion(thisScope){
        thisScope.completionDisabled = true
    }


    enableShopData(thisScope){
        thisScope.shopDataDisabled = false
    }

    disableShopData(thisScope){
        thisScope.shopDataDisabled = true
    }

    enableSerialNumbers(thisScope){
        thisScope.serialNumbersDisabled = false
    }

    disableSerialNumbers(thisScope){
        thisScope.serialNumbersDisabled = true
    }

    activeClockOn(thisScope){
        thisScope.clockOnActive = false
    }

    deactiveClockOn(thisScope){
        thisScope.clockOnActive = true
    }

    enableClockOn(thisScope){
        thisScope.clockOnDisable = false
    }

    disableClockOn(thisScope){
        thisScope.clockOnDisable = true
    }

    enableViewTime(thisScope){
        thisScope.viewTimeDisabled = false
    }

    disableViewTime(thisScope){
        thisScope.viewTimeDisabled = true
    }

    // enableMaximizeScreen(){
    //     this.maximizeScreenDisabled = false
    // }

    // disableMaximizeScreen(){
    //     this.maximizeScreenDisabled = true
    // }

    openSkillLevelModal(data , thisScope){

        thisScope.skillLevelWarning = this.vari[0].USER_DOESNOT_HAVE_SKILL_LEVEL_FOR_OPERATION
        thisScope.skillLevelWarning = thisScope.skillLevelWarning.replace("%1%", data.operationRecord.operationCode);
        angular.element("#skillLevelModal").modal("show")
        thisScope.skillLevelInfoGridData = [];
        if(data.userRequiredSkillLevelAccessInfo){
            thisScope.skillLevelInfoGridData = data.userRequiredSkillLevelAccessInfo
        }
        thisScope.skillLevelInfoGridConfig = this.getSkillLevelGridConfigs();
        
    }

    getSkillLevelGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSkillLevelInfoGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['height'] = 300;
        return gridConfig;
    }

    getSkillLevelInfoGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang.SKILL_LEVEL
            }, 
            {
                alignment: 'center',
                dataField: 'skillDesc',
                caption: lang.SKILL_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'skillCurrent',
                caption: lang.SKILL_CURRENT
            },
            {
                alignment: 'center',
                dataField: 'hasSkillObtained',
                caption: lang.OBTAINED
            },
            {
                alignment: 'center',
                dataField: 'hasSkillExpired',
                caption: lang.EXPIRED
            },
            {
                alignment: 'center',
                dataField: 'dateExpired',
                caption: lang.DATE_EXPIRED
            }
        ];
        return columns;
    }

    openSupervisorOverrideModal(){
        this.errorMessageShow = false;
        this.supervisorLoginId ="";
        this.supervisorPassword ="";
        this.supervisorAuthenticateSuccess = false
        this.drawRedBorder = false
        angular.element("#skillLevelModal").modal("hide");
        angular.element("#supervisorOverride").modal("show");
    }

    validateSupervisor(){
        if(this.supervisorLoginId && this.supervisorPassword){
            let params ={
                loginId: this.supervisorLoginId,
                password: this.supervisorPassword
            }
            this.dataService.supervisorAuthenticate(params).then(data =>{
                if(data.data.message == "INVALID_LOGIN_PASS"){
                    this.authenticateWarningMessage = this.vari[0].INVALID_LOGIN_FOR_OVERRIDE
                    this.errorMessageShow = true;
                }
                else if(data.data.message == "CONTACT_SYSTEM_ADMIN"){
                    this.authenticateWarningMessage = this.vari[0].CONTACT_SYSTEM_ADMIN
                    this.errorMessageShow = true;
                }
                else if(data.data.message){
                    this.authenticateWarningMessage = data.data.message;
                    this.errorMessageShow = true;
                }
                else{
                    this.errorMessageShow = false;
                    this.supervisorAuthenticateSuccess = true
                    this.resultsAttachSettings.isViewOnly = false
                }
            })
        }
        else{
            this.authenticateWarningMessage = this.vari[0].INVALID_LOGIN_PASS
            this.errorMessageShow = true;
        }

    }

    performOverride(){
        if(this.overrideComments){
            this.domain.currentOperationInfo.isOperationEditable = true
            this.domain.currentOperationInfo.isOperationReadOnly = false
            this.domain.currentOperationInfo.hasBeenOverridden = true
            this.domain.currentOperationInfo.overrideComments = this.overrideComments
            this.domain.currentOperationInfo.overrideAttachmentGrp = this.discrepancyAttachSettings.attachmentGrp
            this.drawRedBorder = false
            angular.element("#supervisorOverride").modal("hide");
        }
        else{
            this.drawRedBorder = true
            angular.element("#supervisorOverride").modal("hide");
            this.warningMessage = this.vari[0].SUPPERVISOR_COMMENT_WARNING
            angular.element("#warningModalParent").modal("show");
        }

    }

    warningClickOk(){
        angular.element("#warningModalParent").modal("hide");
        if(this.warningMessage == this.vari[0].SUPPERVISOR_COMMENT_WARNING){
            angular.element("#supervisorOverride").modal("show");
        }
    }

    openSerialNumbersModal(){
        //DDD: TODO check for Workorder is not null
        if(this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder){
            let params ={
                workOrder: this.domain.selectedWorkOrderData.workOrder,
                businessUnit: this.userData.businessUnit
            }
            this.dataService.getAssignedSerialNumbersForWorkOrder(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message
                    angular.element("#warningModalParent").modal("show")
                }
                else{
                    angular.element("#serialNumbersModal").modal("show")
                    
                    if(data.data.assignedSerialNumberList){
                        this.serialNumbersGridData = data.data.assignedSerialNumberList
                    }
                    this.serialNumbersGridConfig = this.getSerialNumbersGridConfigs();
                }
            })
        }
        else{
            angular.element("#serialNumbersModal").modal("show")
            this.serialNumbersGridData = []
            this.serialNumbersGridConfig = this.getSerialNumbersGridConfigs();
        }
    }

    getSerialNumbersGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSerialNumbersGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['height'] = 300;
        return gridConfig;
    }

    getSerialNumbersGridColumns(lang){
        let columns = [
            {            
                alignment: 'center',
                dataField: 'configCreated',
                caption: lang.CONFIG_CREATED,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.configCreated == 'T' || data.configCreated == true)? true: false;
                    return cellvalue;
                }
            }, 
            {
                alignment: 'center',
                dataField: 'serialNum',
                caption: lang.ASSIGNED_SERIAL_NUMBERS
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'labelPrinted',
                caption: lang.LABEL_PRINTED,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.labelPrinted == 'T' || data.labelPrinted == true)? true: false;
                    return cellvalue;
                }
            },
            {
                alignment: 'center',
                dataField: 'itemType',
                caption: lang.ITEM_TYPE
            },
            {
                alignment: 'center',
                dataField: 'storedUid',
                caption: lang.STORED_UID
            },
            {
                alignment: 'center',
                dataField: 'custSerialNumber',
                caption: lang.CUSTOMER_SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'assetId',
                caption: lang.ASSET_IDENTIFIER
            },
            {
                alignment: 'center',
                dataField: 'contract',
                caption: lang.CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'contractLine',
                caption: lang.CONTRACT_LINE
            },
            {
                alignment: 'center',
                dataField: 'customer',
                caption: lang.CUSTOMER
            },
            {
                alignment: 'center',
                dataField: 'locationCode',
                caption: lang.LOCATION_CODE
            },
        ];
        return columns;
    }

    //Show View Clocked Time model
    viewTime(){

        if(this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder){
            let params = {
                workOrder: this.domain.selectedWorkOrderData.workOrder, 
                businessUnit: this.userData.businessUnit
            }
            this.dataService.getSfeClock(params)
                .then(data => {
                    $log.info('get sfepwadmin: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message
                        angular.element("#warningModalParent").modal("show")
                    } else {
                        angular.element("#viewClockedTime").modal("show")
                        if(data.data.sfeClockList){
                            this.viewTimeGridData = data.data.sfeClockList;
                        }
                        this.viewTimeGridConfig = this.getViewTimeGridConfig();
                    }
                });    
        }
        else{
            angular.element("#viewClockedTime").modal("show")
            this.viewTimeGridData =[];
            this.viewTimeGridConfig = this.getViewTimeGridConfig();
        }
    }

    getViewTimeGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getViewTimeGridColumns(this.vari[0]);
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
        }
        gridConfig['paging'] = {
            pageSize: 5
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    getViewClockedTimeColumns(lang) {
        let columns = [
            {            
                alignment: 'center',
                dataField: 'loginid',
                caption: lang.LOGIN_ID
            }, 
            {
                alignment: 'center',
                dataField: 'transactType',
                caption: lang.TRANSACTION_TYPE
            },
            {            
                alignment: 'center',
                dataField: 'clockInOutTime',
                caption: lang.CLOCK_IN_OUT
            }, 
            {
                alignment: 'center',
                dataField: 'laborType',
                caption: lang.LABOR_TYPE
            },
            {            
                alignment: 'center',
                dataField: 'rejectDocument',
                caption: lang.REJECTION_DOC
            }, 
            {
                alignment: 'center',
                dataField: 'workCenter',
                caption: lang.WORK_CENTER
            },
            {            
                alignment: 'center',
                dataField: 'deptNum',
                caption: lang.DEPARTMENT_NUMBER
            }, 
            {
                alignment: 'center',
                dataField: 'operationCode',
                caption: lang.OPERATION_CODE
            },
            {            
                alignment: 'center',
                dataField: 'stepOrder',
                caption: lang.STEP_ORDER
            }, 
            {
                alignment: 'center',
                dataField: 'stepOrderSub',
                caption: lang.SUB_STEP_ORDER
            }
        ];
        return columns;
    }

    clockOnOrClockOff(clockOn){
        if(this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder && this.domain.currentOperationInfo && this.domain.currentOperationInfo.operationCode){
            let params ={
                clockSn: 0,
                loginId: this.userData.loginId,
                workOrder: this.domain.selectedWorkOrderData.workOrder,
                operationCode: this.domain.currentOperationInfo.operationCode,
                transactType: clockOn == true ? "I":"O",
                stepOrder: this.domain.currentOperationInfo.stepOrder ? this.domain.currentOperationInfo.stepOrder : 0,
                stepOrderSub: this.domain.currentOperationInfo.stepOrderSub ? this.domain.currentOperationInfo.stepOrderSub:0,
                workCenter: this.domain.currentOperationInfo.workCenter,
                clockInOutTime: null,
                businessUnit: this.userData.businessUnit,
                laborType: this.laborType,
                rejectDocument: this.ncNumber,
                deptNum: this.domain.currentOperationInfo.deptCode
            }

            this.dataService.saveClockOnClockOffData(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message
                    if(clockOn){
                        angular.element("#clockOnModal").modal("hide")
                    }
                    // else
                    angular.element("#warningModalParent").modal("show")
                }
                else{
                    if(clockOn){
                        $log.info("cloked on");
                        this.clockOnActive = true;
                        angular.element("#clockOnModal").modal("hide")
                    }
                    else{
                        $log.info("cloked off");
                        this.clockOnActive = false;
                    }

                    
                }
            })
        }

    }

    openNcNumberFindForm(){

    }

}

export default ShopFloorExecutionController;
