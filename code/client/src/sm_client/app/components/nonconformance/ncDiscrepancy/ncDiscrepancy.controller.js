'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridGetRowIndexByKey} from '../../grid/grid.controller';

class ncDiscrepancyController extends NonconformanceController {
    constructor(ncDiscrepancyService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location) {
        super('ncDiscrepancy', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $location);
        
        this.ncDiscrepancyService = ncDiscrepancyService;
        this.lookUp = {};
        this.ncIdentificationData = this.domain.getNcData();
        this.ncRecord = this.ncIdentificationData.ncRecord;
        this.userData = this.dataService.getUser().getUserData();
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.serialAssignGridData = [];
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
        // this.getNcSerialMaster();
        this.loadNCDiscrepancyData();
    }

    // getNcSerialMaster(){
    //     let req = {
    //         businessUnit: this.userData.businessUnit,
    //         ncsn: this.ncRecord.ncsn
    //     }
    //     this.ncDiscrepancyService.getNcSerialMaster(req)
    //         .then(data =>{
    //             if(data.message){

    //             }else{
    //                 this.domain.setNcSerialMasterList(data.ncSerialMasterList);
    //                 this.ncSerialMasterList = data.ncSerialMasterList;
                    
    //             }
    //         });
    // }

     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsNCDrawer = {
            connectWith: '#NCDiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.NCDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsGeneralView = {
            connectWith: '#NCDiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.generalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsStandardView = {
            connectWith: '#NCDiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.responseActionView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }

        this.sortableOptionsStandardView = {
            disabled : true
        }
    }

    initAttachmentBars() {
        this.discrepancyAttachSettings = {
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

        this.setupAttachBars(this.discrepancyAttachSettings);

    }

    assingViewDataSources(generalView, standardView, NCDrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(standardView)
        this.assignUILayoutDataSources(NCDrawerView);
    }

    defaultUiFields() {
        this.NCDrawerView = [

        ];
        this.generalView = [  
            {
                id: "ncLetter",
                elementType: "input",
                displayLabelID: "LETTER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncLineItem",
                bindValue: "ncLetter",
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
                id: "defectCode",
                elementType: "dropdownInputCombo",
                displayLabelID: "DEFECT_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                dropdownselection: "ncDefectCodes",
                bindValue: "defectCode",
                inputBindValue: "",
            },  
            {
                id: "lineQty",
                elementType: "input",
                displayLabelID: "QUANTITY",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncLineItem",
                bindValue: "lineQty",
            },
            {
                id: "defectQty",
                elementType: "input",
                displayLabelID: "DEFECT_QTY",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                bindValue: "defectQty",
            },
            {
                id: "disposition",
                elementType: "dropdownInputCombo",
                displayLabelID: "PREDISPOSITION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                dropdownselection: "ncPreDispCodes",
                bindValue: "disposition",
                inputBindValue: "",
            },
            {
                id: "dispPn",
                elementType: "input",
                displayLabelID: "PART_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                ngBlurEventName: "validatePartNum",
                bindValue: "dispPn",
            },
            {
                id: "defectLocation",
                elementType: "dropdown",
                displayLabelID: "DEFECT_LOCATION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                bindValue: "defectLocation",
                dropdownselection: "ncDefectLocations"
            },   
            {
                id: "ncCauseCode",
                elementType: "dropdownInputCombo",
                displayLabelID: "CAUSE_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                dropdownselection: "ncCauseCodes",
                bindValue: "causeCode",
                inputBindValue: "",
            },
            {
                id: "dispPnSn",
                elementType: "input",
                displayLabelID: "SERIAL_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                bindValue: "dispPnSn",
            },
            {
                id: "referenceDesignator",
                elementType: "input",
                displayLabelID: "REFERENCE_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                bindValue: "referenceDesignator",
            },
            {
                id: "processCode",
                elementType: "dropdownInputCombo",
                displayLabelID: "PROCESS_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                dropdownselection: "ncProcessCodes",
                ngBlurEventName: "loadDefectCodeBasedOnProc",
                bindValue: "processCode",
                inputBindValue: "",
            },
            {
                id: "canumber",
                elementType: "input",
                displayLabelID: "CANUMBER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncLineItem",
                bindValue: "canumber",
            },          
        ];

        this.standardView = [            
             {
                id: "ncDescText",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "NC_DESC",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                dataSourceName: "ncLineItem",
                bindValue: "descriptionText",
                attachmentSettingsName: "discrepancyAttachSettings",
                attachmentSaveEventName: "saveDiscrepancyAttachments",
                ngChangeEventName: "updateDiscrepancyText", 
            },
        ];
    }

    loadDefectCodeBasedOnDefLocation(){
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        if(ncType){
            if(ncType.useProcessToDefect == "T"){
                let req = {
                    defectLocation: this.ncLineItem.defectLocation,
                    businessUnit: this.getUserData.businessUnit
                }
                this.ncDiscrepancyService.getDefectCodeBasedOnDefLocationForNc(req)
                    .then(data =>{
                        if(data.message){

                        }
                        else{
                            this.ncIdentificationData.ncDefectCodes = data.defectCodeList;
                            this.updateDefectCodeList();
                        }
                    });
            }
        }
    }

    loadDefectCodeBasedOnProc(){
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        if(ncType){
            if(ncType.useDefectLocRel == "T"){
                let req = {
                    processCode: this.ncLineItem.processCode,
                    businessUnit: this.getUserData.businessUnit
                }
                this.ncDiscrepancyService.getDefectCodesBasedOnProcCodeForNc(req)
                    .then(data =>{
                        if(data.message){

                        }
                        else{
                            this.ncIdentificationData.ncDefectCodes = data.defectCodeList;
                            this.updateDefectCodeList();
                        }
                    });
            }
        }
    }



    loadNCDiscrepancyData() {   
        this.bindDataToScreen();        
    }

     /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen() {
        this.ncDiscrepancyData = this.domain.getNcData();
        this.loadSerialAssignGridWithData();
        // this.caLineItem = this.ncDiscrepancyData.ncline[0];
        this.ncLineItem = this.getNCLine('A');
        // this.formatDate();
        if(!this.objectIsEmpty(this.ncLineItem)){
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestNCLine().ncLetter;
            this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
            this.getAllocatedBasedOnLetter(true);
        }else{
            //Create one if no letter exist
            this.scope.currentNumber = -1;
            this.clickAdd();
        }
        this.formatDate();
        this.loadUILayout();
        // this.loadSerialAssignGridWithData();
    }

    // /**This function will update the properties in UI layout based on setup*/
    // showHideFieldsBasedOnCaType(){
    //     let caType = this.caIdentificationData.caTypes;
    //     if(caType.typeStyle === 'T'){
    //         this.lookUpUIElementById["d2ProblemDefined"].isVisible = true;
    //     }else{
    //         this.lookUpUIElementById["d2ProblemDefined"].isVisible = false;
    //     }
    //     this.lookUpUIElementById["dateContainmentDue"].isReadOnly = true;
    //     caType.typeStyle === 'T'? this.lookUpUIElementById["descriptionText"].displayLabelID = "D2_DISCREPANCY_DESCRIPTION" : this.lookUpUIElementById["descriptionText"].displayLabelID = "DISCREPANCY_DESCRIPTION";
    // }

    populateCodes() {
        this.ncLineItem.ncDefectCodes = [];
        if(this.ncDiscrepancyData.ncDefectCodes){
            for(var i=0; i < this.ncDiscrepancyData.ncDefectCodes.length; i++){
                this.ncLineItem.ncDefectCodes.push(this.ncDiscrepancyData.ncDefectCodes[i].defectCode);
            }
        }
        
        this.ncLineItem.ncProcessCodes = [];
        if(this.ncDiscrepancyData.processCodes){
            for(var i=0; i < this.ncDiscrepancyData.processCodes.length; i++){
                this.ncLineItem.ncProcessCodes.push(this.ncDiscrepancyData.processCodes[i].processCode);
            }
        }

        this.ncLineItem.ncCauseCodes = [];
        if(this.ncDiscrepancyData.ncCauseCodes){
            for(var i=0; i < this.ncDiscrepancyData.ncCauseCodes.length; i++){
                this.ncLineItem.ncCauseCodes.push(this.ncDiscrepancyData.ncCauseCodes[i].causeCode);
            }
        }

        this.ncLineItem.ncPreDispCodes = [];
        if(this.ncDiscrepancyData.ncPreDispCodes){
            for(var i=0; i < this.ncDiscrepancyData.ncPreDispCodes.length; i++){
                this.ncLineItem.ncPreDispCodes.push(this.ncDiscrepancyData.ncPreDispCodes[i].disCode);
            }
        }

        this.ncLineItem.ncDefectLocations = [];
        if(this.ncDiscrepancyData.ncDefectLocation){
            for(var i=0; i < this.ncDiscrepancyData.ncDefectLocation.length; i++){
                this.ncLineItem.ncDefectLocations.push(this.ncDiscrepancyData.ncDefectLocation[i].defectLocation);
            }
        }
    }

    updateDefectCodeList(){
        if(this.ncDiscrepancyData.ncDefectCodes){
            for(var i=0; i < this.ncDiscrepancyData.ncDefectCodes.length; i++){
                this.ncLineItem.ncDefectCodes.push(this.ncDiscrepancyData.ncDefectCodes[i].defectCode);
            }
        }
    }

    saveData() {
        let ncLineList = angular.copy(this.ncDiscrepancyData.ncline);
        for(var i=0; i < ncLineList.length; i++){
            ncLineList[i].ndate = this.dateToFrmtDate(ncLineList[i].ndate);
        }
        let params = {
            ncLineList: ncLineList,
            ncsn:   this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            loginid: this.userData.loginId
        }
        return this.ncDiscrepancyService.saveNcDiscrepancy(params)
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
                    this.ncDiscrepancyData.ncline = data.ncLineList;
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
            this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.scope.currentNumber));
            this.getAllocatedBasedOnLetter();
            // this.updateViews();          
        });     
    }
    
    clickNext() {
        $log.info('clickNext');
        if (this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || this.scope.currentNumber >= this.getNumberFromLetter(this.scope.letterHighest)) {
            return;
        }
        this.saveData().then(data => {
            this.scope.currentNumber++;
            this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.scope.currentNumber));
            this.getAllocatedBasedOnLetter();
            // this.updateViews();        
        });
    }
    
    clickFirst() {
        $log.info('clickFirst');
        if (this.scope.currentNumber <= 0) {
            return;
        }
        this.scope.currentNumber = 0;
        this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.scope.currentNumber));
        this.getAllocatedBasedOnLetter();
        // this.updateViews();       
    }

    clickLast(isDeletingLetter) {
        $log.info('clickLast');
        if (this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter(this.scope.letterHighest)) {
            return;
        }
        this.scope.currentNumber = this.getNumberFromLetter(this.scope.letterHighest);
        this.ncLineItem = this.getNCLine(this.scope.letterHighest);
        this.updateViews();

        if(isDeletingLetter){
            if (this.scope.currentNumber == 0) {
                return;
            }
            const index = this.getNCLineIndex(this.getHighestNCLine().caLetter);
            this.caDiscrepancyData.calineD.splice(index, 1);
            this.scope.currentNumber--;
            this.ncLineItem = this.getCALine(this.getLetterFromNumber(this.scope.currentNumber));
            this.scope.letterHighest = this.getHighestNCLine().caLetter ? this.getHighestNCLine().caLetter : '';
            this.updateViews();
        }
    }

    clickAdd() {
        $log.info('clickAdd');
        if (this.scope.letterHighest === 'ZZ') {
            this.warningMessage = 'You have already created the maximum number of NC Lines. Please delete one and try again.';
            angular.element('#warningMess').modal('show');
            return;
        }

        this.scope.currentNumber = this.scope.currentNumber != -1 ? this.getNumberFromLetter(this.scope.letterHighest) + 1 : 0;
        this.ncLineItem =
            {
                "ncsn": this.ncRecord.ncsn,
                "ncLetter": this.getLetterFromNumber(this.scope.currentNumber),
                "lineQty":0,
                "causeCode":'',
                "disposition":'',
                "defectCode":'',
                "nclineMtsn":0,
                "loginid":null,
                "ndate":null,
                "canumber":'',
                "ncLetterOrd":0,
                "popupComplete":'F',
                "defectQty":0,
                "attachmentGrp":0,
                "businessunit":this.userData.businessUnit,
                "defectLocation":'',
                "complainCode":'',
                "revision":1,
                "isTextRevised":'F',
                "dispPn":'',
                "dispPnSn":'',
                "childDocNcsn":0,
                "processCode":'',
                "isPopupRevised":'F',
                "isAttachemntRevised":'F',
                "detailedTaskPlanReq":'F',
                "isLetterDeleted":'F',
                "referenceDesignator":null,
                "investigationMtsn":0,
                "attachmentGrpInvestigation":0,
                "isInvestTextRevised":'F',
                "isInvestAttachmentRevised":'F',
                "modLinkFrom":null,
                "modLinkSn":0
            };
        this.getAllocatedBasedOnLetter(); 
        this.ncDiscrepancyData.ncline.push(this.ncLineItem);
        this.scope.letterHighest = this.ncLineItem.ncLetter;
              
    }

    clickDelete() {
        $log.info('clickDelete');
        this.clickLast(true);
    }

    clickCancel() {
        $log.info('clickCancel');
        this.ncLineItem = this.ncDiscrepancyData.ncline[this.scope.currentNumber] = jQuery.extend(true, {}, this.ncLineItemOrig);
        this.updateViews();
    }

    getNCLine(currentLetter) {
        this.resetMemoTextFlags();
        if (currentLetter != '') {
            if (this.ncDiscrepancyData.ncline && this.ncDiscrepancyData.ncline.length > 0) {
                for (let i = 0; i < this.ncDiscrepancyData.ncline.length; i++) {
                    if (this.ncDiscrepancyData.ncline[i].ncLetter === currentLetter) {
                        return this.ncDiscrepancyData.ncline[i];
                    }
                }
            }
        }
        return {};
    }

    getNCLineIndex(currentLetter) {
        if (this.ncDiscrepancyData.ncline && this.ncDiscrepancyData.ncline.length > 0) {
            for (let i = 0; i < this.ncDiscrepancyData.ncline.length; i++) {
                if (this.ncDiscrepancyData.ncline[i].ncLetter === currentLetter) {
                    return i;
                }
            }
        }
        return -1; //Line doesn't exist
    }

    getLetterFromNumber(currentNumber) {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    getNumberFromLetter(letter) {
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }

    getHighestNCLine() {
        if (this.ncDiscrepancyData.ncline && this.ncDiscrepancyData.ncline.length > 0) {
            let largestNCLineIndex = 0;
            for (let i = 0; i < this.ncDiscrepancyData.ncline.length; i++) {
                if (this.getNumberFromLetter(this.ncDiscrepancyData.ncline[i].ncLetter) > this.getNumberFromLetter(this.ncDiscrepancyData.ncline[largestNCLineIndex].ncLetter)) {
                    largestNCLineIndex = i;
                }
            }
            return this.ncDiscrepancyData.ncline[largestNCLineIndex];
        }
        return {};
    }

    objectIsEmpty(obj) {
        return Object.keys(obj).length <= 0;
    }

    updateViews(){
        $log.info('updateViews');
        this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
        this.formatDate();
        this.populateCodes();
        this.discrepancyAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrp;
        this.loadMemoTextForLetter();
        this.assingViewDataSources(this.generalView, this.standardView, this.NCDrawerView);
    }

    loadMemoTextForLetter(){
        let descriptionMemoReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: this.ncLineItem.nclineMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0) {
            this.ncDiscrepancyService.getMemoText(descriptionMemoReqDto)
                .then(data => {
                    this.ncLineItem.descriptionText = data.text;
                });
        } else {
            this.ncLineItem.descriptionText = '';
        }
    }

    saveDiscrepancyAttachments(attachmentGrp) {
        this.ncLineItem.attachmentGrp = attachmentGrp;
        this.ncLineItem.isAttachmentRevised = 'T';
    }

    updateDiscrepancyText() {
        console.log("updateDiscrepancyText");
        this.ncLineItem.isTextRevised = 'T';
    }

    resetMemoTextFlags() {
        if(this.ncDiscrepancyData.ncline){
            for (let i = 0; i < this.ncDiscrepancyData.ncline.length; i++) {
                this.ncDiscrepancyData.ncline[i].isTextRevised = 'F';
                this.ncDiscrepancyData.ncline[i].isAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly() {
        let combinedArrayOfAllSection = [this.generalView, this.standardView, this.NCDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);  
    }

    process() {
        this.validateNcLines();
    }

    validateNcLines() {
        this.warningMessage = '';
        let ncType = this.ncIdentificationData.ncTypes;
        if(this.warningMessage){
            angular.element('#warningMess').modal('show');
        }
    }

    // processToWCA(){
    //     let params = {
    //         nextState: 'WCA',
    //         currentState: this.caRecord.caStatus,
    //         casn: this.caRecord.casn,
    //         businessUnit: this.userData.businessUnit,   
    //         loginid: this.userData.loginId
    //     }
    //     this.processCa(params).then(data => {
    //             let message = data.message;
    //             if (message) {
    //                 if (message.indexOf("exception") >= 0) {
    //                     this.warningMessage = message;
    //                 } else {
    //                     this.warningMessage = this.vari[0][message];
    //                 }
    //                 angular.element('#warningMess').modal('show');
    //             } else {
    //                 this.caIdentificationData.caResults = data.caRecord;
    //                 this.caIdentificationData.calineCaCo = data.calineCaCo;
    //                 this.$state.go('app.correctiveaction.cacausecorrectiveaction', params);
    //             }    
    //     }); 
    // }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(){
        let ncType = this.ncRecord.ncType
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
                    if(uiLayoutObj.generalView) {
                        this.generalView = uiLayoutObj.generalView;
                    }
                    if(uiLayoutObj.standardView) {
                        this.responseActionView = uiLayoutObj.responseActionView;
                    }
                    if(uiLayoutObj.NCDrawerView) {
                        this.NCDrawerView = uiLayoutObj.NCDrawerView;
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
            this.assingViewDataSources(this.generalView, this.standardView, this.NCDrawerView);            
            let combinedArrayOfAllSection = [this.generalView, this.standardView, this.NCDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            
            // if(this.ncRecord){
            //     if(this.ncRecord.ncStatus !== 'NEW'){
            //         this.isNcViewOnly = true;
            //         this.setScreenViewOnly();
            //     } 
            // }
            // this.showHideFieldsBasedOnCaType();
            this.enableDisableFields();
            // this.updateViews();
            this.drawAsterisks();
        });
    }

    enableDisableFields(){
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        if(ncType){
            if(ncType.processValidate == 'D'){
                this.lookUpUIElementById["processCode"].isVisible = false;
            }
            if(ncType.defLocValidate == 'D'){
                this.lookUpUIElementById["defectLocation"].isVisible = false;
            }
        }
    }

    drawAsterisks() {
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        if(ncType){
            this.lookUpUIElementById["ncDescText"].isRequired = false;
            if(ncType.mustEnterNonconformDesc == "P"){
                this.lookUpUIElementById["ncDescText"].isRequired = true;
            }
            
            this.lookUpUIElementById["ncCauseCode"].isRequired = false;
            if(this.ncRecord.ncStatus == "NEW"){
                if(ncType.fillCcNew == 'T'){
                    this.lookUpUIElementById["ncCauseCode"].isRequired = true;
                }
            }
            else if(this.ncRecord.ncStatus == "SPR"){
                if(ncType.fillCcSpr == 'T'){
                    this.lookUpUIElementById["ncCauseCode"].isRequired = true;
                }
            }
            else if(this.ncRecord.ncStatus == "WPD"){
                if(ncType.fillCcWpd == 'T'){
                    this.lookUpUIElementById["ncCauseCode"].isRequired = true;
                }
            }

            this.lookUpUIElementById["defectCode"].isRequired = false;
            if(this.ncRecord.ncStatus == "NEW"){
                if(ncType.fillDefNew == 'T'){
                    this.lookUpUIElementById["defectCode"].isRequired = true;
                }
            }
            else if(this.ncRecord.ncStatus == "SPR"){
                if(ncType.fillDefSpr == 'T'){
                    this.lookUpUIElementById["defectCode"].isRequired = true;
                }
            }
            else if(this.ncRecord.ncStatus == "WPD"){
                if(ncType.fillDefWpd == 'T'){
                    this.lookUpUIElementById["defectCode"].isRequired = true;
                }
            }
            
            if(this.ncRecord.ncStatus == "NEW"){
                if(ncType.forceDefectQty == 'T'){
                    this.lookUpUIElementById["defectQty"].isRequired = true;
                }else{
                    this.lookUpUIElementById["defectQty"].isRequired = false;
                }
            }
            else if(this.ncRecord.ncStatus == "SPR"){
                if(ncType.forceDefectQty == 'T'){
                    this.lookUpUIElementById["defectQty"].isRequired = true;
                }else{
                    this.lookUpUIElementById["defectQty"].isRequired = false;
                }
            }
            else if(this.ncRecord.ncStatus == "WPD"){
                if(ncType.forceDefectQty == 'T'){
                    this.lookUpUIElementById["defectQty"].isRequired = true;
                }else{
                    this.lookUpUIElementById["defectQty"].isRequired = false;
                }
            }

            if(this.ncRecord.ncStatus == "NEW"){
                if(ncType.fillDisNew == 'T'){
                    this.lookUpUIElementById["disposition"].isRequired = true;
                }else{
                    this.lookUpUIElementById["disposition"].isRequired = false;
                }
            }
            else if(this.ncRecord.ncStatus == "SPR"){
                if(ncType.fillDisSpr == 'T'){
                    this.lookUpUIElementById["disposition"].isRequired = true;
                }else{
                    this.lookUpUIElementById["disposition"].isRequired = false;
                }
            }
            else if(this.ncRecord.ncStatus == "WPD"){
                if(ncType.fillDisWpd == 'T'){
                    this.lookUpUIElementById["disposition"].isRequired = true;
                }else{
                    this.lookUpUIElementById["disposition"].isRequired = false;
                }
            }

            if(ncType.processValidate != 'D'){
                this.lookUpUIElementById["processCode"].isRequired = false;
                if(this.ncRecord.ncStatus == "NEW"){
                    if(ncType.fillPcNew == 'T'){
                        this.lookUpUIElementById["processCode"].isRequired = true;
                    }
                }
                else if(this.ncRecord.ncStatus == "SPR"){
                    if(ncType.fillPcSpr == 'T'){
                        this.lookUpUIElementById["processCode"].isRequired = true;
                    }
                }
                else if(this.ncRecord.ncStatus == "WPD"){
                    if(ncType.fillPcWpd == 'T'){
                        this.lookUpUIElementById["processCode"].isRequired = true;
                    }
                }
            }

            if(ncType.defLocValidate != 'D'){
                this.lookUpUIElementById["defectLocation"].isRequired = false;
                if(this.ncRecord.ncStatus == "NEW"){
                    if(ncType.fillDefLocNew == 'T'){
                        this.lookUpUIElementById["defectLocation"].isRequired = true;
                    }
                }
                else if(this.ncRecord.ncStatus == "SPR"){
                    if(ncType.fillDefLocSpr == 'T'){
                        this.lookUpUIElementById["defectLocation"].isRequired = true;
                    }
                }
                else if(this.ncRecord.ncStatus == "WPD"){
                    if(ncType.fillDefLocWpd == 'T'){
                        this.lookUpUIElementById["defectLocation"].isRequired = true;
                    }
                }
            }
        }
    }

    validatePartNum(){
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        if(ncType.pnValidate == "V"){
            let params ={
                businessUnit: this.userData.businessUnit,
                masterBusinessUnit: this.userData.masterBusinessUnit,
                partNumber: this.ncLineItem.dispPn
            }
            this.ncDiscrepancyService.validatePn(params)
                .then(data =>{
                    if(data.message){
                        this.warningMessage = this.vari[0][message];
                        this.lookUpUIElementById["dispPn"].drawRedBorder = true;
                        angular.element('#warningMess').modal('show');
                    }
                })
        }
        
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let ncType = this.ncIdentificationData.ncTypeObject.typeCode;
        let generalView = this.getViewWithoutDataSources(this.generalView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let NCDrawerView = this.getViewWithoutDataSources(this.NCDrawerView);

        let uiLayout = {generalView: generalView, standardView: standardView, CADrawerView: CADrawerView};
        let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties. 
        
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: ncType,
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

    allocatedDeallocate(){
        angular.element("#allocateDeallocate").modal('show');
        // this.loadTraceGridWithData();
        // this.loadAssignGridWithData();
    }

    getSerialAssignGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncDiscrepancyService.getSerialAssignGridColumns(this.vari[0]);
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes(0);
        }
        gridConfig['paging'] = { 
            pageSize: 3 
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);    
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }       
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    loadSerialAssignGridWithData(){
        this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        this.serialAssignGridData =[];
    }

    /* Trace grid */
    getTraceGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncDiscrepancyService.getTraceGridColumns(this.vari[0]);
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes(0);
        }
        gridConfig['paging'] = { 
            pageSize: 3 
        }
        gridConfig['selection'] = {
            mode: 'multiple' ,
            showCheckBoxesInMultipleMode: 'none'
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClickForTrace', e);
            $log.info('onRowClick Data', e.component.getSelectedRowsData());
            //  $log.info('onRowClick Keys', e.component.getSelectedRowsKeys());
             $log.info('onRowClick Key', gridGetSelectedRowKeys(this.traceGridContainer));
             let rowIndex = gridGetRowIndexByKey(this.traceGridContainer, gridGetSelectedRowKeys(this.traceGridContainer)[0]);
             $log.info('rowIndex', rowIndex);
            this.setDataToGlobalVar(e)
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);    
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }       
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    loadTraceGridWithData(){
        this.traceGridConfig = this.getTraceGridConfig();
        this.traceGridData = [];
    } 

    /* Assign grid */
    getAssignGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncDiscrepancyService.getAssignGridColumns(this.vari[0]);
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes(0);
        }
        gridConfig['paging'] = { 
            pageSize: 3 
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClickForAssign', e);
            this.setDataToGlobalVar(e)
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);    
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }       
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    /* move Tracebility between two grids */ 
    loadAssignGridWithData(){
        this.assignGridConfig = this.getAssignGridConfig();
        this.assignGridData = [];
    } 

    setDataToGlobalVar(e){
        
        this.moveData = e.component.getSelectedRowsData()
        this.eventObjFor = e
    }

    moveTraceToAssign(){
        // let rowIndex = gridGetRowIndexByKey(this.traceGridContainer, this.eventObjFor.key);
        // removeSelectedRowFromTrace();
        // console.log("rowIndex for Trace:", rowIndex);
        // this.traceGridData.splice(rowIndex, 1);
        // this.assignGridData.push(this.moveData[0]);
        // this.assignGridData.push(this.moveData[1]);
        this.insertNcSerialCreate(this.moveData)
    }

    moveAssignToTrace(){
        // let rowIndex = gridGetRowIndexByKey(this.traceGridContainer, this.eventObjFor.key);
        // console.log("rowIndex for Trace:", rowIndex);
        // this.traceGridData.push(this.moveData);
        // this.assignGridData.splice(rowIndex, 1);
        this.deleteNcSerialCreate(this.moveData)
    }

    // closeAllocateDeallocate(){
    //     this.updateQuantityBasedOnGrid();
    // }

    // removeSelectedRowFromTrace(){
    //     for()
    // }

    loadAllocateDeallocateTrace(ncSerialMasterListBasedOnLetterForTrace){
        this.loadTraceGridWithData();
        if(ncSerialMasterListBasedOnLetterForTrace){
            for(var i=0; i < ncSerialMasterListBasedOnLetterForTrace.length; i++){
                let element = {
                    ncsn:ncSerialMasterListBasedOnLetterForTrace[i].ncsn,
                    ncLetter:this.ncLineItem.ncLetter,
                    serialNumber:ncSerialMasterListBasedOnLetterForTrace[i].sn,
                    lotCode: ncSerialMasterListBasedOnLetterForTrace[i].lotCode,
                    dateCode: ncSerialMasterListBasedOnLetterForTrace[i].dateCode,
                    heatCode: ncSerialMasterListBasedOnLetterForTrace[i].heatCode,
                    businessUnit:ncSerialMasterListBasedOnLetterForTrace[i].businessUnit,
                    quantity:ncSerialMasterListBasedOnLetterForTrace[i].quantity,
                    ncTransactSn:ncSerialMasterListBasedOnLetterForTrace[i].ncTransactSn
                }
                this.traceGridData.push(element);
            }
        }
    }

    loadAllocateDeallocateAssign(ncSerialMasterListBasedOnLetterForAssign){
        this.loadAssignGridWithData();
        if(ncSerialMasterListBasedOnLetterForAssign){
            for(var i=0; i < ncSerialMasterListBasedOnLetterForAssign.length; i++){
                let element = {
                    ncsn:ncSerialMasterListBasedOnLetterForAssign[i].ncsn,
                    ncLetter:this.ncLineItem.ncLetter,
                    serialNumber:ncSerialMasterListBasedOnLetterForAssign[i].sn,
                    lotCode: ncSerialMasterListBasedOnLetterForAssign[i].lotCode,
                    dateCode: ncSerialMasterListBasedOnLetterForAssign[i].dateCode,
                    heatCode:ncSerialMasterListBasedOnLetterForAssign[i].heatCode,
                    businessUnit:ncSerialMasterListBasedOnLetterForAssign[i].businessUnit,
                    quantity:ncSerialMasterListBasedOnLetterForAssign[i].quantity,
                    ncTransactSn:ncSerialMasterListBasedOnLetterForAssign[i].ncTransactSn
                }
                this.assignGridData.push(element);
            }
            
        }
        this.serialAssignGridData = this.assignGridData;
    }

    getAllocatedBasedOnLetter(notUpdateViews){
        let params = {
            ncsn: this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            ncLetter: this.ncLineItem.ncLetter
        }
        this.ncDiscrepancyService.getAllocatedBasedOnLetter(params)
            .then(data => {
                if(data.message){

                }
                else{
                    if(data.ncSerialMasterList || data.ncSerialMasterForUnassigned){
                        this.ncSerialMasterListBasedOnLetterForAssign = data.ncSerialMasterList;
                        this.ncSerialMasterListBasedOnLetterForTrace =  data.ncSerialMasterForUnassigned;
                        this.loadAllocateDeallocateAssign(this.ncSerialMasterListBasedOnLetterForAssign);
                        this.loadAllocateDeallocateTrace(this.ncSerialMasterListBasedOnLetterForTrace);
                    }
                }
                this.updateQuantityBasedOnGrid();
                if(notUpdateViews){

                }else{
                    
                    this.updateViews(); 
                }
                
                  
            });
    }

    insertNcSerialCreate(moveData){
        let ncSerailCreateList = [];
        for(var i =0;i<moveData.length ; i++){
            let element ={
                ncsn:moveData[i].ncsn,
                ncLetter: moveData[i].ncLetter,
                businessUnit: moveData[i].businessUnit,
                ncTransactSn: moveData[i].ncTransactSn,
                quantity: moveData[i].quantity,
            }
            ncSerailCreateList.push(element);
        }
        let params ={
            ncSerailCreateList : ncSerailCreateList
        }
        this.ncDiscrepancyService.saveNcSerialCreatePerLetterPerTracebility(params)
            .then(data => {
                if(data.message){

                }else{
                    this.getAllocatedBasedOnLetter(true);
                }
            });
        
    }

    deleteNcSerialCreate(moveData){
        let ncSerailCreateList = [];
        for(var i =0;i<moveData.length ; i++){
            let element ={
                ncsn:moveData[i].ncsn,
                ncLetter: moveData[i].ncLetter,
                businessUnit: moveData[i].businessUnit,
                ncTransactSn: moveData[i].ncTransactSn,
                quantity: moveData[i].quantity,
            }
            ncSerailCreateList.push(element);
        }
        let params ={
            ncSerailCreateList : ncSerailCreateList
        }
        this.ncDiscrepancyService.deleteNcSerialCreate(params)
            .then(data => {
                if(data.message){

                }else{
                    this.getAllocatedBasedOnLetter(true);
                }
            });
    }

    updateQuantityBasedOnGrid(){
        if(this.serialAssignGridData){
            let quantity = 0;
            for(let i=0; i<this.serialAssignGridData.length ; i++){
                quantity = quantity + this.serialAssignGridData[i].quantity;
            }
            this.ncLineItem.lineQty = quantity;
            this.updateViews(); 
        }
    }

    // showStandardText() {
    //     this.standardTextGridConfig = this.geStandardTextGridConfig();
    //     let params = {
    //         businessUnit : this.userData.businessUnit,
    //         caType : this.caIdentificationData.caTypes.type,
    //         useCaToStdText : this.caIdentificationData.caTypes.useCaToStdText
    //     }
    //     this.caDiscrepancyService.getStandardText(params)
    //         .then(data => {
    //             $log.info('Received: ', data);
    //             if (data.message) {
    //                 this.$state.go('error', { data: data.message });                    
    //             }else{
    //                 this.standardTextGridData = data.standardTexts;
    //                 // this.domain.setCAList(this.caListGridData);
    //             }
    //         });
    //     angular.element('#standardTextSelect').modal('show');
    // }

    // geStandardTextGridConfig() {
    //     let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
    //     gridConfig['columns'] = this.caDiscrepancyService.getStandardTextGridColumns(this.vari[0]);
    //     gridConfig['onContentReady'] = (e) => {    
    //         $log.info('onContentReady', e);
    //         e.component.selectRowsByIndexes(0);
    //     }
    //     gridConfig['paging'] = { 
    //         pageSize: 3 
    //     }
    //     gridConfig['onSelectionChanged'] = (e) => {    
    //         $log.info('onSelectionChanged', e);    
    //         if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
    //             this.getStandardTextMemo(e.selectedRowsData[0]);
    //         }       
    //     }
    //     gridConfig['export'] = {
    //         enabled: false
    //     }
    //     return gridConfig;
    // }

    // getStandardTextMemo(selectedRowData) {
    //     $log.info('getStandardTextMemo()', angular.toJson(selectedRowData));
    //     let standardTextMemoReqDto = {
    //         moduleType: "CA",
    //         rStatus: "A",
    //         mtsn: selectedRowData.standMessMtsn,
    //         businessUnit: this.userData.businessUnit
    //     };
    //     if (standardTextMemoReqDto.mtsn != null && standardTextMemoReqDto.mtsn != 0) {
    //         this.caDiscrepancyService.getMemoText(standardTextMemoReqDto)
    //             .then(data => {
    //                 this.standardTextModalValue = data.text;
    //             });
    //     } else {
    //         this.standardTextModalValue = '';
    //     }

    //     this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    // }

    // appendStandardText() {
    //     this.caLineItem.descriptionText = (this.caLineItem.descriptionText || '') + '\n' + (this.standardTextModalValue || '');
    //     this.updateDiscrepancyText();

    //     if (this.standardTextAttachSettings.attachmentGrp != 0) {
    //         var copyAttachmentsDTO = {
    //             copyFromAttachmentDTO: {},
    //             copyToAttachmentDTO: {}
    //         };

    //         copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
    //         copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
    //         copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
    //         copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;

    //         copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.discrepancyAttachSettings.moduleType;
    //         copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
    //         copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.discrepancyAttachSettings.businessUnit;
    //         copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp;

    //         this.dataService.copyAttachments(copyAttachmentsDTO)
    //             .then(result => {
    //                 this.caLineItem.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp = result.data;
    //                 this.caLineItem.isAttachmentRevised = 'T';
    //             });
    //     }
    // }


    /** Convert all string date into javascript object to display in UI*/
    formatDate(){
        this.ncLineItem.ndate = this.ncLineItem.ndate? this.frmtDateToDate(this.ncLineItem.ndate) : null;
    }
}

export default ncDiscrepancyController;
