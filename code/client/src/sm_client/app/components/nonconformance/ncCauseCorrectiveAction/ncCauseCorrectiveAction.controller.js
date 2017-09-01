'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class ncCauseCorrectiveActionController extends NonconformanceController {
    constructor(ncCauseCorrectiveActionService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location) {
        super('ncCauseCorrectiveAction', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $location);
        this.ncCaCoService = ncCauseCorrectiveActionService;
        this.lookUp = {};
        this.ncIdentificationData = this.domain.getNcData();
        this.ncPwadmin = this.ncIdentificationData.ncPwadminObject
        this.ncRecord = this.ncIdentificationData.ncRecord;
        this.userData = this.dataService.getUser().getUserData();
        this.ncType = this.ncIdentificationData.ncTypeObject;
        this.scope = {};
        this.location =  $location;
        this.scope = {};
        this.ncLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';
        this.isNcViewOnly = false; 
        this.activate();
    }
    
    activate() {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadNcDomainData();   
    }
    
     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsAdminDrawerView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsGeneralView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.generalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }

    initAttachmentBars() {
        this.causeAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.correctiveActionAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.setupAttachBars(this.causeAttachSettings);
        this.setupAttachBars(this.correctiveActionAttachSettings);
    }
        
    assingViewDataSources(generalView, adminDrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    defaultUiFields() {
        this.adminDrawerView = [];

        this.generalView = [
            {
                id: "ncLetter",
                elementType: "input",
                displayLabelID: "LETTER",
                isVisible: true,
                isReadOnly: true,
                width: 'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "caLetter",
            },           
            {
                id: "letterHighest",
                elementType: "input",
                displayLabelID: "HIGHEST_LETTER",
                isVisible: true,
                isReadOnly: true,
                width: 'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "scope",
                bindValue: "letterHighest",
            },
            {
                id: "loginId",
                elementType: "input",
                displayLabelID: "REVISED_BY",
                isVisible: true,
                isReadOnly: true,
                width:'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "loginId",
            },
            {
                id: "ndate",
                elementType: "input",
                displayLabelID: "DATE_REVISED",
                isVisible: true,
                isReadOnly: true,
                width:'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "ndate",
            },
            {
                id: "caCode",
                elementType: "dropdownInputCombo",
                displayLabelID: "CAUSE_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                width:'col-xs-6 col-sm-3 col-md-3',
                dropdownselection: "causeCodeList",
                bindValue: "caCode",
                inputBindValue: "",
            },
            {
                id: "corrCode",
                elementType: "dropdownInputCombo",
                displayLabelID: "CORRECTIVE_ACTION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                width:'col-xs-6 col-sm-3 col-md-3',
                dropdownselection: "correctCodeList",
                bindValue: "corrCode",
                inputBindValue: "",
            },
            {
                id: "subtierSupplier",
                elementType: "dropdown",
                displayLabelID: "SUBTIER_SUPPLIER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                bindValue: "subtierSupplier",
                width:'col-xs-6 col-sm-3 col-md-3',
                ngBlurEventName:"loadDefectCodeBasedOnDefLocation",
                dropdownselection: "ncDefectLocations"
            },
            {
                id: "causeDescription",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "CAUSE_DESCRIPTION",
                isVisible: true,
                isReadOnly: false,
                width: 'col-xs-12 col-sm-6 col-md-6',
                dataSourceName: "ncLineItem",
                bindValue: "causeDescription",
                attachmentSettingsName: "causeAttachSettings",
                attachmentSaveEventName: "saveCauseAttachments",
                ngChangeEventName: "updateCauseDescription", 
            },
            {
                id: "correctiveActionDescription",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "CORRECTIVE_ACTION_DESCRIPTION",
                isVisible: true,
                isReadOnly: false,
                width: 'col-xs-12 col-sm-6 col-md-6',
                dataSourceName: "ncLineItem",
                bindValue: "correctiveActionDescription",
                attachmentSettingsName: "correctiveActionAttachSettings",
                attachmentSaveEventName: "saveCorrectiveActionAttachments",
                ngChangeEventName: "updateCorrectiveActionDescription", 
            },

        ];
    }

    loadNcDomainData() {   
        this.bindDataToScreen();      
    }

    //  /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
    bindDataToScreen() {
        this.ncDomainData = this.domain.getNcData();
        // this.caLineItem = this.caDomainData.calineCaCo[0];
        this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, 'A');
        if(!this.objectIsEmpty(this.ncLineItem)){
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestNCLine(this.ncDomainData.nclinesCaCo).ncLetter;
            this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
        }
        this.loadUILayout();
        
    }

    // // loadUILayout() {  
    // //     this.defaultUiFields();
    // //     this.assingViewDataSources(this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView);            
    // //     let combinedArrayOfAllSection = [this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView];
    // //     this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    // //     if(this.caRecord){
    // //         if(this.caRecord.caStatus !== 'WCA'){
    // //             this.isCaViewOnly = true;
    // //             this.setScreenViewOnly();
    // //         } 
    // //     }
    // //     this.showHideFieldsBasedOnCaType();
    // //     this.updateViews();
    // // }

}
    }

    populateCodes() {
        this.ncLineItem.causeCodeList = [];
        if(this.ncDomainData.ncCauseCodes){
            for(var i=0; i < this.ncDomainData.ncCauseCodes.length; i++){
                this.ncLineItem.causeCodeList.push(this.ncDomainData.ncCauseCodes[i].causeCode);
            }
        }
        this.ncLineItem.correctCodeList = [];
        if(this.ncDomainData.ncCaCodes){
            for(var i=0; i < this.ncDomainData.ncCaCodes.length; i++){
                this.ncLineItem.correctCodeList.push(this.ncDomainData.ncCaCodes[i].correctCode);
            }
        }
        this.ncLineItem.subtierSupplierList = [];
        if(this.ncDomainData.subtierSuppliers){
            this.ncLineItem.subtierSupplierList.push("");
            for(var i=0; i < this.ncDomainData.subtierSuppliers.length; i++){
                this.ncLineItem.subtierSupplierList.push(this.ncDomainData.subtierSuppliers[i]);
            }
        }
    }

    // saveData() {
    //     let caLineList = angular.copy(this.caDomainData.calineCaCo);
    //     for(var i=0; i < caLineList.length; i++){
    //         caLineList[i].actionDueDate = this.dateToFrmtDate(caLineList[i].actionDueDate);
    //     }
    //     let params = {
    //         calineCaCoList: caLineList,
    //         casn:   this.caRecord.casn,
    //         businessUnit: this.userData.businessUnit,
    //         loginid: this.userData.loginId
    //     }
    //     return this.caCauseCorrectiveActionService.saveCaDiscrepancy(params)
    //         .then(data => {
    //             $log.info('Received: ', data);
    //             let message = data.message;
    //             if (message) {
    //                 if (message.indexOf("exception") >= 0) {
    //                     this.warningMessage = message;
    //                 } else {
    //                     this.warningMessage = this.vari[0][message];
    //                 }
    //                 angular.element('#warningMess').modal('show');
    //             } else {
    //                 this.caDomainData.calineCaCo = data.calineCaCoList;
    //                 this.caLineItem = this.getCALine(this.caDomainData.calineCaCo, this.getLetterFromNumber(this.scope.currentNumber));
    //                 this.updateViews();
    //                 // this.formatDate();
    //                 // this.domain.setCAList(this.caListGridData);
    //             }
    //         });
    // }
    
    // clickPrevious() {
    //     $log.info('clickPrevious');
    //     if (this.scope.currentNumber <= 0) {
    //         return;
    //     }
    //     this.saveData().then(data => {
    //         this.scope.currentNumber--;
    //         this.caLineItem = this.getCALine(this.caDomainData.calineCaCo, this.getLetterFromNumber(this.scope.currentNumber));
    //         this.updateViews();          
    //     });     
    // }
    
    // clickNext() {
    //     $log.info('clickNext');
    //     if (this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || this.scope.currentNumber >= this.getNumberFromLetter(this.scope.letterHighest)) {
    //         return;
    //     }
    //     this.saveData().then(data => {
    //         this.scope.currentNumber++;
    //         this.caLineItem = this.getCALine(this.caDomainData.calineCaCo, this.getLetterFromNumber(this.scope.currentNumber));
    //         this.updateViews();        
    //     });
    // }
    
    // clickFirst() {
    //     $log.info('clickFirst');
    //     if (this.scope.currentNumber <= 0) {
    //         return;
    //     }
    //     this.scope.currentNumber = 0;
    //     this.caLineItem = this.getCALine(this.caDomainData.calineCaCo, this.getLetterFromNumber(this.scope.currentNumber));
    //     this.updateViews();       
    // }

    // clickLast() {
    //     $log.info('clickLast');
    //     if (this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter(this.scope.letterHighest)) {
    //         return;
    //     }
    //     this.scope.currentNumber = this.getNumberFromLetter(this.scope.letterHighest);
    //     this.caLineItem = this.getCALine(this.caDomainData.calineCaCo, this.scope.letterHighest);
    //     this.updateViews();
    // }

    // clickCancel() {
    //     $log.info('clickCancel');
    //     this.caLineItem = this.caDomainData.calineCaCo[this.scope.currentNumber] = jQuery.extend(true, {}, this.caLineItemOrig);
    //     this.updateViews();
    // }

    // objectIsEmpty(obj) {
    //     return Object.keys(obj).length <= 0;
    // }

    updateViews(){
        $log.info('updateViews');
        this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
        // this.formatDate();
        this.populateCodes();
        this.causeAttachSettings.attachmentGrp = this.ncLineItem.attachGrpCause;
        this.correctiveActionAttachSettings.attachmentGrp = this.ncLineItem.attachGrpCa;
        this.resetMemoTextFlags();
        this.loadMemoTextForLetter();
        this.assingViewDataSources(this.generalView, this.adminDrawerView);
    }

    loadMemoTextForLetter(){
        let causeMemoReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: this.ncLineItem.causeMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (causeMemoReqDto.mtsn != null && causeMemoReqDto.mtsn != 0) {
            this.ncCauseCorrectiveActionService.getMemoText(causeMemoReqDto)
                .then(data => {
                    this.ncLineItem.causeDescription = data.text;
                });
        } else {
            this.ncLineItem.causeDescription = '';
        }

        let correctMemoReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: this.ncLineItem.correctMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (correctMemoReqDto.mtsn != null && correctMemoReqDto.mtsn != 0) {
            this.ncCauseCorrectiveActionService.getMemoText(correctMemoReqDto)
                .then(data => {
                    this.ncLineItem.correctiveActionDescription = data.text;
                });
        } else {
            this.ncLineItem.correctiveActionDescription = '';
        }
    }

    saveCauseAttachments(attachmentGrp) {
        console.log("saveCauseAttachments");
        this.caLineItem.attachGrpCause = attachmentGrp;
        this.caLineItem.isCauseAttachmentRevised = 'T';
    }

    saveCorrectiveActionAttachments(attachmentGrp) {
        console.log("saveCorrectiveActionAttachments");
        this.caLineItem.attachGrpCa = attachmentGrp;
        this.caLineItem.isCaAttachmentRevised = 'T';
    }

    updateCauseDescription() {
        console.log("updateCauseDescription");
        this.caLineItem.isCauseTextRevised = 'T';
    }

    updateCorrectiveActionDescription(){
        console.log("updateCorrectiveActionDescription");
        this.caLineItem.isCaTextRevised = 'T';
    }

    resetMemoTextFlags() {
        console.log("resetMemoTextFlags");
        if(this.ncDomainData.nclinesCaCo){
            for (let i = 0; i < this.ncDomainData.nclinesCaCo.length; i++) {
                this.ncDomainData.nclinesCaCo[i].isCauseTextRevised = 'F';
                this.ncDomainData.nclinesCaCo[i].isCaTextRevised = 'F';
                this.ncDomainData.nclinesCaCo[i].isCauseAttachmentRevised = 'F';
                this.ncDomainData.nclinesCaCo[i].isCaAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly() {
        let combinedArrayOfAllSection = [this.generalView, this.adminDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);  
    }

    process() {
        if(this.validateNcLinesCaCo()){
            this.processToWA();
        }
    }

    validateNcLinesCaCo() {
        this.warningMessage = '';
        for (let i = 0; i < this.ncDomainData.nclinesCaCo.length; i++) {
            if(this.lookUpUIElementById["caCode"].isRequired && this.isNullOrEmpty(this.ncDomainData.nclinesCaCo[i].caCode) ){
                this.warningMessage = this.vari[0].CAUSE_CODE_REQUIRED ": "+ this.ncDomainData.nclinesCaCo[i].ncLetter;
                angular.element('#warningMess').modal('show');
                return false;
            }
            if(this.lookUpUIElementById["corrCode"].isRequired && this.isNullOrEmpty(this.ncDomainData.nclinesCaCo[i].corrCode) ){
                this.warningMessage = this.vari[0].CORRECTIVE_ACTION_REQUIRED ": "+ this.ncDomainData.nclinesCaCo[i].ncLetter;
                angular.element('#warningMess').modal('show');
                return false;
            }
            if(this.lookUpUIElementById["subtierSupplier"].isVisible && this.isNullOrEmpty(this.ncDomainData.nclinesCaCo[i].subtierSupplier) && this.ncType.subtierSupplierValidate == 'V'){
                this.warningMessage = this.vari[0].ENTER_SUBTIER_SUPPLIER_REQUIRED ": "+ this.ncDomainData.nclinesCaCo[i].ncLetter;
                angular.element('#warningMess').modal('show');
                return false;
            }
        }

    }

     processToNextNcStatus(){
        let params = {
            ncsn: this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId
        }
        this.ncDiscrepancyService.processToNextNcStatus(params)
            .then(data =>{
                if(data.message){
                    this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                    angular.element('#warningMess').modal('show');
                }
                else{
                    let reqParams = {
                            ncnumber:data.nonconformance.ncnumber,
                            loginId:this.userData.loginId,
                            businessUnit:this.userData.businessUnit,
                            ncsn: data.nonconformance.ncsn,
                            siteCode: this.userData.restrictSupplierSite,
                            supplierNumber: this.userData.restrictSupplier
                        }
                        this.ncDiscrepancyService.getNcRecord(reqParams).
                            then(ncData => {
                                if(ncData.message){

                                }else{
                                    this.domain.setNcData(ncData);
                                    this.ncRecord = ncData.ncRecord;
                                    super.setHeaderInfo(this.ncRecord);
                                    // this.eraseRedBorders();
                                    // Based on NC status change the state     
                                }
                            // this.domain.setCAList(this.caListGridData);
                            })
                }
            });
    }

    // /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(){
        let ncType = this.ncType.typeCode
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: ncType,
            businessUnit: this.userData.businessUnit
        }
        super.loadUILayout(params).then(result =>{
            if(result && angular.isString(result.layoutObject)){
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if(uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    if(uiLayoutObj.adminDrawerView) {
                        this.adminDrawerView = uiLayoutObj.adminDrawerView;
                    }
                    if(uiLayoutObj.generalView) {
                        this.generalView = uiLayoutObj.generalView;
                    }
                } else {
                    this.defaultUiFields();                
                }
            }
            else{
                this.defaultUiFields();
                $log.info("using default UI Layout for screen:"+params.screenName+" type:"+ncType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.generalView, this.adminDrawerView);            
            let combinedArrayOfAllSection = [this.generalView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            if(this.ncRecord){
                if(this.ncRecord.ncStatus !== 'WCA' || this.userData.menuAccessMap.PStsCauseCorrect349 == "V"){
                    this.isNcViewOnly = true;
                    this.setScreenViewOnly();
                }
                else if(!this.userData.menuAccessMap.PStsCauseCorrect349){
                     this.$state.go('error', { data: "User do not have access to the screen : Cause/Corrective Action" }); 
                } 
            }
            this.showHideFieldsBasedOnNcType();
            this.drawAsterisks();
            this.updateViews();
        });
    }

    showHideFieldsBasedOnCaType(){
        if(this.ncType){
            this.lookUpUIElementById["subtierSupplier"].isVisible = true;
            if(this.ncType.subtierSupplierValidate == 'D'){
                this.lookUpUIElementById["subtierSupplier"].isVisible = false;
            }
        }
    }

    drawAsterisks(){
        if(this.ncType){
            this.lookUpUIElementById["caCode"].isRequired = false;
            if(ncType.fillCcWca == "T"){
                this.lookUpUIElementById["caCode"].isRequired = true;
            }
            this.lookUpUIElementById["corrCode"].isRequired = false;
            if(ncType.fillCaWca == "T"){
                this.lookUpUIElementById["corrCode"].isRequired = true;
            }
        }
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let generalView = this.getViewWithoutDataSources(this.generalView);

        let uiLayout = {adminDrawerView: adminDrawerView, generalView: generalView};
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties. 
        
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: this.ncType.typeCode,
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
    
    // /** Convert all string date into javascript object to display in UI*/
    // formatDate(){
    //     this.caLineItem.actionDueDate = this.caLineItem.actionDueDate? this.frmtDateToDate(this.caLineItem.actionDueDate) : null;
    // }

    // openTaskPlanning() {
    //     let params = {
    //         currentLetter: this.caLineItem.caLetter,
    //         fromState: this.$state.current.name
    //     }
    //     this.$state.go('app.correctiveaction.cataskplan', params);
    // }
}

export default ncCauseCorrectiveActionController;
