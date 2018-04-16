'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridGetRowIndexByKey} from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class ncDiscrepancyController extends NonconformanceController {
    constructor(ncDiscrepancyService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ncDiscrepancy', dataService, nonconformancedomain,ncDiscrepancyService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.stateName = $state.current.name;
        this.name = 'ncDiscrepancy';
        this.domain = nonconformancedomain;
        this.ncDiscrepancyService = ncDiscrepancyService;
        if(this.domain.getSiStateData()){
            this.siState =this.domain.getSiStateData();
        }else{
            this.siState = this.$state.previousState.name;
        }

        if ( this.fromState == "/nclist" ) {
            this.directLoad = true;
            this.loadData(this);
        }
        this.lookUp = {};
        this.standardDispoGridContainer = 'standardDispoGridContainer'
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.loginIdContainer = 'loginIdContainer';
        this.parentScope = $scope.$parent.$parent.vm;
        this.serialAssignGridData = [];
        this.location =  $location;
        this.scope = {};
        this.ncLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';
        this.taskPlanEnable = true;
        this.taskPlanHide = false;
        this.processClick = false;
        this.isProcessVisible = true;
        this.isFromNcUIConfig = false;
        this.creatingNC = false;
        this.userClickedOkayForNcDescWarning = [];
        this.userClickedOkayForNcInvestWarning = [];
        this.defaultContacts = [];
        this.traceGridData = [];
        this.assignGridData = [];
        this.internalUser = this.userData.restrictSupplier? false:true;
        if(this.siState == "app.sourceinspection.sourcenccriteriaselect"){
            this.domain.setNcData(this.dataService.getNcData());
            this.domain.setSiStateData(this.siState);
            this.domain.setSelectedListRow(this.dataService.getNcData().ncRecord);
            this.domain.selectedListRow.isNcViewOnly = false;
        }
        if ( !this.directLoad) {
            this.ncIdentificationData = this.domain.getNcData();
            this.ncRecord = this.ncIdentificationData.ncRecord;
        if(this.userData.restrictSupplier) {
            this.getDefaultContacts();
            }
            this.ncType = this.ncIdentificationData.ncTypeObject?this.ncIdentificationData.ncTypeObject:this.domain.getNcType();
        }

        this.setIsStatusViewOnly(false);

        $scope.$on('tip:logout', (event) => {
            $log.info("ncDiscrepancy tip:logout");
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

        let self = this;
        $scope.$on('NC_RECORD_CHANGED', function(event,arg){
            self.$state.go(self.stateName, {}, {reload: self.stateName});
            // Activate not needed, state.go reloads the page & data already
            // self.activate();
        });

        $scope.$on('NC_RECORD_SAVE', function(event,arg){
            self.saveData();
        });

        $scope.$on('NC_RECORD_PROCESS', function(event,arg){
            self.process();
        });

        if ( !this.directLoad ) {
            if((self.ncRecord && self.ncRecord.ncsn) || self.domain.getIsStateFromNcUIConfig() == true){
                self.activate();
            } else {
                self.warningMessage = self.vari[0].SAVE_IDENTIFICATION_FIRST
                angular.element('#warningMess').modal('show');
        }
        }
    }

    loadData(self) {
        self.getNc(self.domain.getSelectedListRow()).then(data => {
            self.domain.setNcData(data.data);
            self.ncIdentificationData = self.domain.getNcData();
            self.ncRecord = self.ncIdentificationData.ncRecord;
            if(self.userData.restrictSupplier) {
                self.getDefaultContacts();
            }
            self.ncType = self.ncIdentificationData.ncTypeObject?self.ncIdentificationData.ncTypeObject:self.domain.getNcType();
            if((self.ncRecord && self.ncRecord.ncsn) || self.domain.getIsStateFromNcUIConfig() == true){
                self.activate();
            }
        else{
                self.warningMessage = self.vari[0].SAVE_IDENTIFICATION_FIRST
            angular.element('#warningMess').modal('show');
        }
        });
    }

    clickOkWarnModal(){
        angular.element('#warningMess').modal('hide');
        if(this.warningMessage == this.vari[0].SAVE_IDENTIFICATION_FIRST){
            // this.$state.go('app.nonconformance.ncidentification');
            super.navigateToPage('ncidentification');
        } else {
            this.doFocus();
        }
    }

    activate() {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadNCDiscrepancyData();
    }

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
                var logEntry = this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }

        this.sortableOptionsStandardView = {
            disabled : true
        }

        if(this.userData.isWebAdmin == false){
            this.sortableOptionsNCDrawer = {
                disabled : true
            }
            this.sortableOptionsGeneralView = {
                disabled : true
            }
            this.sortableOptionsStandardView = {
                disabled : true
            }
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

        this.standardDispoAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.investigationAttachSettings = {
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
        this.setupAttachBars(this.standardDispoAttachSettings);
        this.setupAttachBars(this.investigationAttachSettings);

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
                inputBindValue: "defectCodeDescription",
                ngChangeEventName: "changeDefectCodeDescription",
                drawRedBorder:false
            },
            {
                id: "lineQty",
                elementType: "number",
                displayLabelID: "QUANTITY",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncLineItem",
                bindValue: "lineQty",
                drawRedBorder: false
            },
            {
                id: "defectQty",
                elementType: "number",
                displayLabelID: "DEFECT_QTY",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                bindValue: "defectQty",
                drawRedBorder: false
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
                inputBindValue: "preDispCodeDescription",
                ngChangeEventName: "updatePreDispCodeDescription",
                drawRedBorder: false
            },
            {
                id: "dispPn",
                elementType: "searchableinput",
                displayLabelID: "PART_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                ngBlurEventName: "validatePartNum",
                bindValue: "dispPn",
                ngClickEventName: "insertPartNumber"
            },
            {
                id: "defectLocation",
                elementType: "dropdown",
                displayLabelID: "DEFECT_LOCATION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                bindValue: "defectLocation",
                ngChangeEventName:"loadDefectCodeBasedOnDefLocation",
                dropdownselection: "ncDefectLocations",
                drawRedBorder: false
            },
            {
                id: "causeCode",
                elementType: "dropdownInputCombo",
                displayLabelID: "CAUSE_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncLineItem",
                dropdownselection: "ncCauseCodes",
                bindValue: "causeCode",
                inputBindValue: "causeCodeDescription",
                ngChangeEventName: "updateCauseCodeDescription",
                drawRedBorder: false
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
                cssClass: 'uppercase',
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
                bindValue: "processCode",
                inputBindValue: "processCodeDescription",
                ngChangeEventName: "updateProcessCodeDescription",
                drawRedBorder: false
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
            {
                id: "detailTaskPlanReq",
                elementType: "checkbox",
                displayLabelID: "TASK_PLAN_REQUIRED",
                isVisible: true,
                isReadOnly: false,
                ngChangeEventName: "enableDisableTaskPlanButton",
                dataSourceName: "ncLineItem",
                bindValue: "detailTaskPlanReq",
            },
            {
                id: "loginid",
                elementType: "input",
                displayLabelID: "REVISED_BY",
                isVisible: true,
                isReadOnly: true,
                dataSourceName: "ncLineItem",
                bindValue: "loginid",
            },
            {
                id: "ndate",
                elementType: "input",
                displayLabelID: "DATE_REVISED",
                isVisible: true,
                isReadOnly: true,
                width: 'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "ndate",
            },
        ];

        this.standardView = [
             {
                id: "ncDesc",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "NC_DESC",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                dataSourceName: "ncLineItem",
                bindValue: "ncDesc",
                attachmentSettingsName: "discrepancyAttachSettings",
                attachmentSaveEventName: "saveDiscrepancyAttachments",
                ngChangeEventName: "updateDiscrepancyText",
                drawRedBorder: false,
                zoomMemoEventName: "openZoomMemoForm"
            },
             {
                id: "ncInvestigation",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "INVESTIGATION",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                dataSourceName: "ncLineItem",
                bindValue: "ncInvestigation",
                attachmentSettingsName: "investigationAttachSettings",
                attachmentSaveEventName: "saveInvestigationAttachments",
                ngChangeEventName: "updateInvestigationText",
                drawRedBorder: false,
                zoomMemoEventName: "openZoomMemoForm"
            },
        ];
    }

    loadDefectCodeBasedOnDefLocation(){
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        if(ncType){
            if(ncType.useDefectLocRel == "T" && this.ncLineItem.defectLocation){
                let req = {
                    defectLocation: this.ncLineItem.defectLocation,
                    businessUnit: this.userData.businessUnit
                }
                this.ncDiscrepancyService.getDefectCodeBasedOnDefLocationForNc(req)
                    .then(data =>{
                        if(data.message){
                            this.warningMessage = data.message
                            angular.element('#warningMess').modal('show');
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
            if(ncType.useProcessToDefect == "T" && this.ncLineItem.processCode){
                let req = {
                    processCode: this.ncLineItem.processCode,
                    businessUnit: this.userData.businessUnit
                }
                this.ncDiscrepancyService.getDefectCodesBasedOnProcCodeForNc(req)
                    .then(data =>{
                        if(data.message){
                            this.warningMessage = data.message
                            angular.element('#warningMess').modal('show');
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
        if(this.ncRecord && this.ncRecord.ncsn >0){
            super.lockNc(this.ncRecord.ncsn);
        }
    }

     /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen() {
        if(this.domain.getIsStateFromNcUIConfig() == false){
            this.ncDiscrepancyData = this.domain.getNcData();
            if(this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T'){
                this.loadSerialAssignGridWithData();
            }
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
                this.creatingNC = true;
                this.clickAdd();
            }
        }
        // this.formatDate();
        this.loadUILayout();
    }

    populateCodes() {
        this.ncLineItem.ncDefectCodes = [];
        if(this.ncDiscrepancyData.ncDefectCodes){
            for(let i=0; i < this.ncDiscrepancyData.ncDefectCodes.length; i++){
                this.ncLineItem.ncDefectCodes.push(this.ncDiscrepancyData.ncDefectCodes[i].defectCode);
            }
        }

        this.ncLineItem.ncProcessCodes = [];
        if(this.ncDiscrepancyData.processCodes){
            for(let i=0; i < this.ncDiscrepancyData.processCodes.length; i++){
                this.ncLineItem.ncProcessCodes.push(this.ncDiscrepancyData.processCodes[i].processCode);
            }
        }

        this.ncLineItem.ncCauseCodes = [];
        if(this.ncDiscrepancyData.ncCauseCodes){
            for(let i=0; i < this.ncDiscrepancyData.ncCauseCodes.length; i++){
                this.ncLineItem.ncCauseCodes.push(this.ncDiscrepancyData.ncCauseCodes[i].causeCode);
            }
        }

        this.ncLineItem.ncPreDispCodes = [];
        if(this.ncDiscrepancyData.ncPreDispCodes){
            for(let i=0; i < this.ncDiscrepancyData.ncPreDispCodes.length; i++){
                this.ncLineItem.ncPreDispCodes.push(this.ncDiscrepancyData.ncPreDispCodes[i].disCode);
            }
        }

        this.ncLineItem.ncDefectLocations = [];
        if(this.ncDiscrepancyData.ncDefectLocation){
            for(let i=0; i < this.ncDiscrepancyData.ncDefectLocation.length; i++){
                this.ncLineItem.ncDefectLocations.push(this.ncDiscrepancyData.ncDefectLocation[i].defectLocation);
            }
        }
    }

    changeDefectCodeDescription() {
        this.updateDefectCodeDescription();

        if(this.ncType.ncShowDefDesc == 'T' && this.ncLineItem.defectCodeDescription) {
            this.ncLineItem.ncDesc = (this.ncLineItem.ncDesc || '') + '\n' + (this.ncLineItem.defectCodeDescription || '');
            this.ncLineItem.isTextRevised = 'T';
        }
    }

    updateDefectCodeDescription(){
        if(this.ncDiscrepancyData.ncDefectCodes && this.ncLineItem.defectCode){
            for(let i=0; i < this.ncDiscrepancyData.ncDefectCodes.length; i++){
                if(this.ncLineItem.defectCode == this.ncDiscrepancyData.ncDefectCodes[i].defectCode){
                    this.ncLineItem.defectCodeDescription = this.ncDiscrepancyData.ncDefectCodes[i].defLongDesc;
                }
            }
        }else{
            this.ncLineItem.defectCodeDescription = ""
        }
    }

    updatePreDispCodeDescription(){
        if(this.ncDiscrepancyData.ncPreDispCodes && this.ncLineItem.disposition){
            for(let i=0; i < this.ncDiscrepancyData.ncPreDispCodes.length; i++){
                if(this.ncLineItem.disposition == this.ncDiscrepancyData.ncPreDispCodes[i].disCode){
                    this.ncLineItem.preDispCodeDescription = this.ncDiscrepancyData.ncPreDispCodes[i].disLongDesc;
                }
            }
        }
        else{
            this.ncLineItem.preDispCodeDescription = ""
        }
    }

    updateCauseCodeDescription(){
        if(this.ncDiscrepancyData.ncCauseCodes && this.ncLineItem.causeCode){
            for(let i=0; i < this.ncDiscrepancyData.ncCauseCodes.length; i++){
                if(this.ncLineItem.causeCode == this.ncDiscrepancyData.ncCauseCodes[i].causeCode){
                    this.ncLineItem.causeCodeDescription = this.ncDiscrepancyData.ncCauseCodes[i].causeLongDesc;
                }
            }
        }
        else{
            this.ncLineItem.causeCodeDescription = ""
        }
    }

    updateProcessCodeDescription(){
        if(this.ncDiscrepancyData.processCodes && this.ncLineItem.processCode){
            for(let i=0; i < this.ncDiscrepancyData.processCodes.length; i++){
                if(this.ncLineItem.processCode == this.ncDiscrepancyData.processCodes[i].processCode){
                    this.ncLineItem.processCodeDescription = this.ncDiscrepancyData.processCodes[i].processDesc;
                }
            }
        }
        else{
            this.ncLineItem.processCodeDescription =""
        }

        this.loadDefectCodeBasedOnProc();

    }

    updateDefectCodeList(){
        let defectCodes = []
        if(this.ncDiscrepancyData.ncDefectCodes){
            for(let i=0; i < this.ncDiscrepancyData.ncDefectCodes.length; i++){
                defectCodes.push(this.ncDiscrepancyData.ncDefectCodes[i].defectCode);
            }
        }
        this.ncLineItem.ncDefectCodes = defectCodes;
        this.updateDefectCodeDescription();
    }

    enableDisableTaskPlanButton(){
        this.taskPlanEnable = true;
        if(this.ncType.activateDis == 'F'){
            if((this.ncLineItem && this.ncLineItem.detailTaskPlanReq == 'F')){
                this.taskPlanEnable = false;
            }else if(this.ncLineItem.detailTaskPlanReq == 'T'){
                this.taskPlanEnable = true;
            }
        }
    }

    enableDisableFields(){
        let ncType = this.ncType? this.ncType: this.domain.getNcType();
        let ncPwdAdmin = this.domain.getPwadmin();
        if(ncType){
            this.lookUpUIElementById["defectLocation"].isVisible = ncType.defLocValidate == 'D'? false: true;
            this.lookUpUIElementById["dispPn"].isVisible = ncType.dispPnValidate === 'D'? false : true;
            this.lookUpUIElementById["dispPnSn"].isVisible = ncType.dispSnValidate === 'D'? false : true;
            this.lookUpUIElementById["referenceDesignator"].isVisible = ncType.dispRefDesigValidate === 'D'? false : true;

            if(ncType.activateDis == 'T' || ncType.activateDispositionManager == 'T'){
                this.lookUpUIElementById["detailTaskPlanReq"].isVisible = false;
                this.taskPlanHide = true;
            }
            else{
                this.lookUpUIElementById["detailTaskPlanReq"].detailTaskPlanReq = ncType.activateTaskPlanningDis
                if(ncPwdAdmin.allowEditTaskPlanReq == 'F' || this.getIsStatusViewOnly()){
                    this.lookUpUIElementById["detailTaskPlanReq"].isReadOnly = true
                }
            }

            switch(ncPwdAdmin.allowEditInvestigation) {
                case "0": // No access
                    this.lookUpUIElementById["ncInvestigation"].isVisible = false;
                    break;
                case "1": // View Only
                    this.lookUpUIElementById["ncInvestigation"].isVisible = true;
                    this.lookUpUIElementById["ncInvestigation"].isReadOnly = true;
                    break;
                case "2": // Editable
                    this.lookUpUIElementById["ncInvestigation"].isVisible = true;
                    this.lookUpUIElementById["ncInvestigation"].isReadOnly = this.getIsStatusViewOnly() ? true : false;
                    break;
                default:
                    this.lookUpUIElementById["ncInvestigation"].isVisible = false;
                    break;
            }

        }

        this.isNcNonTraceable = false
        if(this.isFromNcUIConfig == false){
            if(this.ncRecord){
                if(this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F' && !this.getIsStatusViewOnly()){
                    this.lookUpUIElementById["lineQty"].isReadOnly = false
                }
                if(this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F'){
                    this.isNcNonTraceable = true;
                }
            }
            if(ncPwdAdmin.allowProcPre == 'F' && this.ncRecord.ncStatus == 'WPD'){
                this.isProcessVisible = false;
            }
        }
    }

    drawAsterisks() {
        let ncType = this.ncType? this.ncType: this.domain.getNcType();
        if(ncType && this.ncRecord){

            this.lookUpUIElementById["dispPn"].isRequired = ncType.dispPnValidate == "V"? true: false;
            this.lookUpUIElementById["ncDesc"].isRequired = ncType.mustEnterNonconformDesc == "P"? true: false;
            this.lookUpUIElementById["ncInvestigation"].isRequired = ncType.mustEnterInvestigation == "P" && this.lookUpUIElementById["ncInvestigation"].isVisible? true: false;
            this.lookUpUIElementById["referenceDesignator"].isRequired = ncType.forceReferenceDesig === 'T'? true: false;
            this.lookUpUIElementById["defectQty"].isRequired = ncType.forceDefectQty == 'T'? true: false;
            this.lookUpUIElementById["lineQty"].isRequired = true;

            switch (this.ncRecord.ncStatus) {
                case "NEW":
                    this.lookUpUIElementById["causeCode"].isRequired = ncType.fillCcNew == 'T'? true: false;
                    this.lookUpUIElementById["defectCode"].isRequired = ncType.fillDefNew == 'T'? true: false;
                    this.lookUpUIElementById["disposition"].isRequired = ncType.fillDisNew == 'T'? true: false;
                    this.lookUpUIElementById["processCode"].isRequired = ncType.fillPcNew == 'T'? true: false;
                    break;
                case "SPR":
                    this.lookUpUIElementById["causeCode"].isRequired = ncType.fillCcSpr == 'T'? true: false;
                    this.lookUpUIElementById["defectCode"].isRequired = ncType.fillDefSpr == 'T'? true: false;
                    this.lookUpUIElementById["disposition"].isRequired = ncType.fillDisSpr == 'T'? true: false;
                    this.lookUpUIElementById["processCode"].isRequired = ncType.fillPcSpr == 'T'? true: false;
                    break;
                case "WPD":
                    this.lookUpUIElementById["causeCode"].isRequired = ncType.fillCcWpd == 'T'? true: false;
                    this.lookUpUIElementById["defectCode"].isRequired = ncType.fillDefWpd == 'T'? true: false;
                    this.lookUpUIElementById["disposition"].isRequired = ncType.fillDisWpd == 'T'? true: false;
                    this.lookUpUIElementById["processCode"].isRequired = ncType.fillPcWpd == 'T'? true: false;
                    break;
                default:
                    this.lookUpUIElementById["causeCode"].isRequired = false;
                    this.lookUpUIElementById["defectCode"].isRequired = false;
                    this.lookUpUIElementById["disposition"].isRequired = false;
                    this.lookUpUIElementById["processCode"].isRequired = false;
                    break;
            }

            // Defect loc differs from most, in that it has both a Validation & Code Usage parameter
            this.lookUpUIElementById["defectLocation"].isRequired = false;
            if (this.lookUpUIElementById["defectLocation"].isVisible) {
                let defReq = (this.ncRecord.ncStatus == "NEW" && ncType.fillDefLocNew == 'T') ||
                             (this.ncRecord.ncStatus == "SPR" && ncType.fillDefLocSpr == 'T') ||
                             (this.ncRecord.ncStatus == "WPD" && ncType.fillDefLocWpd == 'T');
                this.lookUpUIElementById["defectLocation"].isRequired = defReq;
                this.lookUpUIElementById["defectLocation"].isReadOnly = (!defReq && ncType.lockDefLocFld == 'T');
            }
        }
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    openTaskPlanning() {
        this.saveData().then(data => {
            let params = {
                currentLetter: this.ncLineItem.ncLetter,
                fromState: this.$state.current.name,
                recordIsViewOnly: this.getIsStatusViewOnly(),
                lineNumber: 1
            }
            // this.$state.go('app.nonconformance.nctaskplan', params);
            super.navigateToPage('nctaskplan', params);
        })
    }

    getDefaultContacts() {
        if(this.ncRecord){
            let params = {
                "supplier": this.ncRecord.ncSupplier,
                "siteCode": this.isNullOrEmpty(this.ncRecord.siteCode)? 'N/A' : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            }
            this.dataService.getSupplierDefaultContacts(params).then(data =>{
                if (data.data.message){
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP
                    angular.element('#warningMess').modal('show');
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        this.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            this.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    process(){
        this.processClick = true;
        this.saveData().then(data =>{
            this.validateNclinesData();
        });
    }

    clickWarningYes(){
        if (this.focusId == "ncDesc") {
            this.userClickedOkayForNcDescWarning.push(this.currentLineIndex);
        } else if (this.focusId == "ncInvestigation") {
            this.userClickedOkayForNcInvestWarning.push(this.currentLineIndex);
        }

        angular.element('#warningMessYesNo').modal('hide');
        this.doFocus();
    }

    clickWarningNo(){
        if (this.focusId == "ncDesc") {
            let index = this.userClickedOkayForNcDescWarning.indexOf(this.currentLineIndex)
            if(index > -1){
                this.userClickedOkayForNcDescWarning.splice(index,1)
            }
        } else if (this.focusId == "ncInvestigation") {
            let index = this.userClickedOkayForNcInvestWarning.indexOf(this.currentLineIndex)
            if(index > -1){
                this.userClickedOkayForNcInvestWarning.splice(index,1)
            }
        }

        angular.element('#warningMessYesNo').modal('hide');
        this.doFocus();
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    isRequired(element, value, message) {
        $log.info("isValidField");
        if(this.lookUpUIElementById[element].isRequired && this.isNullOrEmpty(value)){
            this.lookUpUIElementById[element].drawRedBorder = true;
            this.warningMessage = message + ": "+ this.ncLineItem.ncLetter;
            this.focusId = element;
            angular.element('#warningMess').modal('show');
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById[element].drawRedBorder = false;
            return false;
        }
    }

    isRequiredQty(element, value, message) {
        $log.info("isValidField");
        if(this.lookUpUIElementById[element].isRequired && (this.isNullOrEmpty(value) || value <= 0)){
            this.lookUpUIElementById[element].drawRedBorder = true;
            this.warningMessage = message + ": "+ this.ncLineItem.ncLetter;
            this.focusId = element;
            angular.element('#warningMess').modal('show');
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById[element].drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate() {
        if (this.scope.currentNumber != this.origIdx) {
            this.updateViews();
        }
    }

    preloadAllMemos() {
        var deferred = this.$q.defer();
        var promiseList = [];
        for(let i =0; i<this.ncDiscrepancyData.nclines.length;i++){
            let promise = this.loadMemosForLine(i);
            promiseList.push(promise);
        };

        Promise.all(promiseList).then(data => {
            deferred.resolve([]);
        });
        return deferred.promise;
    }

    validateNclinesData(){
        // $log.info("validateNclinesData");
        this.origIdx = this.scope.currentNumber;
        let promise1 = this.preloadAllMemos();
        promise1.then(data => {
            for(let i =0; i<this.ncDiscrepancyData.nclines.length;i++){
                if (this.scope.currentNumber != i) {
                    this.scope.currentNumber = i;
                    this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.scope.currentNumber));
                }
                if (this.isRequired("causeCode", this.ncLineItem.causeCode, this.vari[0].CAUSE_CODE_REQUIRED)) {
                    return false; }
                if (this.isRequired("defectCode", this.ncLineItem.defectCode, this.vari[0].DEFECT_CODE_REQUIRED)) {
                    return false; }
                if (this.isRequired("disposition", this.ncLineItem.disposition, this.vari[0].DISPOSITION_REQUIRED)) {
                    return false; }
                if (this.isRequired("processCode", this.ncLineItem.processCode, this.vari[0].PROCESS_CODE_REQUIRED)) {
                    return false; }
                if (this.isRequired("defectLocation", this.ncLineItem.defectLocation, this.vari[0].DEFECT_LOC_REQUIRED)) {
                    return false; }
                if (this.isRequired("dispPn", this.ncLineItem.dispPn, this.vari[0].PART_NUMBER)) {
                    return false; }
                if (this.isRequired("referenceDesignator", this.ncLineItem.referenceDesignator, this.vari[0].REFERENCE_DESIGNATOR_REQUIRED)) {
                    return false; }
                if (this.isRequiredQty("lineQty", this.ncLineItem.lineQty, this.vari[0].DEFECT_QTY_REQUIRED)) {
                    return false; }
                if (this.isRequiredQty("defectQty", this.ncLineItem.defectQty, this.vari[0].DEFECT_QTY_REQUIRED)) {
                    return false; }

                if(this.lookUpUIElementById["defectQty"].isRequired && this.ncLineItem.defectQty < this.ncLineItem.lineQty){
                    this.lookUpUIElementById["defectQty"].drawRedBorder = true;
                    this.warningMessage = this.vari[0].DEFECT_QTY_MUST_BE_MORE_EQUAL_TO_LINE + ": "+ this.ncLineItem.ncLetter;
                    this.focusId = "defectQty";
                    angular.element('#warningMess').modal('show');
                    this.checkViewUpdate();
                    return false;
                }

                if (this.isRequired("ncDesc", this.ncLineItem.ncDesc, this.vari[0].NC_DESC_REQUIRED)) {
                    return false;
                } else if (this.ncType.mustEnterNonconformDesc == "M" && this.isNullOrEmpty(this.ncLineItem.ncDesc)){
                    if(!this.userClickedOkayForNcDescWarning.includes(i)){
                        this.lookUpUIElementById["ncDesc"].drawRedBorder = true;
                        this.warningMessage = this.vari[0].NC_DESC_NOT_ENTERED + ": "+ this.ncLineItem.ncLetter;
                        this.currentLineIndex = i;
                        this.focusId = "ncDesc";
                        angular.element('#warningMessYesNo').modal('show');
                        this.checkViewUpdate();
                        return false;
                    }
                }

                if (this.lookUpUIElementById["ncInvestigation"].isVisible) {
                    if (this.isRequired("ncInvestigation", this.ncLineItem.ncInvestigation, this.vari[0].INVESTIGATION_REQUIRED)) {
                        return false;
                    } else if (this.ncType.mustEnterInvestigation == "M" && this.isNullOrEmpty(this.ncLineItem.ncInvestigation)){
                        if(!this.userClickedOkayForNcInvestWarning.includes(i)){
                            this.lookUpUIElementById["ncInvestigation"].drawRedBorder = true;
                            this.warningMessage = this.vari[0].NC_INVEST_NOT_ENTERED + ": "+ this.ncLineItem.ncLetter;
                            this.currentLineIndex = i;
                            this.focusId = "ncInvestigation";
                            angular.element('#warningMessYesNo').modal('show');
                            this.checkViewUpdate();
                            return false;
                        }
                    }
                }
            }

            // everything else passed, so continue
            this.validateQtyAndProcess();
        });
    }

    validateQtyAndProcess(){
        let nclinesQtyTotal = 0;
        if(this.ncRecord.ncLotControlled == 'T' || this.ncRecord.ncSerials != 'T'){
            for(let i =0; i<this.ncDiscrepancyData.nclines.length;i++){
                nclinesQtyTotal = nclinesQtyTotal + this.ncDiscrepancyData.nclines[i].lineQty
            }
            if(nclinesQtyTotal < this.ncRecord.ncQtyNc){
                this.warningMessage = this.vari[0].QTY_DO_NOT_MATCH
                angular.element('#warningMess').modal('show');
                return false;
            }else{
                this.processToNextNcStatus();
            }
        }
        else if(this.ncRecord.ncSerials == 'T'){
            let params = {
                ncsn: this.ncRecord.ncsn,
                businessUnit: this.userData.businessUnit
            }
            this.ncDiscrepancyService.validateSerialAllotment(params)
                .then(data =>{
                    if(data.message){
                        this.warningMessage = data.avaliableSerialNums + " " + this.vari[0].UNASSIGNED_SERIAL_NUMS + " " + data.unassignedSerialNums +" " + this.vari[0].NOT_ALLOCATED
                        angular.element('#warningMess').modal('show');
                        return false;
                    }
                    else{
                        this.processToNextNcStatus();
                    }
                })
        }else{
            this.processToNextNcStatus();
        }
    }

    saveDataWhenNavigateLatters() {
        if(this.ncRecord.ncsn){
            let ncLineList = angular.copy(this.ncDiscrepancyData.nclines);
            for(let i=0; i < ncLineList.length; i++){
                ncLineList[i].ndate = this.dateToFrmtDate(ncLineList[i].ndate);
            }

            let params = {
                ncLineList: ncLineList,
                ncsn:   this.ncRecord.ncsn,
                businessUnit: this.userData.businessUnit,
                loginId: this.userData.loginId
            }

            this.domain.clearMemoText();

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
                        this.ncDiscrepancyData.nclines = data.ncLineList;
                        this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.scope.currentNumber));
                    }
                });
        }
    }

    saveData(cleanup) {
        if(this.ncRecord.ncsn){
            let ncLineList = angular.copy(this.ncDiscrepancyData.nclines);
            for(let i=0; i < ncLineList.length; i++){
                ncLineList[i].ndate = this.dateToFrmtDate(ncLineList[i].ndate);
            }
            let params = {
                ncLineList: ncLineList,
                ncsn:   this.ncRecord.ncsn,
                businessUnit: this.userData.businessUnit,
                loginId: this.userData.loginId
            }
            if(cleanup){
                super.saveAndCleanup(params, cleanup);
            }
            else{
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
                            this.ncDiscrepancyData.nclines = data.ncLineList;
                            this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.scope.currentNumber));
                            this.updateViews();
                            if(!this.processClick){
                                this.checkFromState();
                            }
                        }
                    });
            }
        }
    }

    checkFromState(){
        if(this.siState == "app.sourceinspection.sourcenccriteriaselect"){
            this.$state.go('app.sourceinspection.sourceresults');
        }
    }

    processToNextNcStatus(){
        let params = {
            ncsn: this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            enableApprovalByLocateCode: this.ncType.enableApprovalRelation == 'T'? true : false,
            isCreateApprovalGroup: false,
            loginId: this.userData.loginId
        }
        this.ncDiscrepancyService.getNextStatusAssignTo(params).then(data => {
            if(data.message){
                this.warningMessage = data.message;
                angular.element('#warningMess').modal('show');
            }else{
                if(data.approvalGroup && data.approvalGroup.length > 0){
                    this.nextStatusAssignee = data.approvalGroup;
                    if(this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase()){
                        this.ncRecord.ncWhoResp = this.nextStatusAssignee;
                        this.processToNextStatus();
                    }else{
                        params = {
                            businessUnit: this.userData.businessUnit,
                            approvalGroup: this.nextStatusAssignee
                        };
                        this.ncDiscrepancyService.getApprovalData(params).
                        then(data => {
                            if(data.message){
                                this.warningMessage = data.message;
                                angular.element('#warningMess').modal('show');
                            }
                            else{
                                this.loginIdGridData = data.loginIdList;
                                if(this.loginIdGridData && this.loginIdGridData.length > 0){
                                    this.loginIdGridConfig = this.getLoginIdGridConfig();
                                    angular.element('#loginIdModal').modal('show');
                                }
                                else{
                                    this.ncRecord.ncWhoResp = data.approvalGroup
                                    this.processToNextStatus();
                                }
                            }
                        })
                    }
                }else{
                    this.processToNextStatus();
                }
            }
        })
    }


    loginIdModalClickOk(){
        this.ncRecord.ncWhoResp = this.assignToTemp;
        angular.element('#loginIdModal').modal('hide');
        this.processToNextStatus();
    }

    loginIdModalClickCancel(){
        this.assignToTemp = null;
        angular.element('#loginIdModal').modal('hide');
    }


    processToNextStatus(){
        let params = {
            ncsn: this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            enableApprovalByLocateCode: this.ncType.enableApprovalRelation == 'T'? true : false,
            loginId: this.userData.loginId,
            ncWhoResp: this.ncRecord.ncWhoResp
        }
        this.ncDiscrepancyService.processToNextNcStatus(params)
            .then(data =>{
                if(data.message){
                    this.warningMessage = this.vari[0][data.message];
                    if(!this.warningMessage){
                        this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                    }
                    angular.element('#warningMess').modal('show');
                }
                else{
                    if(data.isCreateApprovalGroup){
                        this.isCreateApprovalGroup = data.isCreateApprovalGroup;
                        openPersonApprovalGroupModal(this,"NC_APPROVALS");
                    }else{
                    let reqParams = {
                            ncnumber:data.ncRecord.ncnumber,
                            loginId:this.userData.loginId,
                            businessUnit:this.userData.businessUnit,
                            ncsn: data.ncRecord.ncsn,
                            siteCode: data.ncRecord.siteCode,
                            supplierNumber: data.ncRecord.ncSupplier,
                            securityGroups: this.userData.securityGroups
                        }
                        this.ncDiscrepancyService.getNcRecord(reqParams).
                            then(ncData => {
                                if(ncData.message){
                                    this.warningMessage = ncData.message;
                                    angular.element('#warningMess').modal('show');
                                }else{
                                    this.domain.setNcData(ncData);
                                    this.ncRecord = ncData.ncRecord;
                                    super.setHeaderInfo(this.ncRecord, this.parentScope);
                                    // this.eraseRedBorders();
                                    this.domain.setHighestLetter(this.scope.letterHighest);
                                    if(this.ncRecord.ncStatus == 'SPR' || this.ncRecord.ncStatus == 'WPD'){
                                        // this.$state.go('app.nonconformance.ncdiscrepancy', {}, {reload: true});
                                        super.navigateToPage('ncdiscrepancy', {}, true);
                                    }
                                    else{
                                        this.changeState();
                                    }
                                    if(this.userData.restrictSupplier) {
                                        this.getDefaultContacts();
                                    }
                                }
                            })
                    }
                }
            });
    }

    changeState(){
        if(this.ncRecord.ncStatus == 'WCA'){
            // this.$state.go('app.nonconformance.nccausecorrectiveaction');
            super.navigateToPage('nccausecorrectiveaction');
        }
        else if(this.ncRecord.ncStatus == 'WD'){
            // this.$state.go('app.nonconformance.ncdisposition');
            super.navigateToPage('ncdisposition');
        }
        else if(this.ncRecord.ncStatus == 'WA'){
            // this.$state.go('app.nonconformance.ncdiscrepancy', {}, {reload: true});
            super.navigateToPage('ncdiscrepancy', {}, true);
        }
        else if(this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS'){
            // this.$state.go('app.nonconformance.ncclosure');
            super.navigateToPage('ncclosure');
        }
    }

    setActiveRecord(index) {
        // No need to hit the server if we can't edit the data
        if (this.isStatusViewOnly) {
            this.scope.currentNumber = index;
            this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.scope.currentNumber));
            this.getAllocatedBasedOnLetter();
        } else {
            this.saveDataWhenNavigateLatters().then(data => {
                this.scope.currentNumber = index;
                this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.scope.currentNumber));
                this.getAllocatedBasedOnLetter();
            });
        }
    };

    clickPrevious() {
        // $log.info('clickPrevious');
        if (this.scope.currentNumber <= 0) {
            return;
        }

        let index = this.scope.currentNumber - 1;
        this.setActiveRecord(index);
    }

    clickNext() {
        // $log.info('clickNext');
        if (this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || this.scope.currentNumber >= this.getNumberFromLetter(this.scope.letterHighest)) {
            return;
        }
        let index = this.scope.currentNumber + 1;
        this.setActiveRecord(index);
    }

    clickFirst() {
        // $log.info('clickFirst');
        if (this.scope.currentNumber <= 0) {
            return;
        }

        this.setActiveRecord(0);
    }

    clickLast() {
        $log.info('clickLast');
        if (this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter(this.scope.letterHighest)) {
            return;
        }

        let index = this.getNumberFromLetter(this.scope.letterHighest);
        this.setActiveRecord(index);
    }

    clickAdd() {
        $log.info('clickAdd');
        if (this.scope.letterHighest === 'ZZ') {
            this.warningMessage = 'You have already created the maximum number of NC Lines. Please delete one and try again.';
            angular.element('#warningMess').modal('show');
            return;
        }
        this.saveData().then(data => {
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
                    "businessUnit":this.userData.businessUnit,
                    "defectLocation":'',
                    "complainCode":'',
                    "revision":1,
                    "isTextRevised":'F',
                    "dispPn":'',
                    "dispPnSn":'',
                    "childDocNcsn":0,
                    "processCode":'',
                    "isPopupRevised":'F',
                    "isAttachmentRevised":'F',
                    "detailTaskPlanReq":this.ncType.activateDis == 'F'? this.ncType.activateTaskPlanningDis:'F',
                    "isLetterDeleted":'F',
                    "referenceDesignator":null,
                    "investigationMtsn":0,
                    "attachmentGrpInvestigation":0,
                    "isInvestTextRevised":'F',
                    "isInvestAttachmentRevised":'F',
                    "modLinkFrom":null,
                    "modLinkSn":0,
                    "causeCodeDescription":'',
                    "defectCodeDescription":'',
                    "preDispCodeDescription":'',
                    "processCodeDescription":'',
                    "ncDesc": '',
                    "ncInvestigation": ''
                };
            if(this.ncType.autofillNcdescWithSummary == 'T' && this.ncLineItem.ncLetter == 'A'){
                this.ncLineItem.ncDesc = this.ncRecord.ncSummary;
                this.ncLineItem.isTextRevised = 'T'
            }
            if(this.ncType.forceCcPre){
                this.ncLineItem.causeCode = this.ncType.forceCcPre
            }
            if(this.ncType.forceDisPre){
                this.ncLineItem.disposition = this.ncType.forceDisPre
            }
            if(this.ncType.forceProcessPre){
                this.ncLineItem.processCode = this.ncType.forceProcessPre
            }
            this.ncDiscrepancyData.nclines.push(this.ncLineItem);
            this.scope.letterHighest = this.ncLineItem.ncLetter;
            this.updateViews();
            this.creatingNc = false;
        });

    }

    clickDelete() {
        $log.info('clickDelete');
        if (this.scope.currentNumber != this.getNumberFromLetter(this.scope.letterHighest)) {
            //display warning
            return;
        }
        const index = this.getNCLineIndex(this.getHighestNCLine().ncLetter);
        this.ncDiscrepancyData.nclines.splice(index, 1);
        this.scope.currentNumber--;
        this.ncLineItem = this.getNCLine(this.getLetterFromNumber(this.scope.currentNumber));
        this.scope.letterHighest = this.getHighestNCLine().ncLetter ? this.getHighestNCLine().ncLetter : '';
        this.updateViews();
        this.saveData();
        this.getAllocatedBasedOnLetter();

    }

    clickCancel() {
        $log.info('clickCancel');
        this.ncLineItem = this.ncDiscrepancyData.nclines[this.scope.currentNumber] = jQuery.extend(true, {}, this.ncLineItemOrig);
        this.updateViews();
    }

    getNCLine(currentLetter) {
        this.resetMemoTextFlags();
        if (currentLetter != '') {
            if (this.ncDiscrepancyData.nclines && this.ncDiscrepancyData.nclines.length > 0) {
                for (let i = 0; i < this.ncDiscrepancyData.nclines.length; i++) {
                    if (this.ncDiscrepancyData.nclines[i].ncLetter === currentLetter) {
                        return this.ncDiscrepancyData.nclines[i];
                    }
                }
            }
        }
        return {};
    }

    getNCLineIndex(currentLetter) {
        if (this.ncDiscrepancyData.nclines && this.ncDiscrepancyData.nclines.length > 0) {
            for (let i = 0; i < this.ncDiscrepancyData.nclines.length; i++) {
                if (this.ncDiscrepancyData.nclines[i].ncLetter === currentLetter) {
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
        if (this.ncDiscrepancyData.nclines && this.ncDiscrepancyData.nclines.length > 0) {
            let largestNCLineIndex = 0;
            for (let i = 0; i < this.ncDiscrepancyData.nclines.length; i++) {
                if (this.getNumberFromLetter(this.ncDiscrepancyData.nclines[i].ncLetter) > this.getNumberFromLetter(this.ncDiscrepancyData.nclines[largestNCLineIndex].ncLetter)) {
                    largestNCLineIndex = i;
                }
            }
            return this.ncDiscrepancyData.nclines[largestNCLineIndex];
        }
        return {};
    }

    objectIsEmpty(obj) {
        return Object.keys(obj).length <= 0;
    }

    updateViews(){
        $log.info('updateViews');
        this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
        // this.formatDate();
        this.enableDisableTaskPlanButton();
        this.populateCodes();
        this.updateDefectCodeDescription();
        this.updatePreDispCodeDescription();
        this.loadDefectCodeBasedOnDefLocation();
        this.updateCauseCodeDescription();
        this.updateProcessCodeDescription();
        this.discrepancyAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrp;
        this.investigationAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrpInvestigation;
        let promise1 = this.loadMemosForLine(this.scope.currentNumber);
        promise1.then(data => {
            this.assingViewDataSources(this.generalView, this.standardView, this.NCDrawerView);
        });
    }

    updateMemosTextForLetter() {
        if (this.ncLineItem.isTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.nclineMtsn, this.ncLineItem.ncDesc);
        }
        if (this.ncLineItem.isInvestTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.investigationMtsn, this.ncLineItem.ncInvestigation);
        }
    }

    loadMemosForLine(lineIndex) {
        var deferred = this.$q.defer();
        let promise1 = this.loadDescMemoTextForLetter(lineIndex);
        let promise2 = this.loadInvestMemoTextForLetter(lineIndex);
        Promise.all([promise1, promise2]).then(data => {
            deferred.resolve([]);
        });
        return deferred.promise;
    }

    loadDescMemoTextForLetter(lineIndex){
        var deferred = this.$q.defer();
        // Nonconformance Description
        let memoTextReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: this.ncDiscrepancyData.nclines[lineIndex].nclineMtsn,
            businessUnit: this.userData.businessUnit
        };

        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            let memoText = this.domain.getMemoText(memoTextReqDto.mtsn);

            if (memoText != null) {
                this.ncDiscrepancyData.nclines[lineIndex].ncDesc = memoText;
                deferred.resolve([]);
            } else {
                return this.ncDiscrepancyService.getMemoText(memoTextReqDto)
                    .then(data => {
                        this.ncDiscrepancyData.nclines[lineIndex].ncDesc = data.text;
                        this.domain.setMemoText(memoTextReqDto.mtsn, data.text);
                        deferred.resolve([]);
                    });
            }
        } else {
            if(!this.creatingNC){
                this.ncDiscrepancyData.nclines[lineIndex].ncDesc = '';
            }
            deferred.resolve([]);
        }
        return deferred.promise;
    }

    loadInvestMemoTextForLetter(lineIndex){
        var deferred = this.$q.defer();
        // Investigation Description
        let memoTextReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: this.ncDiscrepancyData.nclines[lineIndex].investigationMtsn,
            businessUnit: this.userData.businessUnit
        };

        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            let memoText = this.domain.getMemoText(memoTextReqDto.mtsn);

            if (memoText != null) {
                this.ncDiscrepancyData.nclines[lineIndex].ncInvestigation = memoText;
                deferred.resolve([]);
            } else {
                return this.ncDiscrepancyService.getMemoText(memoTextReqDto)
                    .then(data => {
                        this.ncDiscrepancyData.nclines[lineIndex].ncInvestigation = data.text;
                        this.domain.setMemoText(memoTextReqDto.mtsn, data.text);
                        deferred.resolve([]);
                    });
            }
        } else {
            if(!this.creatingNC){
                this.ncDiscrepancyData.nclines[lineIndex].ncInvestigation = '';
            }
            deferred.resolve([]);
        }
        return deferred.promise;
    }

    saveDiscrepancyAttachments(attachmentGrp) {
        this.ncLineItem.attachmentGrp = attachmentGrp;
        this.ncLineItem.isAttachmentRevised = 'T';
    }

    saveInvestigationAttachments(attachmentGrp) {
        this.ncLineItem.attachmentGrpInvestigation = attachmentGrp;
        this.ncLineItem.isInvestAttachmentRevised = 'T';
    }

    updateDiscrepancyText() {
        console.log("updateDiscrepancyText");
        this.ncLineItem.isTextRevised = 'T';
    }

    updateInvestigationText() {
        console.log("updateInvestigationText");
        this.ncLineItem.isInvestTextRevised = 'T';
    }

    resetMemoTextFlags() {
        if(this.ncDiscrepancyData.nclines){
            for (let i = 0; i < this.ncDiscrepancyData.nclines.length; i++) {
                this.ncDiscrepancyData.nclines[i].isTextRevised = 'F';
                this.ncDiscrepancyData.nclines[i].isAttachmentRevised = 'F';
                this.ncDiscrepancyData.nclines[i].isInvestTextRevised = 'F';
                this.ncDiscrepancyData.nclines[i].isInvestAttachmentRevised = 'F';
            }
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        this.discrepancyAttachSettings.isViewOnly = true;
        this.standardDispoAttachSettings.isViewOnly = true;
        this.investigationAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [this.generalView, this.standardView, this.NCDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    setIsStatusViewOnly(disabled) {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled(!disabled);
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(){
        let params = {
            loginId : this.userData.loginId,
            screenName : this.name,
            typeCode: this.ncType.typeCode,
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
                        this.standardView = uiLayoutObj.standardView;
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
                $log.info("using default UI Layout for screen:"+params.screenName+" type:"+this.ncType.typeCode);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.generalView, this.standardView, this.NCDrawerView);
            let combinedArrayOfAllSection = [this.generalView, this.standardView, this.NCDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            super.setHeaderInfo(this.ncRecord, this.parentScope);
            if(this.domain.getIsStateFromNcUIConfig() == true){
                this.setIsStatusViewOnly(true);
                this.isFromNcUIConfig = true;
                this.scope.letterHighest = '';
            }
            else if(!this.userData.restrictSupplier){
                if(this.ncRecord && this.ncRecord.ncStatus ){
                    if((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V') ||  this.ncIdentificationData.recordAlreadyLocked == true || (this.ncRecord.ncStatus != 'SPR' && this.ncRecord.ncStatus != 'WPD' && this.ncRecord.ncStatus != 'NEW') ){
                        this.setScreenViewOnly();
                    } else {
                        this.setIsStatusViewOnly(false);
                    }
                }
                else{
                    this.setScreenViewOnly();
                }
            }
            else if(this.userData.restrictSupplier ){
                if(this.ncRecord && this.ncRecord.ncStatus ){
                    //TODO: Need to add after TUG
                    // if(this.ncRecord.ncStatus == 'WA'){
                    //     this.warningMessage = this.vari[0].NC_AT_WA
                    //     angular.element('#warningMess').modal('show');
                    //     this.setScreenViewOnly();
                    // }
                    // if(!this.userData.menuAccessMap.PStsCreatePreNew349 && this.userData.isWebAdmin != true){
                    //     this.$state.go('error', { data:"User do not have access to the screen: Discrepancy(NEW)" });
                    // }
                    // else if(!this.userData.menuAccessMap.PStsCreatePreSupRvw349 && this.userData.isWebAdmin != true){
                    //     this.$state.go('error', { data: "User do not have access to the screen: Supervisor Review(SPR)" });
                    // }
                    // else if( !this.userData.menuAccessMap.PStsCreatePrePredis349 && this.userData.isWebAdmin != true){
                    //     this.$state.go('error', { data: "User do not have access to the screen: Waiting Predisposition(WPD)" });
                    // }
                    // else if((this.ncRecord.ncStatus != 'SPR' && this.ncRecord.ncStatus != 'WPD' && this.ncRecord.ncStatus != 'NEW') || (this.ncRecord.ncStatus == 'SPR' && this.userData.menuAccessMap.PStsCreatePreSupRvw349.accessType == 'V' && this.userData.isWebAdmin != true) || (this.ncRecord.ncStatus == 'WPD' && this.userData.menuAccessMap.PStsCreatePrePredis349.accessType == 'V' && this.userData.isWebAdmin != true) || (this.ncRecord.ncStatus == 'NEW' && this.userData.menuAccessMap.PStsCreatePreNew349.accessType == 'V' && this.userData.isWebAdmin != true)){
                    //     this.setScreenViewOnly();
                    // }
                    if((this.userData.menuAccessMap.PSfrmNcProcess65 && this.userData.menuAccessMap.PSfrmNcProcess65.accessType == 'V') || this.ncIdentificationData.recordAlreadyLocked == true || (this.ncRecord.ncStatus != 'SPR' && this.ncRecord.ncStatus != 'WPD' && this.ncRecord.ncStatus != 'NEW') || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.ncRecord.ncWhoResp, this.enums.MODULE_NAME.NC)){
                        this.setScreenViewOnly();
                    }

                }
                else{
                    this.setScreenViewOnly();
                }
            }
            this.enableDisableFields();
            // this.updateViews();
            this.drawAsterisks();
        });
    }

    validatePartNum(){
        console.log('ngblur');
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        if(ncType.dispPnValidate == "V"){
            let params ={
                businessUnit: this.userData.businessUnit,
                masterBusinessUnit: this.userData.masterBusinessUnit,
                partNumber: this.ncLineItem.dispPn
            }
            this.ncDiscrepancyService.validatePartNum(params)
                .then(data =>{
                    if(data.message){
                        this.warningMessage = this.vari[0][data.message];
                        this.lookUpUIElementById["dispPn"].drawRedBorder = true;
                        angular.element('#warningMess').modal('show');
                    }
                })
        }

    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let ncType = this.ncType.typeCode;
        let generalView = this.getViewWithoutDataSources(this.generalView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let NCDrawerView = this.getViewWithoutDataSources(this.NCDrawerView);

        let uiLayout = {generalView: generalView, standardView: standardView, NCDrawerView: NCDrawerView};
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
        this.traceGridConfig = this.getTraceGridConfig();
        this.assignGridConfig = this.getAssignGridConfig();
    }

    closeAllocateDeallocate(){
        this.saveData();
    }

    getSerialAssignGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncDiscrepancyService.getSerialAssignGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes(0);
        }
        gridConfig['paging'] = {
            pageSize: 5
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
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
        gridConfig['height'] = 200;
        gridConfig['scrolling'] = {
            mode: 'infinte'
        }
        gridConfig['selection'] = {
            mode: 'multiple'
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClickForTrace', e);
            this.setDataToGlobalVar(e);
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.setDataToGlobalVar(e);
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        }

        gridConfig['showBorders'] = true;

        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncDiscrepancyService.getAssignGridColumns(this.vari[0]);
        gridConfig['height'] = 200;
        gridConfig['scrolling'] = {
            mode: 'infinte'
        }
        gridConfig['selection'] = {
            mode: 'multiple'
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClickForAssign', e);
            this.setDataToGlobalVar(e);
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.setDataToGlobalVar(e);
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        }

        gridConfig['showBorders'] = true;

        return gridConfig;
    }

    setDataToGlobalVar(e){
        this.moveData = e.component.getSelectedRowsData();
        this.eventObjFor = e;
    }

    moveTraceToAssign(){
        this.insertNcSerialCreate(this.moveData)
    }

    moveAssignToTrace(){
        this.deleteNcSerialCreate(this.moveData)
    }

    loadAllocateDeallocateTrace(ncSerialMasterListBasedOnLetterForTrace){
        this.traceGridData = [];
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
        this.assignGridData = [];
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
        if(this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T'){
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
        this.updateViews();
    }

    insertNcSerialCreate(moveData){
        let ncSerailCreateList = [];
        if (moveData) {
            for (var i = 0; i < moveData.length; i++) {
                let element = {
                    ncsn: moveData[i].ncsn,
                    ncLetter: moveData[i].ncLetter,
                    businessUnit: moveData[i].businessUnit,
                    ncTransactSn: moveData[i].ncTransactSn,
                    quantity: moveData[i].quantity,
                }
                ncSerailCreateList.push(element);
            }
        }
        let params ={
            ncSerailCreateList : ncSerailCreateList
        }
        this.ncDiscrepancyService.saveNcSerialCreatePerLetterPerTracebility(params)
            .then(data => {
                if(data.message){

                }else{
                    this.getAllocatedBasedOnLetter(true);
                    this.moveData = [];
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
                    this.moveData = [];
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
            this.ncLineItem.defectQty = quantity;
            this.updateViews();
        }
    }

    showStandardDispo() {
        this.standardDispoGridConfig = this.getStandardDispoGridConfig();
        this.standardDispoGridData = []
        this.standardDispoModalValue = '';
        this.dataService.getStandardDispData(false,'')
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                }else{
                    this.standardDispoGridData = data.data.standardDisp;

                    // this.domain.setCAList(this.caListGridData);
                }
            });
        angular.element('#standardDispoSelect').modal('show');
    }

    getStandardDispoGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncDiscrepancyService.getStandardDispoGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes(0);
        }
        gridConfig['paging'] = {
            pageSize: 3
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
                this.getStandardDispoMemoText(e.selectedRowsData[0]);
            }
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    getStandardDispoMemoText(selectedRowData) {
        $log.info('getStandardTextMemo()', angular.toJson(selectedRowData));
        let standardDispoMemoReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: selectedRowData.standardDispMtsn,
            businessUnit: selectedRowData.businessUnit
        };
        if (standardDispoMemoReqDto.mtsn != null && standardDispoMemoReqDto.mtsn != 0) {
            this.ncDiscrepancyService.getMemoText(standardDispoMemoReqDto)
                .then(data => {
                    this.standardDispoModalValue = data.text;
                });
        } else {
            this.standardDispoModalValue = '';
        }
        this.standardDispoAttachSettings.businessUnit = selectedRowData.businessUnit
        this.standardDispoAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    }

    appendStandardDispo() {
        this.ncLineItem.ncDesc = (this.ncLineItem.ncDesc || '') + '\n' + (this.standardDispoModalValue || '');
        this.updateDiscrepancyText();

        if (this.standardDispoAttachSettings.attachmentGrp != 0) {
            var copyAttachmentsDTO = {
                copyFromAttachmentDTO: {},
                copyToAttachmentDTO: {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardDispoAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardDispoAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardDispoAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.discrepancyAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.discrepancyAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp;

            this.dataService.copyAttachments(copyAttachmentsDTO)
                .then(result => {
                    this.ncLineItem.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp = result.data;
                    this.ncLineItem.isAttachmentRevised = 'T';
                });
        }
    }

    getLoginIdGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncDiscrepancyService.getLoginIdGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.loginIdContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                this.setData(e.component.getSelectedRowsData(0)[0]);
            }
            else{
                this.setData(e.component.getSelectedRowsData(0));
            }
        }
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick getLoginIdGridConfig', e);
            this.setData(e.data)
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    setData(data){
        if(data){
            this.assignToTemp = data.loginid;
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if ( this.ncRecord ) {
            switch(eventType) {
                case "stateChange":
                    super.cleanup();
                    $log.info("goingtostate=", super.getGoingToState());
                    // this.saveData();
                    if ((!super.getGoingToState().includes("app.nonconformance") || super.getGoingToState().includes("app.nonconformance.nclist")) && this.ncRecord && this.ncRecord.ncsn) {
                        super.unlockNc(this.ncRecord.ncsn);
                    } else {
                        this.updateMemosTextForLetter();
                    }
                    doLogout = false;
                    break;
                case "tip:download":
                    if (this.discrepancyAttachSettings.viewingDoc || this.standardDispoAttachSettings.viewingDoc || this.investigationAttachSettings.viewingDoc) {
                        this.discrepancyAttachSettings.viewingDoc = false;
                        this.standardDispoAttachSettings.viewingDoc = false;
                        this.investigationAttachSettings.viewingDoc = false;
                        doLogout = true;
                    }
                    break;
                case "unloadHandler":
                case "tip:logout":
                    super.cleanup();
                    if(this.ncRecord && this.ncRecord.ncsn >0){
                        this.saveData(true);
                        super.unlockNc(this.ncRecord.ncsn);
                    }
                    doLogout = false;
                    break;
            }
        }
        // if (eventType === "stateChange" && this.ncRecord) {
        //     super.cleanup();
        //     $log.info("goingtostate=", super.getGoingToState());
        //     // this.saveData();
        //     if ((!super.getGoingToState().includes("app.nonconformance") || super.getGoingToState().includes("app.nonconformance.nclist")) && this.ncRecord.ncsn) {
        //         super.unlockNc(this.ncRecord.ncsn);
        //     }
        //     doLogout = false;
        // }

        return doLogout;
    }

    // Part Number tab

    insertPartNumber(){
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRow){
        angular.element('#partNumberQuery').modal('hide');
        this.ncLineItem.dispPn = selectedRow[0].partNumber;
    }

    /**Used when WD status is disabled and while processing from WPD to WA */
    createNCApprovalGroup(newWhoResp){
        if(newWhoResp){
            let params = {

                    ncsn: this.ncRecord.ncsn,
                    ncType: this.ncType.typeCode,
                    enableApprovalByLocateCode: this.ncType.enableApprovalRelation == 'T'? true : false,
                    locateCode: this.ncRecord.ncLocation,
                    businessUnit: this.userData.businessUnit,
                    loginId: this.userData.loginId,
                    groupId: newWhoResp,
                    isInternalUser: this.internalUser,
                    isCreateApprovalGroup: true,

            }
            this.createApproval(params).then(data => {
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        angular.element('#findAssigneeModel').modal('hide');
                        this.ncIdentificationData.ncRecord = data.ncRecord;
                        this.ncRecord = data.ncRecord;
                        super.setHeaderInfo(this.ncRecord, this.parentScope);
                        this.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
                    }
            });
        }
    }

    createApproval(params){
        return this.dataService.processToNextNcStatus(params).then(result => result.data);
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show")
        openZoomMemoForm(this);
    }

}

export default ncDiscrepancyController;
