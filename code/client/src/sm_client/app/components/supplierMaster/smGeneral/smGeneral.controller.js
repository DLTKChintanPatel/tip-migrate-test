'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SmGeneralController extends SupplierMasterController {
    constructor(smGeneralService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('smGeneral', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);
        
        this.stateParams = $stateParams;
        this.location =  $location;
        this.smGeneralService = smGeneralService;
        this.activate();
        this.initUISortingOptions();
        this.loadSMGeneralData();

    }
    
     activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.lookUp = {};
        this.smRecord = {};
        this.smGeneralData = this.domain.getDomainData();
        this.smPwadmin = this.domain.getSmPwadmin();
    }

     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsSMDrawer = {
            connectWith: '#SMGeneralParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCriticalView = {
            connectWith: '#SMGeneralParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsQuantityView = {
            connectWith: '#SMGeneralParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.quantityView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsStandardView = {
            connectWith: '#SMGeneralParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }
    // loadUILayout() {

    //     this.defaultUiFields();
    //     let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
    //     this.lookUp = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    //     this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);      
    // }

    assingViewDataSources(criticalView, quantityView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView)
        this.assignUILayoutDataSources(quantityView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    defaultUiFields() {
        this.adminDrawerView = [
                            
        ];
        this.criticalView = [
            {
                id: "smPo",
                elementType: "input",
                displayLabelID: "SM_SUPPLIER",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smPo",
                ngBlurEventName: "lookUpPart",
            },
            {
                id: "smPn",
                elementType: "input",
                displayLabelID: "SM_PARENT_SUPPLIER_ID",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smPn",
            },
            {
                id: "smLn",
                elementType: "number",
                displayLabelID: "SM_PO_YEAR_TO_DATE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smLn",
                ngBlurEventName: "lookUpPart",
            },
            {
                id: "mfgPartNumber",
                elementType: "input",
                displayLabelID: "SM_SUBTIER_TYPE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "mfgPartNumber",
            },
            {
                id: "smPnRev",
                elementType: "input",
                displayLabelID: "SM_PAYMENT_YEAR_TO_DATE",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smPnRev",
            },   
            {
                id: "smSupPn",
                elementType: "input",
                displayLabelID: "SM_SR_CATEGORY",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smSupPn",
            },
            {
                id: "smCommodity",
                elementType: "input",
                displayLabelID: "SM_APPLIES_TO_FRACAS",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smCommodity",
            },
            {
                id: "smLotQty",
                elementType: "number",
                displayLabelID: "SM_SUPPLIER_TYPE",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smLotQty",
            },
            {
                id: "smQtyInsp",
                elementType: "number",
                displayLabelID: "SM_PREVIOUS_YEAR_PO_TOTAL",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smQtyInsp",
            },
            {
                id: "smQtyNc",
                elementType: "number",
                displayLabelID: "SM_SUPPLIER_LIMITED_TO_TOOL_MFG_ONLY",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smQtyNc",
            }
        ];
        this.quantityView = [
            {
                id: "smLotQty",
                elementType: "number",
                displayLabelID: "SM_MRP_STATUS",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smLotQty",
            },
            {
                id: "smQtyInsp",
                elementType: "number",
                displayLabelID: "SM_SUPPLIER_STATUS",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smQtyInsp",
            },
            {
                id: "smDateReq",
                elementType: "date",
                displayLabelID: "SM_LAST_RECEIPT",
                isVisible: true,
                isReadOnly: true,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smDateReq",
            },
            {
                id: "smQtyNc",
                elementType: "number",
                displayLabelID: "SM_DATE_SUPPLIER_LAST_LOGGED_IN",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "smQtyNc",
            },
            {
                id: "dateIdentified",
                elementType: "date",
                displayLabelID: "SM_COMMENTS",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "dateIdentified",
            }  
           
        ];
    }

    loadSMGeneralData() {   
        this.bindDataToScreen();             
    }

    processGeneral( path ) {
        this.location.path( path );
    };

     /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
        this.smRecord = this.smGeneralData.smResults? this.smGeneralData.smResults : this.smRecord;
        this.formatDate();
        this.loadUILayout();
    }

    navigateToGeneral(params) {
        this.$state.go('app.suppliermaster.smgeneral', params);
    }

    lookUpPart() {
        console.log('ngblur');
        let params = {
            supplierNum: this.userData.restrictSupplier,
            businessUnit: this.userData.businessUnit,
            poNumber: this.smRecord.smPo,
            poLine: this.smRecord.smLn
        }
        if(params.poNumber && params.poLine){
            this.smGeneralService.validatePO(params)
                .then(data => {
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.smRecord.smPn = data.partNumber;
                        this.smRecord.mfgPartNumber = data.mfgPartNumber;
                        this.smRecord.smCommodity = data.commRefNum;
                        this.smRecord.smPnRev = data.partRevision;
                        // this.domain.setSMList(this.smListGridData);
                    }
                });
        }
    }

    saveData() {
        if(this.validateRequiredField()){
            this.smRecord.smSupplier = this.smRecord.smSupplier? this.smRecord.smSupplier : this.userData.restrictSupplier;
            this.smRecord.businessUnit = this.smRecord.businessUnit? this.smRecord.businessUnit : this.userData.businessUnit;
            this.smRecord.smType = this.smRecord.smType? this.smRecord.smType : this.smGeneralData.smTypes.type;
            this.smRecord.typeRev = this.smRecord.typeRev? this.smRecord.typeRev : this.smGeneralData.smTypes.typeRev;
            let coRecordParams = angular.copy(this.smRecord);
            if(coRecordParams.dateIdentified){
                coRecordParams.dateIdentified = this.dateToFrmtDate(coRecordParams.dateIdentified);
            }else{
                coRecordParams.dateIdentified = $('#dateIdentified').val()? $('#dateIdentified').val() : null;
            }
            coRecordParams.smDateReq = coRecordParams.smDateReq ? this.dateToFrmtDate(coRecordParams.smDateReq) : null;
            coRecordParams.dateResponseReceived = coRecordParams.dateResponseReceived ? this.dateToFrmtDate(coRecordParams.dateResponseReceived) : null;
            coRecordParams.smExtension = coRecordParams.smExtension ? this.dateToFrmtDate(coRecordParams.smExtension) : null;
            coRecordParams.loginId = this.userData.loginId;
            coRecordParams.isCaCreating = coRecordParams.smsn? false : true;
            coRecordParams.isCaUpdating = coRecordParams.isCaCreating? false : true;
            this.smGeneralService.saveCaGeneral(coRecordParams)
                .then(data => {
                    $log.info('Received: ', data);
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.smRecord = this.smGeneralData.smResults = angular.copy(data.smRecord);
                        this.formatDate();
                        this.eraseRedBorders();
                        this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
                        // this.domain.setSMList(this.caListGridData);
                    }
                });
        }else{
            this.drawRedBorders();
        }
    }

    /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.isCaViewOnly = true;
        let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);   
    }

    /**Validate required fields */
    validateRequiredField() {
        let smType = this.smGeneralData.smTypes;
        let isValid = true;
        if(this.lookUpUIElementById["smSummary"].isRequired && !this.smRecord.smSummary){
            isValid = isValid ? false : isValid;
        }
        if(!isValid){
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
            angular.element('#warningMess').modal('show');
        }

        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders() {
        let smType = this.smGeneralData.smTypes;
        if(this.lookUpUIElementById["smSummary"].isRequired && !this.smRecord.smSummary){
            this.lookUpUIElementById["smSummary"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["smSummary"].drawRedBorder = false;
        }
    }

    /**Draw red borders around required fields. */
    eraseRedBorders() {
        this.lookUpUIElementById["smSummary"].drawRedBorder = false;
    }

    /**Draw red asterisk after field label */
    drawAsterisks() {
        let smType = this.smGeneralData.smTypes;
        if(smType.forceSmSummary === 'T'){
            this.lookUpUIElementById["smSummary"].isRequired = true;
        }else{
            this.lookUpUIElementById["smSummary"].isRequired = false;
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate(){
        this.smRecord.dateIdentified = this.smRecord.dateIdentified? this.frmtDateToDate(this.smRecord.dateIdentified) : null;
        this.smRecord.smDateReq = this.smRecord.smDateReq ? this.frmtDateToDate(this.smRecord.smDateReq) : null;
        this.smRecord.dateResponseReceived = this.smRecord.dateResponseReceived ? this.frmtDateToDate(this.smRecord.dateResponseReceived) : null;
        this.smRecord.smExtension = this.smRecord.smExtension ? this.frmtDateToDate(this.smRecord.smExtension) : null;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(){
        let smType = this.smRecord.smType
        let params = {
            loginId : this.userData.loginId,
            screenName : 'smGeneral',
            typeCode: smType,
            businessUnit: this.userData.businessUnit
        }
        super.loadUILayout(params).then(result =>{
            if(result && angular.isString(result.layoutObject)){
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if(uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    if(uiLayoutObj.criticalView) {
                        this.criticalView = uiLayoutObj.criticalView;
                    }
                    if(uiLayoutObj.quantityView) {
                        this.quantityView = uiLayoutObj.quantityView;
                    }
                    if(uiLayoutObj.standardView) {
                        this.standardView = uiLayoutObj.standardView;
                    }
                    if(uiLayoutObj.adminDrawerView) {
                        this.adminDrawerView = uiLayoutObj.adminDrawerView;
                    }
                } else {
                    this.defaultUiFields();                
                }
            }
            else{
                this.defaultUiFields();
                $log.info("using default UI Layout for screen:"+params.screenName+" type:"+smType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            this.enableDisableField();
            if(this.smRecord){
                if(this.smRecord.smStatus && this.smRecord.smStatus !== 'NEW'){
                    this.setScreenViewOnly();
                } 
            }
            this.drawAsterisks();
        });
    }
    
    /** Disable and enable field based on SM type */
    enableDisableField(){
        let smType = this.smGeneralData.smTypes;
        if(smType) {
            this.lookUpUIElementById["smLotQty"].isReadOnly = smType.lockCaLotQty === 'T'? true : false;
            this.lookUpUIElementById["smQtyInsp"].isReadOnly = smType.lockCaQtyInsp === 'T'? true : false;
            this.lookUpUIElementById["smQtyNc"].isReadOnly = smType.lockCaQtyNc === 'T'? true : false;
            this.lookUpUIElementById["smPo"].isReadOnly = smType.lockPoFld === 'T'? true : false;
            this.lookUpUIElementById["smLn"].isReadOnly = smType.lockPoLineFld === 'T'? true : false;
            this.lookUpUIElementById["smSupPn"].isVisible = smType.supplierPartValidate === 'D'? false : true;
        }
    }


    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let smType = this.smRecord.smType

        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let quantityView = this.getViewWithoutDataSources(this.quantityView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {criticalView: criticalView, quantityView: quantityView, standardView: standardView, adminDrawerView: adminDrawerView};
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties. 
        
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: smType,
            businessUnit: this.userData.businessUnit,
            layoutObject: uiLayoutString
        }
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result =>{
            if(result.message){
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element('#warningMess').modal('show');
            }
        });
    }

    processToWCA(){
        let params = {
            nextState: 'WCA',
            currentState: this.smRecord.smStatus,
            smsn: this.smRecord.smsn,
            businessUnit: this.userData.businessUnit,   
            loginid: this.userData.loginId
        }
        this.processCa(params).then(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    this.smGeneralData.smResults = data.smRecord;
                    this.smGeneralData.smlineCaCo = data.smlineCaCo;
                    this.$state.go('app.suppliermaster.smgeneral', params);
                }    
        }); 
    }

}

export default SmGeneralController;
