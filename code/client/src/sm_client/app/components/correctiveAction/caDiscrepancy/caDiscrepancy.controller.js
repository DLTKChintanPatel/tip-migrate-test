'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class caDiscrepancyController extends CorrectiveActionController {
    constructor(caDiscrepancyService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location) {
        super('caDiscrepancy', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.caDiscrepancyService = caDiscrepancyService;
        this.lookUp = {};
        this.caIdentificationData = this.domain.getCaRecord();
        this.caRecord = this.caIdentificationData.caResults;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = {};
        this.location =  $location;
        this.scope = {};
        this.caLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A'; 
        this.activate();
    }
    
    activate() {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadCADiscrepancyData();   
    }

     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsCADrawer = {
            connectWith: '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.CADrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsGeneralView = {
            connectWith: '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.generalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsResponseActionView = {
            connectWith: '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.responseActionView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsContainmentActionView = {
            connectWith: '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.containmentActionView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsRiskAssessmentView = {
            connectWith: '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.riskAssessmentView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
    }

    initAttachmentBars() {
        this.discrepancyAttachSettings = {
            isViewOnly: true,
            moduleType: "CA",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.eraAttachSettings = {
            isViewOnly: true,
            moduleType: "CA",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.containmentAttachSettings = {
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
        this.riskAssessmentAttachSettings = {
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

        this.setupAttachBars(this.discrepancyAttachSettings);
        this.setupAttachBars(this.eraAttachSettings);
        this.setupAttachBars(this.containmentAttachSettings);
        this.setupAttachBars(this.riskAssessmentAttachSettings);
    }

    loadUILayout() {  
        this.defaultUiFields();
        let combinedArrayOfAllSection = [this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.CADrawerView];
        this.lookUp = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.assingViewDataSources(this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.CADrawerView);            
    }

    assingViewDataSources(generalView, responseActionView, containmentActionView, riskAssessmentView, CADrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(responseActionView)
        this.assignUILayoutDataSources(containmentActionView);
        this.assignUILayoutDataSources(riskAssessmentView);
        this.assignUILayoutDataSources(CADrawerView);
    }

    defaultUiFields() {
        this.CADrawerView = [

        ];
        this.generalView = [
            {
                id: 1,
                elementType: "input",
                displayLabelID: "LETTER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caLineItem",
                bindValue: "caLetter",
            },           
            {
                id: 2,
                elementType: "input",
                displayLabelID: "HIGHEST_LETTER",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "scope",
                bindValue: "letterHighest",
            },
            {
                id: 3,
                elementType: "input",
                displayLabelID: "DEFECT_LOCATION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caLineItem",
                bindValue: "defectLocation",

            },
            {
                id: 4,
                elementType: "dropdownInputCombo",
                displayLabelID: "CATEGORY_CODE",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caLineItem",
                bindValue: "caCategory",
                dropdownselection: "caCategoryCode"
            },
            {
                id: 5,
                elementType: "input",
                displayLabelID: "NA",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 6,
                elementType: "dropdown",
                displayLabelID: "PROCESS_CODE",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caLineItem",
                bindValue: "processCode",
                dropdownselection: "caProcessCode"
                
            },
            {
                id: 7,
                elementType: "input",
                displayLabelID: "NA",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 8,
                elementType: "checkbox",
                displayLabelID: "PROBLEM_DEFINED",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caLineItem",
                bindValue: "d2ProblemDefined",
            },
            {
                id: 9,
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "DISCREPANCY_DESCRIPTION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caLineItem",
                bindValue: "descriptionText",
                attachmentSettingsName: "discrepancyAttachSettings",
                attachmentSaveEventName: "saveDiscrepancyAttachments" 
            },


        ];
        this.responseActionView = [
             {
                id: 10,
                elementType: "checkbox",
                displayLabelID: "ERA_IMPLEMENTED",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caLineItem",
                bindValue: "eraImplemented",
            },           
            {
                id: 11,
                elementType: "input",
                displayLabelID: "ERA_PERFORMED_BY",
                isVisible: true,
                isReadOnly: true,
            },
            {
                id: 12,
                elementType: "input",
                displayLabelID: "DATA_ERA_COMPLETE",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caLineItem",
                bindValue: "eraPerformedBy",
                
            },
            {
                id: 13,
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "ERA_COMMENTS",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caLineItem",
                bindValue: "eraText",
                attachmentSettingsName: "eraAttachSettings",
                attachmentSaveEventName: "saveEraAttachments" //no saving at this time but the method would be: "saveResultAttachments"
            },
           
        ];
        this.containmentActionView = [
            {
                id: 14,
                elementType: "checkbox",
                displayLabelID: "CONTAINMENT_IMPLEMENTED",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caLineItem",
                bindValue: "containImplemented",
            },           
            {
                id: 15,
                elementType: "input",
                displayLabelID: "CONTAINMENT_PERFORMED_BY",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caLineItem",
                bindValue: "containPerformedBy",
            },
            {
                id: 16,
                elementType: "input",
                displayLabelID: "DATA_CONTAINMENT_COMPLETE",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caLineItem",
                bindValue: "dateContainComplete",         
            },
             {
                id: 17,
                elementType: "input",
                displayLabelID: "DATA_CONTAINMENT_DUE",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caLineItem",
                bindValue: "dateContainmentDue",  
            },
            {
                id: 18,
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "CONTAINMENT_COMMENTS",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caLineItem",
                bindValue: "containmentText",
                attachmentSettingsName: "containmentAttachSettings",
                attachmentSaveEventName: "saveContainmentAttachments" //no saving at this time but the method would be: "saveResultAttachments" 
            },
           
        ];

        this.riskAssessmentView = [
            {
                id: 19,
                elementType: "checkbox",
                displayLabelID: "RISK_ASSESSMENT_COMPLETED",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caLineItem",
                bindValue: "riskCompleted", 
            },
             {
                id: 20,
                elementType: "input",
                displayLabelID: "RISK_ASSESSMENT_COMPLETED_BY",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caLineItem",
                bindValue: "riskCompletedBy", 
            },
            {
                id: 21,
                elementType: "input",
                displayLabelID: "DATA_RISK_ASSESSMENT_COMPLETED",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caLineItem",
                bindValue: "dateRiskCompleted",
            },
             {
                id: 22,
                elementType: "input",
                displayLabelID: "RISK_ASSESSMENT_LEVEL",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "caLineItem",
                bindValue: "riskAssessmentLevel",
            },
             {
                id: 23,
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "RISK_ASSESSMENT_COMMENTS",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "caLineItem",
                bindValue: "riskAssessmentText",
                attachmentSettingsName: "riskAssessmentAttachSettings",
                attachmentSaveEventName: "saveRiskAssessmentAttachments" //no saving at this time but the method would be: "saveResultAttachments" 
            },
        ];
    }

    loadCADiscrepancyData() {   
        this.bindDataToScreen();        
    }

    processDiscrepancy(path){
        this.location.path( path );
    }

     /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen() {
        this.caDiscrepancyData = this.domain.getCaRecord();
        // this.caLineItem = this.caDiscrepancyData.calineD[0];
        this.caLineItem = this.getCALine('A');
        if(!this.objectIsEmpty(this.caLineItem)){
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCALine().caLetter;
            this.caLineItemOrig = jQuery.extend(true, {}, this.caLineItem);
        }
        this.caLineItem.caCategoryCode = [];
        for(var i=0; i < this.caDiscrepancyData.caCategories.length; i++){
            this.caLineItem.caCategoryCode.push(this.caDiscrepancyData.caCategories[i].caCategory);
        }
        this.caLineItem.caProcessCode = [];
        for(var i=0; i < this.caDiscrepancyData.caProcessCodes.length; i++){
            this.caLineItem.caProcessCode.push(this.caDiscrepancyData.caProcessCodes[i].processCode);
        }
        this.loadUILayout();
        this.updateViews();
    }
    
    clickPrevious() {
        $log.info('clickPrevious');
        if (this.scope.currentNumber <= 0) {
            return;
        }
        this.scope.currentNumber--;
        this.caLineItem = this.getCALine(this.getLetterFromNumber(this.scope.currentNumber));
        this.updateViews();          
    }
    
    clickNext() {
        $log.info('clickNext');
        if (this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || this.scope.currentNumber >= this.getNumberFromLetter(this.scope.letterHighest)) {
            return;
        }
        this.scope.currentNumber++;
        this.caLineItem = this.getCALine(this.getLetterFromNumber(this.scope.currentNumber));
        this.updateViews();
    }
    
    clickFirst() {
        $log.info('clickFirst');
        if (this.scope.currentNumber <= 0) {
            return;
        }
        this.scope.currentNumber = 0;
        this.caLineItem = this.getCALine(this.getLetterFromNumber(this.scope.currentNumber));
        this.updateViews();       
    }

    clickLast(isDeletingLetter) {
        $log.info('clickLast');
        if (this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter(this.scope.letterHighest)) {
            return;
        }
        this.scope.currentNumber = this.getNumberFromLetter(this.scope.letterHighest);
        this.caLineItem = this.getCALine(this.scope.letterHighest);
        this.updateViews();

        if(isDeletingLetter){
            if (this.scope.currentNumber == 0) {
                return;
            }
            const index = this.getCALineIndex(this.getHighestCALine().caLetter);
            this.caDiscrepancyData.calineD.splice(index, 1);
            this.scope.currentNumber--;
            this.caLineItem = this.getCALine(this.getLetterFromNumber(this.scope.currentNumber));
            this.scope.letterHighest = this.getHighestCALine().caLetter ? this.getHighestCALine().caLetter : '';
            this.updateViews();
        }
    }

    clickAdd() {
        $log.info('clickAdd');
        if (this.scope.letterHighest === 'ZZ') {
            this.warningMessage = 'You have already created the maximum number of CA Lines. Please delete one and try again.';
            angular.element('#warningMess').modal('show');
            return;
        }

        this.scope.currentNumber = this.scope.currentNumber != -1 ? this.getNumberFromLetter(this.scope.letterHighest) + 1 : 0;
        this.caLineItem =
            {
                "casn": this.caRecord.casn,
                "caLetter": this.getLetterFromNumber(this.scope.currentNumber),
                "discrepMtsn": 0,
                "revisedBy": null,
                "revisedDate": null,
                "popupComplete": 'F',
                "attachmentGrp": 0,
                "caCategory": '',
                "businessUnit": this.userData.businessUnit,
                "revision": 1,
                "isTextRevised": 'F',
                "processCode": '',
                "caLetterOrd": 0,
                "isPopupRevised": 'F',
                "isAttachmentRevised": 'F',
                "eraImplemented": 'F',
                "eraPerformedBy": '',
                "dateEraComplete": null,
                "eraMtsn": 0,
                "eraAttachmentGrp": 0,
                "isEraTextRevised": 'F',
                "isEraAttachmentRevised": 'F',
                "containImplemented": 'F',
                "containPerformedBy": '',
                "dateContainComplete": null,
                "containMtsn": 0,
                "containAttachmentGrp": 0,
                "isContainTextRevised": 'F',
                "isContainAttachmentRevised": 'F',
                "d2ProblemDefined": 'F',
                "dateContainmentDue": null,
                "isLetterDeleted": 'F',
                "defectLocation": '',
                "riskCompleted": 'F',
                "riskCompletedBy": '',
                "dateRiskCompleted": null,
                "riskMtsn": 0,
                "riskAttachmentGrp": 0,
                "isRiskTextRevised": 'F',
                "isRiskAttachmentRevised": 'F',
                "riskAssessmentLevel": 'F'
            };

        this.caDiscrepancyData.calineD.push(this.caLineItem);
        this.scope.letterHighest = this.caLineItem.caLetter;
        this.updateViews();          
    }

    clickDelete() {
        $log.info('clickDelete');
        this.clickLast(true);
    }

    clickCancel() {
        $log.info('clickCancel');
        this.caLineItem = this.caDiscrepancyData.calineD[this.scope.currentNumber] = jQuery.extend(true, {}, this.caLineItemOrig);
        this.updateViews();
    }

    getCALine(currentLetter) {
        if (currentLetter != '') {
            if (this.caDiscrepancyData.calineD && this.caDiscrepancyData.calineD.length > 0) {
                for (let i = 0; i < this.caDiscrepancyData.calineD.length; i++) {
                    if (this.caDiscrepancyData.calineD[i].caLetter === currentLetter) {
                        return this.caDiscrepancyData.calineD[i];
                    }
                }
            }
        }
        return {};
    }

    getCALineIndex(currentLetter) {
        if (this.caDiscrepancyData.calineD && this.caDiscrepancyData.calineD.length > 0) {
            for (let i = 0; i < this.caDiscrepancyData.calineD.length; i++) {
                if (this.caDiscrepancyData.calineD[i].caLetter === currentLetter) {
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

    getHighestCALine() {
        if (this.caDiscrepancyData.calineD && this.caDiscrepancyData.calineD.length > 0) {
            let largestCALineIndex = 0;
            for (let i = 0; i < this.caDiscrepancyData.calineD.length; i++) {
                if (this.getNumberFromLetter(this.caDiscrepancyData.calineD[i].caLetter) > this.getNumberFromLetter(this.caDiscrepancyData.calineD[largestCALineIndex].caLetter)) {
                    largestCALineIndex = i;
                }
            }
            return this.caDiscrepancyData.calineD[largestCALineIndex];
        }
        return {};
    }

    objectIsEmpty(obj) {
        return Object.keys(obj).length <= 0;
    }

    updateViews(){
        $log.info('updateViews');
        this.caLineItemOrig = jQuery.extend(true, {}, this.caLineItem);
        this.discrepancyAttachSettings.attachmentGrp = this.caLineItem.attachmentGrp;
        this.eraAttachSettings.attachmentGrp = this.caLineItem.eraAttachmentGrp;
        this.containmentAttachSettings.attachmentGrp = this.caLineItem.containAttachmentGrp;
        this.riskAssessmentAttachSettings.attachmentGrp = this.caLineItem.riskAttachmentGrp;
        this.loadMemoTextForLetter();
        this.assingViewDataSources(this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.CADrawerView);
    }

    loadMemoTextForLetter(){
        let descriptionMemoReqDto = {
            moduleType: "CA",
            rStatus: "A",
            mtsn: this.caLineItem.discrepMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0) {
            this.caDiscrepancyService.getMemoText(descriptionMemoReqDto)
                .then(data => {
                    this.caLineItem.descriptionText = data.text;
                });
        } else {
            this.caLineItem.descriptionText = '';
        }

        let eraMemoReqDto = {
            moduleType: "CA",
            rStatus: "A",
            mtsn: this.caLineItem.eraMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (eraMemoReqDto.mtsn != null && eraMemoReqDto.mtsn != 0) {
            this.caDiscrepancyService.getMemoText(eraMemoReqDto)
                .then(data => {
                    this.caLineItem.eraText = data.text;
                });
        } else {
            this.caLineItem.eraText = '';
        }

        let containmentMemoReqDto = {
            moduleType: "CA",
            rStatus: "A",
            mtsn: this.caLineItem.containMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (containmentMemoReqDto.mtsn != null && containmentMemoReqDto.mtsn != 0) {
            this.caDiscrepancyService.getMemoText(containmentMemoReqDto)
                .then(data => {
                    this.caLineItem.containmentText = data.text;
                });
        } else {
            this.caLineItem.containmentText = '';
        }

        let riskAssessmentMemoReqDto = {
            moduleType: "CA",
            rStatus: "A",
            mtsn: this.caLineItem.riskMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (riskAssessmentMemoReqDto.mtsn != null && riskAssessmentMemoReqDto.mtsn != 0) {
            this.caDiscrepancyService.getMemoText(riskAssessmentMemoReqDto)
                .then(data => {
                    this.caLineItem.riskAssessmentText = data.text;
                });
        } else {
            this.caLineItem.riskAssessmentText = '';
        }
        
    }
}

export default caDiscrepancyController;
