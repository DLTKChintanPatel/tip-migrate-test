'use strict';
import $log from 'hlog';
import SupplierMasterController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class smCauseCorrectiveActionController extends supplierMasterController {
    constructor(smCauseCorrectiveActionService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('smCauseCorrectiveAction', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);
        this.smCauseCorrectiveActionService = smCauseCorrectiveActionService;
        this.lookUp = {};
        this.smIdentificationData = this.domain.getDomainData();
        this.smPwadmin = this.domain.getCaPwadmin();
        this.smRecord = this.smIdentificationData.smResults;
        this.userData = this.dataService.getUser().getUserData();
        this.smType = this.smIdentificationData.smTypes;
        this.scope = {};
        this.location =  $location;
        this.scope = {};
        this.smLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';
        this.isCaViewOnly = false;
        this.isSmCauseViewOnly = false; 
        this.activate();
    }
    
    activate() {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadCaDomainData();   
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
         this.sortableOptionsSubTierSupplierView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.subTierSupplierView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCauseDescriptionView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.causeDescriptionView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCorrectiveActionDescView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.correctiveActionDescView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsPreventiveActionDescView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.preventiveActionDescView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsRootCauseView = {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.rootCauseView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsPermanentView= {
            connectWith: '#CACauseParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.permanentView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }

    initAttachmentBars() {
        this.causeAttachSettings = {
            isViewOnly: false,
            moduleType: "CA",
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
            moduleType: "CA",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.preventiveActionAttachSettings = {
            isViewOnly: false,
            moduleType: "CA",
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
        this.setupAttachBars(this.preventiveActionAttachSettings);
    }
        
    assingViewDataSources(generalView, subTierSupplierView, causeDescriptionView, correctiveActionDescView, preventiveActionDescView, rootCauseView, permanentView, adminDrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(subTierSupplierView)
        this.assignUILayoutDataSources(causeDescriptionView);
        this.assignUILayoutDataSources(correctiveActionDescView);
        this.assignUILayoutDataSources(preventiveActionDescView);
        this.assignUILayoutDataSources(rootCauseView);
        this.assignUILayoutDataSources(permanentView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

        defaultUiFields() {
        this.adminDrawerView = [
                            
        ];
        this.generalView = [
            {
                id: "smLetter",
                elementType: "input",
                displayLabelID: "LETTER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "smLineItem",
                bindValue: "smLetter",
            },           
            {
                id: "letterHighest",
                elementType: "input",
                displayLabelID: "HIGHEST_LETTER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "scope",
                bindValue: "letterHighest",
            },
            {
                id: "actionDueDate",
                elementType: "date",
                displayLabelID: "ACTION_DUE_DATE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                bindValue: "actionDueDate",
            },
            {
                id: "causeCode",
                elementType: "dropdownInputCombo",
                displayLabelID: "CAUSE_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                dropdownselection: "causeCodeList",
                bindValue: "causeCode",
                inputBindValue: "",
            },
            {
                id: "correctCode",
                elementType: "dropdownInputCombo",
                displayLabelID: "CA_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                dropdownselection: "correctCodeList",
                bindValue: "correctCode",
                inputBindValue: "",
            },
            {
                id: "costOfQuality",
                elementType: "input",
                displayLabelID: "COST_OF_QUALITY",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                bindValue: "costOfQuality",
            },
            {
                id: "preventiveAction",
                elementType: "checkbox",
                displayLabelID: "PREVENTIVE_ACTION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                bindValue: "preventiveAction",
            },
            {
                id: "correctiveAction",
                elementType: "checkbox",
                displayLabelID: "CORRECTIVE_ACTION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                bindValue: "correctiveAction",
            },
            {
                id: "detailTaskPlanReq",
                elementType: "checkbox",
                displayLabelID: "DETAIL_TASK_PLAN",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                bindValue: "detailTaskPlanReq",
            },


        ];
        this.subTierSupplierView = [
              {
                id: "subtierSupplier",
                elementType: "dropdown",
                displayLabelID: "SUB_TIER_SUPPLIER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                dropdownselection: "subtierSupplierList",
                bindValue: "subtierSupplier",
            }
           
        ];
        this.causeDescriptionView = [
            {
                id: "causeDescription",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "CAUSE_DESCRIPTION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                bindValue: "causeDescription",
                attachmentSettingsName: "causeAttachSettings",
                attachmentSaveEventName: "saveCauseAttachments",
                ngChangeEventName: "updateCauseDescription", 
            },
           
        ];

        this.correctiveActionDescView = [
             {
                id: "correctiveActionDescription",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "CORRECTIVE_ACTION_DESCRIPTION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                bindValue: "correctiveActionDescription",
                attachmentSettingsName: "correctiveActionAttachSettings",
                attachmentSaveEventName: "saveCorrectiveActionAttachments",
                ngChangeEventName: "updateCorrectiveActionDescription", 
            }, 

        ];

         this.preventiveActionDescView = [
             {
                id: "preventiveActionDescription",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "PREVENTIVE_ACTION_DESCRIPTION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                bindValue: "preventiveActionDescription",
                attachmentSettingsName: "preventiveActionAttachSettings",
                attachmentSaveEventName: "savePreventiveActionAttachments",
                ngChangeEventName: "updatePreventiveActionDescription", 
            },
           
        ];

         this.rootCauseView = [
            {
                id: "rcaDefined",
                elementType: "checkbox",
                displayLabelID: "RCA_DEFINED",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                bindValue: "rcaDefined",
                ngChangeEventName: "setResetRcaDefined",
            },
             {
                id: "rcaPerformedBy",
                elementType: "input",
                displayLabelID: "RCA_PERFORMED_BY",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "smLineItem",
                bindValue: "rcaPerformedBy",
            },
             {
                id: "dateRcaDefined",
                elementType: "input",
                displayLabelID: "DATE_RCA_DEFINED",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "smLineItem",
                bindValue: "dateRcaDefined",
            }
        ];

         this.permanentView = [
              {
                id: "pcaDefined",
                elementType: "checkbox",
                displayLabelID: "PCA_DEFINED",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "smLineItem",
                bindValue: "pcaDefined",
                ngChangeEventName: "setResetPcaDefined",
            },
             {
                id: "pcaPerformedBy",
                elementType: "input",
                displayLabelID: "PCA_PERFORMED_BY",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "smLineItem",
                bindValue: "pcaPerformedBy",
            },
             {
                id: "datePcaDefined",
                elementType: "input",
                displayLabelID: "DATE_PCA_COMPLETE",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "smLineItem",
                bindValue: "datePcaDefined",
            },
           
        ];
    }

    loadCaDomainData() {   
        this.bindDataToScreen();      
    }

     /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
    bindDataToScreen() {
        this.smDomainData = this.domain.getDomainData();
        // this.smLineItem = this.smDomainData.calineCaCo[0];
        this.smLineItem = this.getCALine(this.smDomainData.calineCaCo, 'A');
        if(!this.objectIsEmpty(this.smLineItem)){
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCALine(this.smDomainData.calineCaCo).caLetter;
            this.smLineItemOrig = jQuery.extend(true, {}, this.smLineItem);
        }
        this.loadUILayout()
        
    }

    // loadUILayout() {  
    //     this.defaultUiFields();
    //     this.assingViewDataSources(this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView);            
    //     let combinedArrayOfAllSection = [this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView];
    //     this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    //     if(this.smRecord){
    //         if(this.smRecord.smStatus !== 'WCA'){
    //             this.isCaViewOnly = true;
    //             this.setScreenViewOnly();
    //         } 
    //     }
    //     this.showHideFieldsBasedOnCaType();
    //     this.updateViews();
    // }

    showHideFieldsBasedOnCaType(){
        if(this.smType.disableTaskPlan === 'T'){
            this.lookUpUIElementById["detailTaskPlanReq"].isVisible = false;
        }else{
            this.lookUpUIElementById["detailTaskPlanReq"].isVisible = true;
        }
    }

    populateCodes() {
        this.smLineItem.causeCodeList = [];
        if(this.smDomainData.smCauseCodes){
            for(var i=0; i < this.smDomainData.smCauseCodes.length; i++){
                this.smLineItem.causeCodeList.push(this.smDomainData.smCauseCodes[i].causeCode);
            }
        }
        this.smLineItem.correctCodeList = [];
        if(this.smDomainData.smCode){
            for(var i=0; i < this.smDomainData.smCode.length; i++){
                this.smLineItem.correctCodeList.push(this.smDomainData.smCode[i].correctCode);
            }
        }
        this.smLineItem.subtierSupplierList = [];
        if(this.smDomainData.subtierSuppliers){
            this.smLineItem.subtierSupplierList.push("");
            for(var i=0; i < this.smDomainData.subtierSuppliers.length; i++){
                this.smLineItem.subtierSupplierList.push(this.smDomainData.subtierSuppliers[i]);
            }
        }
    }

    saveData() {
        let smLineList = angular.copy(this.smDomainData.calineCaCo);
        for(var i=0; i < smLineList.length; i++){
            smLineList[i].actionDueDate = this.dateToFrmtDate(smLineList[i].actionDueDate);
        }
        let params = {
            calineCaCoList: smLineList,
            smsn:   this.smRecord.smsn,
            businessUnit: this.userData.businessUnit,
            loginid: this.userData.loginId
        }
        return this.smCauseCorrectiveActionService.saveCaDiscrepancy(params)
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
                    this.smDomainData.calineCaCo = data.calineCaCoList;
                    // this.formatDate();
                    // this.domain.setCAList(this.caListGridData);
                }
            });
    }
    
    clickPrevious() {
        $log.info('clickPrevious');
        if (this.scope.currentNumber <= 0) {
            return;
        }
        this.saveData().then(data => {
            this.scope.currentNumber--;
            this.smLineItem = this.getCALine(this.smDomainData.calineCaCo, this.getLetterFromNumber(this.scope.currentNumber));
            this.updateViews();          
        });     
    }
    
    clickNext() {
        $log.info('clickNext');
        if (this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || this.scope.currentNumber >= this.getNumberFromLetter(this.scope.letterHighest)) {
            return;
        }
        this.saveData().then(data => {
            this.scope.currentNumber++;
            this.smLineItem = this.getCALine(this.smDomainData.calineCaCo, this.getLetterFromNumber(this.scope.currentNumber));
            this.updateViews();        
        });
    }
    
    clickFirst() {
        $log.info('clickFirst');
        if (this.scope.currentNumber <= 0) {
            return;
        }
        this.scope.currentNumber = 0;
        this.smLineItem = this.getCALine(this.smDomainData.calineCaCo, this.getLetterFromNumber(this.scope.currentNumber));
        this.updateViews();       
    }

    clickLast() {
        $log.info('clickLast');
        if (this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter(this.scope.letterHighest)) {
            return;
        }
        this.scope.currentNumber = this.getNumberFromLetter(this.scope.letterHighest);
        this.smLineItem = this.getCALine(this.smDomainData.calineCaCo, this.scope.letterHighest);
        this.updateViews();
    }

    clickCancel() {
        $log.info('clickCancel');
        this.smLineItem = this.smDomainData.calineCaCo[this.scope.currentNumber] = jQuery.extend(true, {}, this.smLineItemOrig);
        this.updateViews();
    }

    objectIsEmpty(obj) {
        return Object.keys(obj).length <= 0;
    }

    updateViews(){
        $log.info('updateViews');
        this.smLineItemOrig = jQuery.extend(true, {}, this.smLineItem);
        this.formatDate();
        this.populateCodes();
        this.causeAttachSettings.attachmentGrp = this.smLineItem.attachGrpCause;
        this.correctiveActionAttachSettings.attachmentGrp = this.smLineItem.attachGrpCa;
        this.preventiveActionAttachSettings.attachmentGrp = this.smLineItem.attachGrpPa;
        this.resetMemoTextFlags();
        this.loadMemoTextForLetter();
        this.assingViewDataSources(this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView);
    }

    loadMemoTextForLetter(){
        let causeMemoReqDto = {
            moduleType: "CA",
            rStatus: "A",
            mtsn: this.smLineItem.causeMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (causeMemoReqDto.mtsn != null && causeMemoReqDto.mtsn != 0) {
            this.smCauseCorrectiveActionService.getMemoText(causeMemoReqDto)
                .then(data => {
                    this.smLineItem.causeDescription = data.text;
                });
        } else {
            this.smLineItem.causeDescription = '';
        }

        let correctMemoReqDto = {
            moduleType: "CA",
            rStatus: "A",
            mtsn: this.smLineItem.correctMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (correctMemoReqDto.mtsn != null && correctMemoReqDto.mtsn != 0) {
            this.smCauseCorrectiveActionService.getMemoText(correctMemoReqDto)
                .then(data => {
                    this.smLineItem.correctiveActionDescription = data.text;
                });
        } else {
            this.smLineItem.correctiveActionDescription = '';
        }

        let preventMemoReqDto = {
            moduleType: "CA",
            rStatus: "A",
            mtsn: this.smLineItem.preventMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (preventMemoReqDto.mtsn != null && preventMemoReqDto.mtsn != 0) {
            this.smCauseCorrectiveActionService.getMemoText(preventMemoReqDto)
                .then(data => {
                    this.smLineItem.preventiveActionDescription = data.text;
                });
        } else {
            this.smLineItem.preventiveActionDescription = '';
        }
    }

    saveCauseAttachments(attachmentGrp) {
        console.log("saveCauseAttachments");
        this.smLineItem.attachGrpCause = attachmentGrp;
        this.smLineItem.isCauseAttachmentRevised = 'T';
    }

    saveCorrectiveActionAttachments(attachmentGrp) {
        console.log("saveCorrectiveActionAttachments");
        this.smLineItem.attachGrpCa = attachmentGrp;
        this.smLineItem.isCaAttachmentRevised = 'T';
    }

    savePreventiveActionAttachments(attachmentGrp) {
        console.log("savePreventiveActionAttachments");
        this.smLineItem.attachGrpPa = attachmentGrp;
        this.smLineItem.isPaAttachmentRevised = 'T';
    }

    setResetRcaDefined() {
        let today = new Date();
        this.smLineItem.rcaDefined === 'T'? this.smLineItem.dateRcaDefined = this.dateToFrmtDate(today) : this.smLineItem.dateRcaDefined = null;
        this.smLineItem.rcaDefined === 'T'? this.smLineItem.rcaPerformedBy = this.userData.loginId : this.smLineItem.rcaPerformedBy = null;
    }

    setResetPcaDefined() {
        let today = new Date();
        this.smLineItem.pcaDefined === 'T'? this.smLineItem.datePcaDefined = this.dateToFrmtDate(today) : this.smLineItem.datePcaDefined = null;
        this.smLineItem.pcaDefined === 'T'? this.smLineItem.pcaPerformedBy = this.userData.loginId : this.smLineItem.pcaPerformedBy = null;
    }

    updateCauseDescription() {
        console.log("updateCauseDescription");
        this.smLineItem.isCauseTextRevised = 'T';
    }

    updateCorrectiveActionDescription(){
        console.log("updateCorrectiveActionDescription");
        this.smLineItem.isCaTextRevised = 'T';
    }

    updatePreventiveActionDescription() {
        console.log("updatePreventiveActionDescription");
        this.smLineItem.isPreventTextRevised = 'T';
    }

    resetMemoTextFlags() {
        console.log("resetMemoTextFlags");
        if(this.smDomainData.calineCaCo){
            for (let i = 0; i < this.smDomainData.calineCaCo.length; i++) {
                this.smDomainData.calineCaCo[i].isCauseTextRevised = 'F';
                this.smDomainData.calineCaCo[i].isCaTextRevised = 'F';
                this.smDomainData.calineCaCo[i].isPreventTextRevised = 'F';
                this.smDomainData.calineCaCo[i].isCauseAttachmentRevised = 'F';
                this.smDomainData.calineCaCo[i].isCaAttachmentRevised = 'F';
                this.smDomainData.calineCaCo[i].isPaAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly() {
        let combinedArrayOfAllSection = [this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);  
    }

    process() {
        //TODO: Validate CA line
        this.processToWA();
    }

    // validateCaLines() {
    //     this.warningMessage = '';
    //     let smType = this.caIdentificationData.smTypes;
    //     if(smType.typeStyle === 'T'){
    //         for (let i = 0; i < this.smDomainData.calineCaCo.length; i++) {
    //             if(this.smDomainData.calineCaCo[i].riskCompleted === 'F' && smType.useRiskAssessment === 'T'){
    //                 this.warningMessage = this.vari[0].WARN_RISK_ASSESSMENT_COMPLETE;
    //             }
    //             if(this.smDomainData.calineCaCo[i].containImplemented === 'F' && smType.containment === 'T'){
    //                 this.warningMessage = this.vari[0].WARN_CONTAINMENT_IMPLEMENTED;
    //             }
    //             if(this.smDomainData.calineCaCo[i].eraImplemented === 'F' && smType.emergencyResponse === 'T'){
    //                 this.warningMessage = this.vari[0].WARN_ERA_IMPLEMENTED;
    //             }
    //             if(this.smDomainData.calineCaCo[i].d2ProblemDefined === 'F' && smType.typeStyle === 'T'){
    //                 this.warningMessage = this.vari[0].WARN_D2_PROBLEM_DEFINED;
    //             }
    //         }
    //     }
    //     if(this.warningMessage){
    //         angular.element('#warningMess').modal('show');
    //     }
    // }

    processToWA(){
        let params = {
            nextState: 'WA',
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
                    this.caIdentificationData.caResults = data.smRecord;
                    this.$state.go('app.suppliermaster.smcausecorrectiveaction', {}, {reload: true});
                }    
        }); 
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(){
        let smType = this.smRecord.smType
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: smType,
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
                    if(uiLayoutObj.subTierSupplierView) {
                        this.subTierSupplierView = uiLayoutObj.subTierSupplierView;
                    }
                    if(uiLayoutObj.causeDescriptionView) {
                        this.causeDescriptionView = uiLayoutObj.causeDescriptionView;
                    }
                    if(uiLayoutObj.correctiveActionDescView) {
                        this.correctiveActionDescView = uiLayoutObj.correctiveActionDescView;
                    }
                    if(uiLayoutObj.preventiveActionDescView) {
                        this.preventiveActionDescView = uiLayoutObj.preventiveActionDescView;
                    }
                    if(uiLayoutObj.rootCauseView) {
                        this.rootCauseView = uiLayoutObj.rootCauseView;
                    }
                    if(uiLayoutObj.permanentView) {
                        this.permanentView = uiLayoutObj.permanentView;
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
            this.assingViewDataSources(this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView);            
            let combinedArrayOfAllSection = [this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            if(this.smRecord){
                if(this.smRecord.smStatus !== 'WCA'){
                    this.isCaViewOnly = true;
                    this.setScreenViewOnly();
                } 
            }
            this.showHideFieldsBasedOnCaType();
            this.updateViews();
            this.applyMenuItemAccess();
        });
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let generalView = this.getViewWithoutDataSources(this.generalView);
        let subTierSupplierView = this.getViewWithoutDataSources(this.subTierSupplierView);
        let causeDescriptionView = this.getViewWithoutDataSources(this.causeDescriptionView);
        let correctiveActionDescView = this.getViewWithoutDataSources(this.correctiveActionDescView);
        let preventiveActionDescView = this.getViewWithoutDataSources(this.preventiveActionDescView);
        let rootCauseView = this.getViewWithoutDataSources(this.rootCauseView);
        let permanentView = this.getViewWithoutDataSources(this.permanentView);

        let uiLayout = {adminDrawerView: adminDrawerView, generalView: generalView, subTierSupplierView: subTierSupplierView, causeDescriptionView: causeDescriptionView, correctiveActionDescView: correctiveActionDescView, preventiveActionDescView: preventiveActionDescView, rootCauseView: rootCauseView, permanentView: permanentView};
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties. 
        
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: this.smType.type,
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

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if(this.userData.restrictSupplier && this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V"){
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmCauseViewOnly = true;
        let combinedArrayOfAllSection = [this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);   
    }
    
    /** Convert all string date into javascript object to display in UI*/
    formatDate(){
        this.smLineItem.actionDueDate = this.smLineItem.actionDueDate? this.frmtDateToDate(this.smLineItem.actionDueDate) : null;
    }

    openTaskPlanning() {
        let params = {

        }
        this.$state.go('app.suppliermaster.cataskplan', params);
    }
}

export default smCauseCorrectiveActionController;
