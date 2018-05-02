'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridGetRowIndexByKey} from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class ncDispositionController extends NonconformanceController {
    constructor(ncDispositionService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ncDisposition', dataService, nonconformancedomain,ncDispositionService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.stateName = $state.current.name;
        this.name = 'ncDisposition'
        this.siState =this.domain.getSiStateData();
        this.processClick = false;
        this.ncDispositionService = ncDispositionService;
        this.lookUp = {};
        this.fromState = this.$state.previousState.url;
        if ( this.fromState == "/nclist" ) {
            this.directLoad = true;
            this.loadData(this);
        }
        this.standardDispoGridContainer = 'standardDispoGridContainer'
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.loginIdContainer = 'loginIdContainer';
        this.isCreateApprovalGroup = false;
        this.internalUser = (this.userData.restrictSupplier == null? true:false);
        this.parentScope = $scope.$parent.$parent.vm;
        this.serialAssignGridData = [];
        this.scope = {};
        this.location =  $location;
        this.scope = {};
        this.ncLineItem = {};
        this.scope.currentNumber = 0;
        this.isNcViewOnly = false;
        this.isFirstLoad = false;
        this.isProcessVisible = true;
        this.taskPlanEnable = false;
        this.isFromNcUIConfig = false;
        this.defaultContacts = [];
        this.traceGridData = [];
        this.assignGridData =[];

        // if(this.ncRecord.ncLotControlled == 'T'){
        //     this
        // }
        $scope.$on('tip:logout', (event) => {
            $log.info("ncDisposition tip:logout");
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
            self.activate();
         });
         $scope.$on('NC_RECORD_SAVE', function(event,arg){
            self.saveData();
        });

        if(this.ncRecord && this.ncRecord.ncStatus=='WA'){
            this.warningMessage = this.vari[0].NC_AT_WA
            angular.element('#warningMess').modal('show');
        }
        if ( !this.directLoad ) {
            this.ncData = this.domain.getNcData();
            this.ncRecord = this.ncData.ncRecord;
            if(this.userData.restrictSupplier) {
                this.getDefaultContacts();
            }
            this.ncType = this.ncData.ncTypeObject?this.ncData.ncTypeObject:this.domain.getNcType();
            if((this.ncRecord && this.ncRecord.ncsn) || this.domain.getIsStateFromNcUIConfig() == true){
                this.activate();
            }
        }

        this.ncStdDisElement = {
            "id": "tancstddis",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue": "standardDispoModalValue"
        }
    }

    loadData(self) {
        self.getNc(self.domain.getSelectedListRow()).then(data => {
            $log.info("getNc data: " + data);
            self.domain.setNcData(data.data);
            self.ncData = self.domain.getNcData();
            self.ncRecord = self.ncData.ncRecord;
            if(self.userData.restrictSupplier) {
                self.getDefaultContacts();
            }
            self.ncType = self.ncData.ncTypeObject?self.ncData.ncTypeObject:self.domain.getNcType();
            self.activate();
        });
    }

    activate() {
        super.activate();
        this.generateLetterList();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadNCDispositionData();
        this.addApprovalGrp = false;
    }

     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsNCDrawer = {
            connectWith: '#NCDispositionId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.NCDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsGeneralView = {
            connectWith: '#NCDispositionId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.generalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsStandardView = {
            connectWith: '#NCDispositionId .tipitem',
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
        this.dispositionAttachSettings = {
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
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.setupAttachBars(this.dispositionAttachSettings);
        this.setupAttachBars(this.standardDispoAttachSettings);
    }

    generateLetterList(){
        if(this.domain.getIsStateFromNcUIConfig() == false && this.ncRecord){
            this.letterList = [];
            let i=0;
            let letter;
            if ( this.ncData && this.ncData.nclines && this.ncData.nclines.length > 0 ) {
                let highestLetter = this.ncData.nclines[this.ncData.nclines.length -1].ncLetter
                do{
                    letter = this.getLetterFromNumber(i);
                    this.letterList.push(letter);
                    i++;
                }while(letter != highestLetter)
            }
        }
    }

    makeScreenReadOnly(){
        if(this.domain.getIsStateFromNcUIConfig() == false){
            for(let i=0;i<this.generalView.length;i++){
                this.generalView[i].isReadOnly = true;
            }
            for(let i =0;i<this.NCDrawerView.length;i++){
                this.NCDrawerView[i].isReadOnly = true;
            }
            this.lookUpUIElementById['lineQty'].isReadOnly = true
            this.standardView[0].isReadOnly = true;
            // this.dispositionAttachSettings.isViewOnly = true;
            // this.dispositionAttachSettings.isViewOnly = true;
        }

    }

    makeScreenEditable(){
        if(this.ncRecord.ncLotControlled == 'T' || this.ncRecord.ncSerials == 'T'){
            this.lookUpUIElementById['lineQty'].isReadOnly = true
        }
        else{
            this.lookUpUIElementById['lineQty'].isReadOnly = false
        }
        this.lookUpUIElementById['costOfQuality'].isReadOnly = false;
        this.lookUpUIElementById['disposition'].isReadOnly = false;
        this.lookUpUIElementById['causeCode'].isReadOnly = false;
        this.lookUpUIElementById['dispPn'].isReadOnly = false;
        this.lookUpUIElementById['dispPnSn'].isReadOnly = false;
        this.lookUpUIElementById['referenceDesignator'].isReadOnly = false;
        this.lookUpUIElementById['dispDescription'].isReadOnly = false;
        if(this.ncData.ncPwadminObject.allowEditTaskPlanReq == 'T'){
            this.lookUpUIElementById['detailTaskPlanReq'].isReadOnly = false;
        }else{
            this.lookUpUIElementById['detailTaskPlanReq'].isReadOnly = true;
        }
    }

    assingViewDataSources(generalView, standardView, NCDrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(standardView)
        this.assignUILayoutDataSources(NCDrawerView);
    }

    enableDisableTaskPlanButton(){
        if( this.ncLineItem && this.ncLineItem.detailTaskPlanReq == 'T'){
             this.taskPlanEnable = true;
        }else{
            this.taskPlanEnable = false;
        }
    }

    defaultUiFields() {
        this.NCDrawerView = [

        ];
        this.generalView = [
            {
                id: "letterAndLine",
                elementType: "input",
                displayLabelID: "LETTER",
                isVisible: true,
                isReadOnly: true,
                width:'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "letterAndLine",
            },
            {
                id: "letterHighest",
                elementType: "input",
                displayLabelID: "HIGHEST_LETTER",
                isVisible: true,
                isReadOnly: true,
                width:'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "scope",
                bindValue: "highestLine",
            },
            {
                id: "loginId",
                elementType: "input",
                displayLabelID: "REVISED_BY",
                isVisible: true,
                isReadOnly: true,
                width:'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "loginid",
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
                id: "lineQty",
                elementType: "number",
                displayLabelID: "QUANTITY",
                isVisible: true,
                isReadOnly: true,
                width:'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "lineQty",
                drawRedBorder: false
            },
            {
                id: "costOfQuality",
                elementType: "number",
                displayLabelID: "COST_OF_QUALITY",
                isVisible: true,
                isReadOnly: false,
                width:'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "costOfQuality",
                drawRedBorder: false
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
                dropdownselection: "subtierSupplierList"
            },
            {
                id: "disposition",
                elementType: "dropdownInputCombo",
                displayLabelID: "DISPOSITION_CODE",
                isVisible: true,
                isReadOnly: false,
                width:'col-xs-12 col-sm-6 col-md-6',
                dataSourceName: "ncLineItem",
                dropdownselection: "dispositions",
                bindValue: "disposition",
                inputBindValue: "dispCodeDescription",
                ngChangeEventName: "updateDispCodeDescription",
                drawRedBorder: false
            },
            {
                id: "causeCode",
                elementType: "dropdownInputCombo",
                displayLabelID: "CAUSE_CODE",
                isVisible: true,
                isReadOnly: false,
                width:'col-xs-12 col-sm-6 col-md-6',
                dataSourceName: "ncLineItem",
                dropdownselection: "ncCauseCodes",
                bindValue: "causeCode",
                inputBindValue: "causeCodeDescription",
                ngChangeEventName: "updateCauseCodeDescription",
                drawRedBorder: false
            },
            {
                id: "detailTaskPlanReq",
                elementType: "checkbox",
                displayLabelID: "TASK_PLAN_REQUIRED",
                isVisible: true,
                isReadOnly: false,
                width:'col-xs-12 col-sm-12 col-md-12',
                dataSourceName: "ncLineItem",
                ngChangeEventName: "enableDisableTaskPlanButton",
                bindValue: "detailTaskPlanReq",
            },
            {
                id: "dispPn",
                elementType: "searchableinput",
                displayLabelID: "PART_NUMBER",
                isVisible: true,
                isReadOnly: false,
                width:'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "dispPn",
                ngClickEventName: "insertPartNumber"
            },
            {
                id: "dispPnSn",
                elementType: "input",
                displayLabelID: "SERIAL_NUMBER",
                isVisible: true,
                isReadOnly: false,
                width:'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                bindValue: "dispPnSn",
            },
            {
                id: "referenceDesignator",
                elementType: "input",
                displayLabelID: "REFERENCE_NUMBER",
                isVisible: true,
                isReadOnly: false,
                width:'col-xs-6 col-sm-3 col-md-3',
                dataSourceName: "ncLineItem",
                cssClass: 'uppercase',
                bindValue: "referenceDesignator",
            },
        ];

        this.standardView = [
             {
                id: "dispDescription",
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "INSTRUCTION",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                dataSourceName: "ncLineItem",
                bindValue: "dispDescription",
                attachmentSettingsName: "dispositionAttachSettings",
                attachmentSaveEventName: "saveDispositionAttachments",
                ngChangeEventName: "updateDispoText",
                drawRedBorder: false,
                zoomMemoEventName: "openZoomMemoForm"
            },
        ];
    }

    loadNCDispositionData() {
        this.bindDataToScreen();
        if(this.ncRecord && this.ncRecord.ncsn >0){
            super.lockNc(this.ncRecord.ncsn);
        }
    }

     /** bindDataToScreen binds the Nc Dispsotion information to the UI: Fields, grids and the Nc Dispsotion Objective attachment bar. */
    bindDataToScreen() {
        if(this.domain.getIsStateFromNcUIConfig() == false){
            if(this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T'){
                this.loadSerialAssignGridWithData();
            }
            if(this.ncData.nclinesD && this.ncData.nclinesD.length >0 ){
                this.ncLineItem = this.getNCLine(this.ncData.nclinesD[0].letterAndLine);
                this.scope.currentNumber = 0;
                this.scope.highestLine = this.getHighestLine();
                this.scope.lineNumber = this.getHighestNCLine().lineNumber;
                this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
                this.getAllocatedBasedOnLetter();
                // this.updateViews();
            }
            else{
                this.ncLineItem ={}
            }
        }
        // this.formatDate();
        this.loadUILayout();
    }

    updateDispCodeDescription(){
        if(this.ncData.ncPreDispCodes){
            for(let i=0; i < this.ncData.ncPreDispCodes.length; i++){
                if(this.ncLineItem.disposition == this.ncData.ncPreDispCodes[i].disCode){
                    this.ncLineItem.dispCodeDescription = this.ncData.ncPreDispCodes[i].disLongDesc;
                }
            }
        }
    }

    updateCauseCodeDescription(){
        if(this.ncData.ncCauseCodes){
            for(let i=0; i < this.ncData.ncCauseCodes.length; i++){
                if(this.ncLineItem.causeCode == this.ncData.ncCauseCodes[i].causeCode){
                    this.ncLineItem.causeCodeDescription = this.ncData.ncCauseCodes[i].causeLongDesc;
                }
            }
        }
    }

    populateCodes() {
        this.ncLineItem.ncCauseCodes = [];
        if(this.ncData.ncCauseCodes){
            for(let i=0; i < this.ncData.ncCauseCodes.length; i++){
                this.ncLineItem.ncCauseCodes.push(this.ncData.ncCauseCodes[i].causeCode);
            }
        }

        this.ncLineItem.dispositions = [];
        if(this.ncData.ncPreDispCodes){
            for(let i=0; i < this.ncData.ncPreDispCodes.length; i++){
                this.ncLineItem.dispositions.push(this.ncData.ncPreDispCodes[i].disCode);
            }
        }
    }

    enableDisableFields(){
        this.isNcNonTraceable = false
        this.lookUpUIElementById["lineQty"].isReadOnly = true
        if(this.ncRecord){
            if(this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F' && this.isNcViewOnly == false){
                this.lookUpUIElementById["lineQty"].isReadOnly = false
            }
            if(this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F'){
                this.isNcNonTraceable = true;
            }
        }
        this.isProcessVisible = true;
        if(this.ncData.ncPwadminObject.allowProcDis == 'F' && this.ncRecord.ncStatus == 'WD'){
            this.isProcessVisible = false;
        }
        if(this.ncType.activateDispositionManager == 'T'){
            this.lookUpUIElementById["detailTaskPlanReq"].isVisible = false;
            this.taskPlanHide = true;
        }else{
            this.lookUpUIElementById["detailTaskPlanReq"].detailTaskPlanReq = this.ncType.activateTaskPlanningDis
            if(this.ncData.ncPwadminObject.allowEditTaskPlanReq == 'T' && this.isNcViewOnly == false){
                this.lookUpUIElementById['detailTaskPlanReq'].isReadOnly = false;
            }
            else{
                this.lookUpUIElementById['detailTaskPlanReq'].isReadOnly = true;
            }    
        }
        this.lookUpUIElementById["dispPn"].isVisible = this.ncType.dispPnValidate === 'D'? false : true;
        this.lookUpUIElementById["dispPnSn"].isVisible = this.ncType.dispSnValidate === 'D'? false : true;
        this.lookUpUIElementById["referenceDesignator"].isVisible = this.ncType.dispRefDesigValidate === 'D'? false : true;
        this.lookUpUIElementById["subtierSupplier"].isVisible = this.ncType.subtierSupplierValidate === 'D'? false : true;
    }

    drawAsterisks() {
        // this.lookUpUIElementById["ncDesc"].isRequired = false;
        // if(ncType.mustEnterNonconformDesc == "P"){
        //     this.lookUpUIElementById["ncDesc"].isRequired = true;
        // }
        this.lookUpUIElementById["dispDescription"].isRequired = true
        this.lookUpUIElementById["causeCode"].isRequired = false;
        if(this.ncType.fillCcWd == 'T'){
            this.lookUpUIElementById["causeCode"].isRequired = true;
        }

        this.lookUpUIElementById["disposition"].isRequired = false;
        if(this.ncType.fillDisWd == 'T'){
            this.lookUpUIElementById["disposition"].isRequired = true;
        }
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    openTaskPlanning() {
        $log.info('openTaskPlanning');
        this.saveData().then(data =>{
            let params = {
                currentLetter: this.ncLineItem.ncLetter,
                fromState: this.$state.current.name,
                recordIsViewOnly: this.isNcViewOnly,
                lineNumber: this.ncLineItem.lineNumber
            }
            this.$state.go('app.nonconformance.nctaskplan', params);
        });
    }

    process(){
        this.processClick = true;
        this.saveData().then(data =>{
            // this.loadMemoTextForLetter().then(data =>{
                this.validateNclinesData();
            // })
        });
    }

    validateNclinesData(){
        for(let i =0; i<this.ncData.nclinesD.length;i++){
            if(this.isNullOrEmpty(this.ncData.nclinesD[i].dispMtsn) ){
                this.lookUpUIElementById["dispDescription"].drawRedBorder = true;
                this.warningMessage = this.vari[0].NC_DISP_DESC_REQ + ": "+ this.ncData.nclinesD[i].letterAndLine;
                angular.element('#warningMess').modal('show');
                return false;
            }
            if(this.lookUpUIElementById["causeCode"].isRequired && this.isNullOrEmpty(this.ncData.nclinesD[i].causeCode)){
                this.lookUpUIElementById["causeCode"].drawRedBorder = true;
                this.warningMessage = this.vari[0].CAUSE_CODE_REQUIRED + ": "+ this.ncData.nclinesD[i].letterAndLine;
                angular.element('#warningMess').modal('show');
                return false;
            }
            if(this.lookUpUIElementById["disposition"].isRequired && this.isNullOrEmpty(this.ncData.nclinesD[i].disposition)){
                this.lookUpUIElementById["disposition"].drawRedBorder = true;
                this.warningMessage = this.vari[0].DISPOSITION_REQUIRED + ": "+ this.ncData.nclinesD[i].letterAndLine;
                angular.element('#warningMess').modal('show');
                return false;
            }
            if(this.ncType.allowZeroSplit == 'F' && this.isNullOrEmpty(this.ncData.nclinesD[i].lineQty)){
                this.lookUpUIElementById["lineQty"].drawRedBorder = true;
                this.warningMessage = this.vari[0].LINE_QTY_MUSTBE_GREATER_THAN_ZERO + ": "+ this.ncData.nclinesD[i].letterAndLine;
                angular.element('#warningMess').modal('show');
                return false;
            }
        }

        // if(this.ncRecord.ncLotControlled == 'T' || this.ncRecord.ncSerials != 'T'){
            for(let i =0; i<this.ncData.nclines.length;i++){
                let nclinesDQtyTotal = 0;
                for(let j = 0;j<this.ncData.nclinesD.length;j++){
                    if(this.ncData.nclinesD[j].ncLetter == this.ncData.nclines[i].ncLetter){
                        nclinesDQtyTotal = nclinesDQtyTotal + this.ncData.nclinesD[j].lineQty
                    }
                }
                if(nclinesDQtyTotal != this.ncData.nclines[i].lineQty){
                    this.warningMessage = this.vari[0].QTY_NOT_VALID_FOR_DIS + ' ' +this.ncData.nclines[i].ncLetter
                    angular.element('#warningMess').modal('show');
                    return false;
                }
            }
            this.processToNextNcStatus();
        // }
        // else if(this.ncRecord.ncSerials == 'T'){
        //     $log.info('serial validation');
        //     let params = {
        //         ncsn: this.ncRecord.ncsn,
        //         businessUnit: this.userData.businessUnit
        //     }
        //     this.ncDispositionService.validateSerialAllotment(params)
        //         .then(data =>{
        //             if(data.message){
        //                 this.warningMessage = data.avaliableSerialNums + " " + this.vari[0].UNASSIGNED_SERIAL_NUMS + " " + data.unassignedSerialNums +" " + this.vari[0].NOT_ALLOCATED
        //                 angular.element('#warningMess').modal('show');
        //                 return false;
        //             }
        //             else{
        //                 this.processToNextNcStatus();
        //             }
        //         })
        // }else{
        //     this.processToNextNcStatus();
        // }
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

    reassignNcPrompt(){
        if(!this.isNullOrEmpty(this.ncRecord.ncsn)){
            if ( this.userData.restrictSupplier && this.defaultContacts.length == 0 ) {
                this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
                angular.element('#warningMess').modal('show');
            } else {
                angular.element('#reassignModel').modal('show');
                openReassignModal(this.ncType, this, "NC");
            }
        }
        else{
             this.warningMessage = this.vari[0].SAVE_NC_FIRST
             angular.element('#warningMess').modal('show');
        }
    }

    reassignNc(newWhoResp){
        if(!this.isNullOrEmpty(this.ncRecord.ncsn)){
            let params = {
                businessUnit: this.userData.businessUnit,
                supplierNumber: this.ncRecord.ncSupplier,
                ncsn: this.ncRecord.ncsn,
                reassignComntText: this.reassignComntText? this.reassignComntText : null,
                newNcWhoResp: newWhoResp,
                isSupplier: this.userData.restrictSupplier? true: false
            }
            this.dataService.reassignNc(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                }
                else{
                    this.updateNcRecordFieldAfterReassign(data.data.ncRecord);
                    this.warningMessage = this.vari[0].NC_REASSIGNED_TO + " " + data.data.ncRecord.ncWhoResp;
                    angular.element('#warningMess').modal('show');
                }
            });
        }
        else{
            this.warningMessage = this.vari[0].SAVE_NC_FIRST
            angular.element('#warningMess').modal('show');
        }
    }

    updateNcRecordFieldAfterReassign(ncRecord){
        this.ncRecord.whoModified = ncRecord.whoModified,
        this.ncRecord.dateModified = ncRecord.dataModified,
        this.ncRecord.revision = ncRecord.revision,
        this.ncRecord.nextEscDate = ncRecord.nextEscDate,
        this.ncRecord.lastEscLoginId = ncRecord.lastEscLoginId,
        this.ncRecord.ncWhoResp = ncRecord.ncWhoResp,
        this.ncRecord.nonconformPk = ncRecord.nonconformPk
        super.setHeaderInfo(this.ncRecord, this.parentScope);
    }

    saveDataWhenNavigatingLetter(){
        let ncLineList = angular.copy(this.ncData.nclinesD);
        for(var i=0; i < ncLineList.length; i++){
            ncLineList[i].ndate = this.dateToFrmtDate(ncLineList[i].ndate);
        }
        let params = {
            ncLineDList: ncLineList,
            ncsn:   this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId
        }

        this.domain.clearMemoText();

        return this.ncDispositionService.saveNcDisposition(params)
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
                this.ncData.nclinesD = data.ncLineDList;
                this.ncLineItem = this.getNCLine(this.ncLineItem.letterAndLine);
                this.domain.setNcData(this.ncData);
                // this.updateViews();
            }
        });
    }

    saveData(cleanup) {
        let ncLineList = angular.copy(this.ncData.nclinesD);
        for(var i=0; i < ncLineList.length; i++){
            ncLineList[i].ndate = this.dateToFrmtDate(ncLineList[i].ndate);
        }
        let params = {
            ncLineDList: ncLineList,
            ncsn:   this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId
        }
        if(cleanup){
            super.saveAndCleanup(params, cleanup);
        }
        else{
            return this.ncDispositionService.saveNcDisposition(params)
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
                        this.ncData.nclinesD = data.ncLineDList;
                        this.ncLineItem = this.getNCLine(this.ncLineItem.letterAndLine);
                        this.domain.setNcData(this.ncData);
                        if(!this.processClick){
                            this.checkFromState();
                        }
                        this.updateViews();
                    }
                });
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
            locateCode: this.ncRecord.ncLocation,
            isCreateApprovalGroup: false,
            loginId: this.userData.loginId
        }
        this.ncDispositionService.getNextStatusAssignTo(params).then(data => {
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
                        this.ncDispositionService.getApprovalData(params).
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
                }
                else{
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
        $log.info('processToNextNcStatus');
        let params = {
            ncsn: this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            ncType: this.ncType.typeCode,
            enableApprovalByLocateCode: this.ncType.enableApprovalRelation == 'T'? true : false,
            locateCode: this.ncRecord.ncLocation,
            isCreateApprovalGroup: false,
            isInternalUser: this.internalUser,
            ncWhoResp: this.ncRecord.ncWhoResp
        }
        this.ncDispositionService.processToNextNcStatus(params)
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
                        this.ncDispositionService.getNcRecord(reqParams).
                            then(ncData => {
                                if(ncData.message){

                                }else{
                                    this.domain.setNcData(ncData);
                                    this.ncRecord = ncData.ncRecord;
                                    super.setHeaderInfo(this.ncRecord, this.parentScope);
                                    if(this.userData.restrictSupplier) {
                                        this.getDefaultContacts();
                                    }
                                    // this.eraseRedBorders();
                                    this.changeState();
                                }
                            })
                    }
                }
            });
    }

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
                        this.ncData.ncRecord = data.ncRecord;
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

    changeState(){
        if(this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS'){
            this.$state.go('app.nonconformance.ncclosure');
        }
        else if(this.ncRecord.ncStatus == 'WA'){
            this.$state.go('app.nonconformance.ncapprovals');
        }
        else if(this.ncRecord.ncStatus == 'WCA'){
            this.$state.go('app.nonconformance.nccausecorrectiveaction');
        }
    }

    getLineQtyForInsertingLine(letter){
        let lineQtyTemp = 0
        let nclineQty = 0;
        for(let i = 0; i< this.ncData.nclinesD.length;i++){
            if(this.ncData.nclinesD[i].ncLetter == letter){
                lineQtyTemp = lineQtyTemp + this.ncData.nclinesD[i].lineQty
            }
        }
        for(let i = 0; i<this.ncData.nclines.length;i++){
            if(this.ncData.nclines[i].ncLetter == letter){
                nclineQty = this.ncData.nclines[i].lineQty;
                break;
            }
        }
        let lineQty = nclineQty - lineQtyTemp;
        return lineQty;
    }

    getNcLineForInsertingLine(letter){
        for(let i = 0; i<this.ncData.nclines.length;i++){
            if(this.ncData.nclines[i].ncLetter == letter){
                return this.ncData.nclines[i]
            }
        }
        return {};
    }

    getCauseCodeForInsertingLine(letter){
        let causeCode =null;
        if(this.ncData.nclinesCaCo){
            for(let i = 0; i<this.ncData.nclinesCaCo.length;i++){
                if(this.ncData.nclinesCaCo[i].ncLetter == letter){
                    causeCode = this.ncData.nclinesCaCo[i].caCode
                    break;
                }
            }
        }
        if(causeCode == null && causeCode == ""){
            for(let i = 0; i<this.ncData.nclines.length;i++){
                if(this.ncData.nclines[i].ncLetter == letter){
                    causeCode = this.ncData.nclines[i].causeCode
                    break;
                }
            }
        }

        return causeCode;
    }


    getNextLineNumber(letter){
        if(this.isNullOrEmpty(this.ncData.nclinesD)){
            return 1;
        }else{
            let lineNumber = 0
            for(let i = 0; i< this.ncData.nclinesD.length;i++){
                if(this.ncData.nclinesD[i].ncLetter == letter){
                    if(lineNumber < this.ncData.nclinesD[i].lineNumber){
                        lineNumber =  this.ncData.nclinesD[i].lineNumber
                    }
                }
            }
            return ++lineNumber;
        }
    }

    getInsertIndex(){
        if(this.isNullOrEmpty(this.ncData.nclinesD)){
            return 0;
        }else{
            let index = this.ncData.nclinesD.length-1;
            for(let i = 0; i< this.ncData.nclinesD.length;i++){
                if(this.ncData.nclinesD[i].ncLetter == this.selectedLetter){
                    index = i
                }
            }
            return ++index;
        }
    }

    getCurrentLineIndex(letterAndLine){
        let index = 0;
        for(let i = 0; i< this.ncData.nclinesD.length;i++){
            if(this.ncData.nclinesD[i].letterAndLine == letterAndLine){
                index = i
            }
        }
        return index;
    }

    getHighestLine(){
        if(this.isNullOrEmpty(this.ncData.nclinesD)){
            return 'A1';
        }
        else{
            let highestLine = this.ncData.nclinesD[this.ncData.nclinesD.length -1].letterAndLine
            return highestLine;
        }
    }

    clickPrevious() {
        $log.info('clickPrevious');
        if (this.isNullOrEmpty(this.ncData.nclinesD) || this.ncLineItem.letterAndLine == this.ncData.nclinesD[0].letterAndLine) {
            return;
        }
        this.saveDataWhenNavigatingLetter().then(data => {
            let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
            currentIndex = currentIndex - 1;
            this.ncLineItem = this.getNCLine(this.ncData.nclinesD[currentIndex].letterAndLine);
            this.getAllocatedBasedOnLetter();
            // this.updateViews();
        });
    }

    clickNext() {
        $log.info('clickNext');
        if (this.isNullOrEmpty(this.ncData.nclinesD) || this.ncLineItem.letterAndLine == this.scope.highestLine) {
            return;
        }
        this.saveDataWhenNavigatingLetter().then(data => {
            let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
            currentIndex = currentIndex + 1;
            this.ncLineItem = this.getNCLine(this.ncData.nclinesD[currentIndex].letterAndLine);
            this.getAllocatedBasedOnLetter();
            // this.updateViews();
        });
    }

    clickFirst() {
        $log.info('clickFirst');
        $log.info('clickPrevious');
        if (this.isNullOrEmpty(this.ncData.nclinesD) || this.ncLineItem.letterAndLine == this.ncData.nclinesD[0].letterAndLine) {
            return;
        }
        this.saveDataWhenNavigatingLetter().then(data => {
            this.ncLineItem = this.getNCLine(this.ncData.nclinesD[0].letterAndLine);
            this.getAllocatedBasedOnLetter();
            // this.updateViews();
        });
    }

    clickLast() {
        $log.info('clickLast');
        if (this.isNullOrEmpty(this.ncData.nclinesD) || this.ncLineItem.letterAndLine == this.scope.highestLine) {
            return;
        }
        this.saveDataWhenNavigatingLetter().then(data => {
            this.ncLineItem = this.getNCLine(this.ncData.nclinesD[this.ncData.nclinesD.length - 1].letterAndLine);
            this.getAllocatedBasedOnLetter();
            // this.updateViews();
        });
    }

    clickAdd() {
        $log.info('clickAdd');
        angular.element('#letterSelect').modal('show');
    }

    clickAddLetter(){
        $log.info('clickAddLeter');
        angular.element('#letterSelect').modal('hide');
        if(this.isFirstLoad){
            this.makeScreenEditable();
            this.isFirstLoad = false;
        }
        this.saveDataWhenNavigatingLetter().then(data => {
            // this.scope.currentNumber = this.scope.currentNumber != -1 ? this.getNumberFromLetter(this.scope.letterHighest) + 1 : 0;
            let lineNum = this.getNextLineNumber(this.selectedLetter);
            let lineQty = this.getLineQtyForInsertingLine(this.selectedLetter);
            let causeCode = this.getCauseCodeForInsertingLine(this.selectedLetter);
            this.ncLineItem =
                {
                    "attachmentGrp":0,
                    "attachmentGrpInvestigation":0,
                    "businessUnit":this.userData.businessUnit,
                    "causeCode":causeCode,
                    "childDocNcsn":0,
                    "costOfQuality":0,
                    "detailTaskPlanReq": this.ncType.activateDispositionManager == 'T'? "F" : this.ncType.activateTaskPlanningDis,
                    "disposition":this.getNcLineForInsertingLine(this.selectedLetter).disposition,
                    "dispMtsn":0,
                    "dispPn":this.getNcLineForInsertingLine(this.selectedLetter).dispPn,
                    "dispPnSn":this.getNcLineForInsertingLine(this.selectedLetter).dispPnSn,
                    "dresp":null,
                    "investigationMtsn":0,
                    "isAttachmentRevised":'F',
                    "isInvestAttachmentRevised":'F',
                    "isInvestTextRevised":'F',
                    "isLetterDeleted":'F',
                    "isPopupRevised":'F',
                    "isTextRevised":'F',
                    "lineNumber": lineNum,
                    "lineQty": (this.ncRecord.ncSerials != 'T' && this.ncRecord.ncLotControlled != 'T')? lineQty:0,
                    "loginid":null,
                    "ncsn": this.ncRecord.ncsn,
                    "ncLetter": this.selectedLetter,
                    "ncLetterOrd":0,
                    "ndate":null,
                    "popupComplete":'F',
                    "referenceDesignator":this.getNcLineForInsertingLine(this.selectedLetter).referenceDesignator,
                    "revision":1,
                    "routeCode":null,
                    "splitToNumber":null,
                    "subtierSupplier": this.getNcLineForInsertingLine(this.selectedLetter).subtierSupplier,
                    "letterAndLine":this.selectedLetter+lineNum.toString()
                };
            this.getAllocatedBasedOnLetter();
            this.ncData.nclinesD.splice(this.getInsertIndex(), 0, this.ncLineItem);
            this.sortLines();
            // this.ncData.nclinesD.push(this.ncLineItem);
            this.scope.letterHighest = this.ncLineItem.ncLetter;
            this.scope.highestLine = this.getHighestLine();
            // this.updateViews();
        });
    }

    clickDelete() {
        $log.info('clickDelete');
        if (this.isNullOrEmpty(this.ncData.nclinesD)) {
            //display warning
            return;
        }
        let index = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
        this.ncData.nclinesD.splice(index, 1);
        if(index == 0){
            index = 1
        }
        index = index - 1;
        if(this.ncData.nclinesD[index]){
            this.ncLineItem = this.getNCLine(this.ncData.nclinesD[index].letterAndLine);
            this.scope.highestLine = this.getHighestLine();
        }else{
            this.ncLineItem ={};
            this.scope.highestLine = '';
        }
        this.getAllocatedBasedOnLetter();
        this.updateViews();
        this.saveData();
    }

    clickCancel() {
        $log.info('clickCancel');
        let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
        this.ncLineItem = this.ncData.nclinesD[currentIndex] = jQuery.extend(true, {}, this.ncLineItemOrig);
        this.updateViews();
    }

    sortLines(){
        this.ncData.nclinesD.sort(function(a, b){
            if (a.letterAndLine < b.letterAndLine)
                return -1;
            if (a.letterAndLine > b.letterAndLine)
                return 1;
            return 0;
        });
    }

    getNCLine(letterAndLine) {
        this.resetMemoTextFlags();
        if (letterAndLine != '') {
            if (this.ncData.nclinesD && this.ncData.nclinesD.length > 0) {
                for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                    if (this.ncData.nclinesD[i].letterAndLine === letterAndLine) {
                        return this.ncData.nclinesD[i];
                    }
                }
            }
        }
        return {};
    }

    // getNCLineIndex(currentLetter) {
    //     if (this.ncDiscrepancyData.nclines && this.ncDiscrepancyData.nclines.length > 0) {
    //         for (let i = 0; i < this.ncDiscrepancyData.nclines.length; i++) {
    //             if (this.ncDiscrepancyData.nclines[i].ncLetter === currentLetter) {
    //                 return i;
    //             }
    //         }
    //     }
    //     return -1; //Line doesn't exist
    // }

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

    // getNumberFromLetter(letter) {
    //     if (letter.length > 1) {
    //         return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
    //     } else {
    //         return letter.charCodeAt(0) - 65;
    //     }
    // }

    getHighestNCLine() {
        if (this.ncData.nclinesD && this.ncData.nclinesD.length > 0) {
            return this.ncData.nclinesD[this.ncData.nclinesD.length - 1];
        }
        return {};
    }

    objectIsEmpty(obj) {
        return Object.keys(obj).length <= 0;
    }

    updateViews(){
        $log.info('updateViews');
        this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
        this.enableDisableTaskPlanButton();
        // this.formatDate();
        this.populateCodes();
        this.updateDispCodeDescription();
        this.updateCauseCodeDescription();
        this.dispositionAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrp;
        this.loadMemoTextForLetter();
        this.assingViewDataSources(this.generalView, this.standardView, this.NCDrawerView);

    }

    updateMemosTextForLetter() {
        if (this.ncLineItem.isTextRevised == 'T') {
            this.domain.setMemoText(this.ncLineItem.dispMtsn, this.ncLineItem.dispDescription);
        }
    }

    loadMemoTextForLetter(){
        let descriptionMemoReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: this.ncLineItem.dispMtsn,
            businessUnit: this.userData.businessUnit
        };

        if (descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0) {
            let clMemoText = this.domain.getMemoText(descriptionMemoReqDto.mtsn);

            if (clMemoText != null) {
                this.ncLineItem.dispDescription = clMemoText;
            } else {
                return this.ncDispositionService.getMemoText(descriptionMemoReqDto)
                    .then(data => {
                        this.ncLineItem.dispDescription = data.text;
                        this.domain.setMemoText(descriptionMemoReqDto.mtsn, data.text);
                    });
                }
        } else {
            this.ncLineItem.dispDescription = '';
        }
    }

    saveDispositionAttachments(attachmentGrp) {
        this.ncLineItem.attachmentGrp = attachmentGrp;
        this.ncLineItem.isAttachmentRevised = 'T';
    }

    updateDispoText() {
        console.log("updateDispoText");
        this.ncLineItem.isTextRevised = 'T';
    }

    resetMemoTextFlags() {
        if(this.ncData.nclinesD){
            for (let i = 0; i < this.ncData.nclinesD.length; i++) {
                this.ncData.nclinesD[i].isTextRevised = 'F';
                this.ncData.nclinesD[i].isAttachmentRevised = 'F';
            }
        }
    }

    /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.isNcViewOnly = true;
        this.dispositionAttachSettings.isViewOnly = true;
        this.standardDispoAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [this.generalView, this.standardView, this.NCDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);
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
                this.defaultUiFields();
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if(uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    let combinedArrayOfAllSection = [this.generalView, this.standardView, this.NCDrawerView];
                    let allElementsById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                    if(uiLayoutObj.generalView) {
                        this.generalView = this.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allElementsById);
                    }
                    if(uiLayoutObj.standardView) {
                        this.standardView = this.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allElementsById);
                    }
                    if(uiLayoutObj.NCDrawerView) {
                        this.NCDrawerView = this.mergeUiLayout(uiLayoutObj.NCDrawerView, this.NCDrawerView, allElementsById);
                    }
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
            if(this.isNullOrEmpty(this.ncData.nclinesD)){
                this.makeScreenReadOnly();
                this.isFirstLoad = true;
            }
            super.setHeaderInfo(this.ncRecord, this.parentScope);
            if(this.domain.getIsStateFromNcUIConfig() == true){
                // this.setScreenViewOnly();
                this.isNcViewOnly = true;
                this.isFromNcUIConfig = true;
                this.scope.highestLine = '';
            }
            else if(!this.userData.restrictSupplier ){
                if(this.ncRecord && this.ncRecord.ncStatus){
                    if((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V') || this.ncRecord.ncStatus != 'WD' || this.ncData.recordAlreadyLocked == true  || this.ncType.activateDispositionManager == 'T'){
                        this.setScreenViewOnly();
                    }
                }
                else{
                    this.setScreenViewOnly();
                }
            }
            else if(this.userData.restrictSupplier){
                if(this.ncRecord && this.ncRecord.ncStatus){
                    //TODO: Need to remove after TUG
                    // if(!this.userData.menuAccessMap.PStsDisposition349 && this.userData.isWebAdmin != true){
                    //     this.$state.go('error', { data: "User do not have access to the screen: Disposition (WD)" });
                    // }
                    // else if((this.userData.menuAccessMap.PStsDisposition349.accessType == 'V' && this.userData.isWebAdmin != true) || this.ncRecord.ncStatus != 'WD'){
                    //     this.setScreenViewOnly();
                    // }
                    // else if(this.ncType.activateDispositionManager == 'T'){
                    //     this.warningMessage = this.vari[0].DM_IS_ACTIVE
                    //     angular.element('#warningMess').modal('show');
                    //     this.setScreenViewOnly();
                    // }


                    if((this.userData.menuAccessMap.PSfrmNcProcess65 && this.userData.menuAccessMap.PSfrmNcProcess65.accessType == 'V') || this.ncRecord.ncStatus != 'WD' || this.ncData.recordAlreadyLocked == true || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.ncRecord.ncWhoResp, this.enums.MODULE_NAME.NC) || this.ncType.activateDispositionManager == 'T') {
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

    // validatePartNum(){
    //     console.log('ngblur');
    //     let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
    //     if(ncType.pnValidate == "V"){
    //         let params ={
    //             businessUnit: this.userData.businessUnit,
    //             masterBusinessUnit: this.userData.masterBusinessUnit,
    //             partNumber: this.ncLineItem.dispPn
    //         }
    //         this.ncDiscrepancyService.validatePn(params)
    //             .then(data =>{
    //                 if(data.message){
    //                     this.warningMessage = this.vari[0][message];
    //                     this.lookUpUIElementById["dispPn"].drawRedBorder = true;
    //                     angular.element('#warningMess').modal('show');
    //                 }
    //             })
    //     }

    // }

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
        gridConfig['columns'] = this.ncDispositionService.getSerialAssignGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            e.component.selectRowsByIndexes(0);
        }
        gridConfig['paging'] = {
            pageSize: 10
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
        gridConfig['columns'] = this.ncDispositionService.getTraceGridColumns(this.vari[0]);
        gridConfig['height'] = 200;
        gridConfig['scrolling'] = {
            mode: 'infinte'
        }
        gridConfig['selection'] = {
            mode: 'multiple'
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClickForTrace', e);
            this.setDataToGlobalVar(e)
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.setDataToGlobalVar(e)
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncDispositionService.getAssignGridColumns(this.vari[0]);
        gridConfig['height'] = 200;
        gridConfig['scrolling'] = {
            mode: 'infinte'
        }
        gridConfig['selection'] = {
            mode: 'multiple'
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClickForAssign', e);
            this.setDataToGlobalVar(e)
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.setDataToGlobalVar(e)
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        }
        gridConfig['export'] = {
            enabled: false
        }
        return gridConfig;
    }

    setDataToGlobalVar(e){
        this.moveData = e.component.getSelectedRowsData()
        this.eventObjFor = e
    }

    moveTraceToAssign(){
        this.insertNcSerialDisp(this.moveData)
    }

    moveAssignToTrace(){
        this.deleteNcSerialDisp(this.moveData)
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
                ncLetter: this.ncLineItem.ncLetter,
                lineNumber: this.ncLineItem.lineNumber
            }
            this.ncDispositionService.getAllocatedBasedOnLetter(params)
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
        else{
            this.updateViews();
        }

    }

    insertNcSerialDisp(moveData){
        let ncSerailDispList = [];
        for(var i =0;i<moveData.length ; i++){
            let element ={
                ncsn:moveData[i].ncsn,
                ncLetter: moveData[i].ncLetter,
                businessUnit: moveData[i].businessUnit,
                ncTransactSn: moveData[i].ncTransactSn,
                quantity: moveData[i].quantity,
                lineNumber: this.ncLineItem.lineNumber
            }
            ncSerailDispList.push(element);
        }
        let params ={
            ncSerialDispList : ncSerailDispList
        }
        this.ncDispositionService.saveNcSerialDispPerLetterPerTracebility(params)
            .then(data => {
                if(data.message){

                }else{
                    this.getAllocatedBasedOnLetter(true);
                    this.moveData = [];
                }
            });

    }

    deleteNcSerialDisp(moveData){
        let ncSerailDispList = [];
        for(var i =0;i<moveData.length ; i++){
            let element ={
                ncsn:moveData[i].ncsn,
                ncLetter: moveData[i].ncLetter,
                businessUnit: moveData[i].businessUnit,
                ncTransactSn: moveData[i].ncTransactSn,
                quantity: moveData[i].quantity,
            }
            ncSerailDispList.push(element);
        }
        let params ={
            ncSerialDispList : ncSerailDispList
        }
        this.ncDispositionService.deleteNcSerialDisp(params)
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
            this.updateViews();
        }
    }

    showStandardDispo() {
        this.standardDispoGridConfig = this.getStandardDispoGridConfig();
        this.dataService.getStandardDispData(false,'')
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                }else{
                    this.standardDispoGridData = data.data.standardDisp;
                }
            });
        angular.element('#standardDispoSelect').modal('show');
    }

    getStandardDispoGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncDispositionService.getStandardDispoGridColumns(this.vari[0]);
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
        $log.info('getStandardDispoMemo()', angular.toJson(selectedRowData));
        let standardDispoMemoReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: selectedRowData.standardDispMtsn,
            businessUnit: selectedRowData.businessUnit
        };
        if (standardDispoMemoReqDto.mtsn != null && standardDispoMemoReqDto.mtsn != 0) {
            this.ncDispositionService.getMemoText(standardDispoMemoReqDto)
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
        this.ncLineItem.dispDescription = (this.ncLineItem.dispDescription || '') + '\n' + (this.standardDispoModalValue || '');
        this.updateDispoText();

        if (this.standardDispoAttachSettings.attachmentGrp != 0) {
            var copyAttachmentsDTO = {
                copyFromAttachmentDTO: {},
                copyToAttachmentDTO: {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardDispoAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardDispoAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardDispoAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.dispositionAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.dispositionAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.dispositionAttachSettings.attachmentGrp;

            this.dataService.copyAttachments(copyAttachmentsDTO)
                .then(result => {
                    this.ncLineItem.attachmentGrp = this.dispositionAttachSettings.attachmentGrp = result.data;
                    this.ncLineItem.isAttachmentRevised = 'T';

                });
        }
    }

    getLoginIdGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncDispositionService.getLoginIdGridColumns(this.vari[0]);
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
        if (this.ncRecord) {
            switch(eventType) {
                case "stateChange":
                    super.cleanup();
                    $log.info("goingtostate=", super.getGoingToState());
                    // this.saveData();
                    if ((!super.getGoingToState().includes("app.nonconformance") || super.getGoingToState().includes("app.nonconformance.nclist")) && this.ncRecord &&  this.ncRecord.ncsn) {
                        super.unlockNc(this.ncRecord.ncsn);
                    } else {
                        this.updateMemosTextForLetter();
                    }
                    doLogout = false;
                    break;
                case "tip:download":
                    if (this.dispositionAttachSettings.viewingDoc || this.standardDispoAttachSettings.viewingDoc) {
                        this.causeAttachSettings.viewingDoc = false;
                        this.standardDispoAttachSettings.viewingDoc = false;
                        doLogout = false;
                    }
                    break;
                case "unloadHandler":
                case "tip:logout":
                    super.cleanup();
                    if(this.ncRecord && this.ncRecord.ncsn>0){
                        this.saveData(true);
                        super.unlockNc(this.ncRecord.ncsn);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    insertPartNumber(){
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRow){
        angular.element('#partNumberQuery').modal('hide');
        this.ncLineItem.dispPn = selectedRow[0].partNumber;
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show")
        openZoomMemoForm(this);
    }

}

export default ncDispositionController;
