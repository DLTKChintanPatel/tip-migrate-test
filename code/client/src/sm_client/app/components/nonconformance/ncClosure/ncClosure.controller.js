'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridGetRowIndexByKey} from '../../grid/grid.controller';

class ncClosureController extends NonconformanceController {
    constructor(ncClosureService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location) {
        super('ncDisposition', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $location);
        
        this.ncClosureService = ncClosureService;
        this.lookUp = {};
        this.domain = nonconformancedomain;
        this.ncData = this.domain.getNcData();
        this.ncRecord = this.ncData.ncRecord;
        this.ncType = this.ncData.ncTypeObject;
        this.userData = this.dataService.getUser().getUserData();
        this.standardDispoGridContainer = 'standardDispoGridContainer'
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.serialAssignGridData = [];
        this.scope = {};
        this.location =  $location;
        this.scope = {};
        this.ncLineItem = {};
        this.scope.currentNumber = 0;
        this.isNcViewOnly = false; 
        this.isFirstLoad = false;
        // if(this.ncRecord.ncLotControlled == 'T'){
        //     this
        // }
        
        this.activate();
    }
    
    activate() {
        super.activate();
        // this.generateLetterList();
        // this.initAttachmentBars();
        // this.initUISortingOptions();
        // this.loadNCDispositionData();
    }

     /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    // initUISortingOptions() {
    //     this.sortableOptionsNCDrawer = {
    //         connectWith: '#NCDispositionId .tipitem',
    //         'ui-floating': true,
    //         stop: (e, ui) => {
    //             var logEntry = this.NCDrawerView.map(function (i) {
    //                 return i.id;
    //             }).join(', ');
    //         }
    //     }
    //     this.sortableOptionsGeneralView = {
    //         connectWith: '#NCDispositionId .tipitem',
    //         'ui-floating': true,
    //         stop: (e, ui) => {
    //             var logEntry = this.generalView.map(function (i) {
    //                 return i.id;
    //             }).join(', ');
    //         }
    //     }
    //      this.sortableOptionsStandardView = {
    //         connectWith: '#NCDispositionId .tipitem',
    //         'ui-floating': true,
    //         stop: (e, ui) => {
    //             var logEntry = this.responseActionView.map(function (i) {
    //                 return i.id;
    //             }).join(', ');
    //         }
    //     }

    //     this.sortableOptionsStandardView = {
    //         disabled : true
    //     }
    // }

    // initAttachmentBars() {
    //     this.dispositionAttachSettings = {
    //         isViewOnly: false,
    //         moduleType: "NC",
    //         canInsertAttachment: true,
    //         maxAttachmentSize: 0,
    //         allowProprietary: false,
    //         canShowProprietary: false,
    //         businessUnit: "",
    //         attachmentGrp: 0,
    //         viewingDoc: false
    //     };

    //     this.standardDispoAttachSettings = {
    //         isViewOnly: false,
    //         moduleType: "NC",
    //         canInsertAttachment: false,
    //         maxAttachmentSize: 0,
    //         allowProprietary: false,
    //         canShowProprietary: false,
    //         businessUnit: "",
    //         attachmentGrp: 0,
    //         viewingDoc: false
    //     };
    //     this.setupAttachBars(this.dispositionAttachSettings);
    //     this.setupAttachBars(this.standardDispoAttachSettings);
    // }

    // generateLetterList(){
    //     this.letterList = [];
    //     let i=0;
    //     let letter;
    //     let highestLetter = this.ncData.nclines[this.ncData.nclines.length -1].ncLetter
    //     do{
    //         letter = this.getLetterFromNumber(i);
    //         this.letterList.push(letter);
    //         i++;
    //     }while(letter != highestLetter)
    // }

    // makeScreenReadOnly(){
    //     for(let i=0;i<this.generalView.length;i++){
    //         this.generalView[i].isReadOnly = true;
    //     }
    //     for(let i =0;i<this.NCDrawerView.length;i++){
    //         this.NCDrawerView[i].isReadOnly = true;
    //     }
    //     this.standardView[0].isReadOnly = true;
    //     // this.dispositionAttachSettings.isViewOnly = true;
    //     // this.dispositionAttachSettings.isViewOnly = true;
    // }

    // makeScreenEditable(){
    //     if(this.ncRecord.ncLotControlled == 'T' || this.ncRecord.ncSerials == 'T'){
    //         this.lookUpUIElementById['lineQty'].isReadOnly = true
    //     }
    //     else{
    //         this.lookUpUIElementById['lineQty'].isReadOnly = true
    //     }
    //     this.lookUpUIElementById['costOfQuality'].isReadOnly = false; 
    //     this.lookUpUIElementById['disposition'].isReadOnly = false;
    //     this.lookUpUIElementById['causeCode'].isReadOnly = false;
    //     this.lookUpUIElementById['dispPn'].isReadOnly = false;
    //     this.lookUpUIElementById['dispPnSn'].isReadOnly = false;
    //     this.lookUpUIElementById['referenceDesignator'].isReadOnly = false;
    //     this.lookUpUIElementById['dispDescription'].isReadOnly = false;
    // }

    // assingViewDataSources(generalView, standardView, NCDrawerView) {
    //     this.assignUILayoutDataSources(generalView);
    //     this.assignUILayoutDataSources(standardView)
    //     this.assignUILayoutDataSources(NCDrawerView);
    // }

    // defaultUiFields() {
    //     this.NCDrawerView = [

    //     ];
    //     this.generalView = [  
    //         {
    //             id: "letterAndLine",
    //             elementType: "input",
    //             displayLabelID: "LETTER",
    //             isVisible: true,
    //             isReadOnly: true,
    //             width:'col-xs-6 col-sm-3 col-md-3',
    //             dataSourceName: "ncLineItem",
    //             bindValue: "letterAndLine",
    //         },
    //         {
    //             id: "letterHighest",
    //             elementType: "input",
    //             displayLabelID: "HIGHEST_LETTER",
    //             isVisible: true,
    //             isReadOnly: true,
    //             width:'col-xs-6 col-sm-3 col-md-3',
    //             dataSourceName: "scope",
    //             bindValue: "highestLine",
    //         },
    //         {
    //             id: "loginId",
    //             elementType: "input",
    //             displayLabelID: "REVISED_BY",
    //             isVisible: true,
    //             isReadOnly: true,
    //             width:'col-xs-6 col-sm-3 col-md-3',
    //             dataSourceName: "ncLineItem",
    //             bindValue: "loginid",
    //         },
    //         {
    //             id: "ndate",
    //             elementType: "input",
    //             displayLabelID: "DATE_REVISED",
    //             isVisible: true,
    //             isReadOnly: true,
    //             width:'col-xs-6 col-sm-3 col-md-3',
    //             dataSourceName: "ncLineItem",
    //             bindValue: "ndate",
    //         },
    //         {
    //             id: "lineQty",
    //             elementType: "number",
    //             displayLabelID: "QUANTITY",
    //             isVisible: true,
    //             isReadOnly: false,
    //             width:'col-xs-6 col-sm-3 col-md-3',
    //             dataSourceName: "ncLineItem",
    //             bindValue: "lineQty",
    //             drawRedBorder: false
    //         },
    //         {
    //             id: "costOfQuality",
    //             elementType: "number",
    //             displayLabelID: "QUANTITY",
    //             isVisible: true,
    //             isReadOnly: false,
    //             width:'col-xs-6 col-sm-3 col-md-3',
    //             dataSourceName: "ncLineItem",
    //             bindValue: "costOfQuality",
    //             drawRedBorder: false
    //         },
    //         {
    //             id: "disposition",
    //             elementType: "dropdownInputCombo",
    //             displayLabelID: "PREDISPOSITION",
    //             isVisible: true,
    //             isReadOnly: false,
    //             width:'col-xs-6 col-sm-3 col-md-3',
    //             dataSourceName: "ncLineItem",
    //             dropdownselection: "dispositions",
    //             bindValue: "disposition",
    //             inputBindValue: "preDispCodeDescription",
    //             // ngChangeEventName: "updatePreDispCodeDescription",
    //             drawRedBorder: false
    //         },  
    //         {
    //             id: "causeCode",
    //             elementType: "dropdownInputCombo",
    //             displayLabelID: "CAUSE_CODE",
    //             isVisible: true,
    //             isReadOnly: false,
    //             width:'col-xs-6 col-sm-3 col-md-3',
    //             dataSourceName: "ncLineItem",
    //             dropdownselection: "ncCauseCodes",
    //             bindValue: "causeCode",
    //             inputBindValue: "causeCodeDescription",
    //             // ngChangeEventName: "updateCauseCodeDescription",
    //             drawRedBorder: false
    //         },
    //         {
    //             id: "dispPn",
    //             elementType: "input",
    //             displayLabelID: "PART_NUMBER",
    //             isVisible: true,
    //             isReadOnly: false,
    //             width:'col-xs-6 col-sm-3 col-md-3',
    //             dataSourceName: "ncLineItem",
    //             bindValue: "dispPn",
    //         },
    //         {
    //             id: "dispPnSn",
    //             elementType: "input",
    //             displayLabelID: "SERIAL_NUMBER",
    //             isVisible: true,
    //             isReadOnly: false,
    //             width:'col-xs-6 col-sm-3 col-md-3',
    //             dataSourceName: "ncLineItem",
    //             bindValue: "dispPnSn",
    //         },
    //         {
    //             id: "referenceDesignator",
    //             elementType: "input",
    //             displayLabelID: "REFERENCE_NUMBER",
    //             isVisible: true,
    //             isReadOnly: false,
    //             width:'col-xs-6 col-sm-3 col-md-3',
    //             dataSourceName: "ncLineItem",
    //             bindValue: "referenceDesignator",
    //         },    
    //         {
    //             id: "subtierSupplier",
    //             elementType: "dropdown",
    //             displayLabelID: "SUBTIER_SUPPLIER",
    //             isVisible: true,
    //             isReadOnly: false,
    //             dataSourceName: "ncLineItem",
    //             bindValue: "subtierSupplier",
    //             width:'col-xs-6 col-sm-3 col-md-3',
    //             dropdownselection: "subtierSupplierList"
    //         },
    //         {
    //             id: "detailTaskPlanReq",
    //             elementType: "checkbox",
    //             displayLabelID: "TASK_PLAN_REQUIRED",
    //             isVisible: true,
    //             isReadOnly: false,
    //             dataSourceName: "ncLineItem",
    //             bindValue: "detailTaskPlanReq",
    //         },    
    //     ];

    //     this.standardView = [            
    //          {
    //             id: "dispDescription",
    //             elementType: "attachmentbarWithTextarea",
    //             displayLabelID: "NC_DESC",
    //             isVisible: true,
    //             isReadOnly: false,
    //             isRequired: false,
    //             dataSourceName: "ncLineItem",
    //             bindValue: "dispDescription",
    //             attachmentSettingsName: "dispositionAttachSettings",
    //             attachmentSaveEventName: "saveDiscrepancyAttachments",
    //             ngChangeEventName: "updateDiscrepancyText", 
    //             drawRedBorder: false
    //         },
    //     ];
    // }

    // loadNCDispositionData() {   
    //     this.bindDataToScreen();        
    // }

    //  /** bindDataToScreen binds the Nc Dispsotion information to the UI: Fields, grids and the Nc Dispsotion Objective attachment bar. */
    // bindDataToScreen() {
    //     this.ncDiscrepancyData = this.domain.getNcData();
    //     if(this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T'){
    //         // this.loadSerialAssignGridWithData();
    //     }
    //     if(this.ncData.nclinesD && this.ncData.nclinesD.length >0 ){
    //         this.ncLineItem = this.getNCLine(this.ncData.nclinesD[0].letterAndLine);
    //         this.scope.currentNumber = 0;
    //         this.scope.highestLine = this.getHighestLine();
    //         this.scope.lineNumber = this.getHighestNCLine().lineNumber;
    //         this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
    //         this.updateViews();
    //     }
    //     else{
    //         this.ncLineItem ={}
    //     }
    //     // this.formatDate();
    //     this.loadUILayout();
    // }

    // // // /**This function will update the properties in UI layout based on setup*/
    // // // showHideFieldsBasedOnCaType(){
    // // //     let caType = this.caIdentificationData.caTypes;
    // // //     if(caType.typeStyle === 'T'){
    // // //         this.lookUpUIElementById["d2ProblemDefined"].isVisible = true;
    // // //     }else{
    // // //         this.lookUpUIElementById["d2ProblemDefined"].isVisible = false;
    // // //     }
    // // //     this.lookUpUIElementById["dateContainmentDue"].isReadOnly = true;
    // // //     caType.typeStyle === 'T'? this.lookUpUIElementById["descriptionText"].displayLabelID = "D2_DISCREPANCY_DESCRIPTION" : this.lookUpUIElementById["descriptionText"].displayLabelID = "DISCREPANCY_DESCRIPTION";
    // // // }

    // populateCodes() {
    //     this.ncLineItem.ncCauseCodes = [];
    //     if(this.ncData.ncCauseCodes){
    //         for(var i=0; i < this.ncData.ncCauseCodes.length; i++){
    //             this.ncLineItem.ncCauseCodes.push(this.ncData.ncCauseCodes[i].causeCode);
    //         }
    //     }

    //     this.ncLineItem.dispositions = [];
    //     if(this.ncData.ncPreDispCodes){
    //         for(var i=0; i < this.ncData.ncPreDispCodes.length; i++){
    //             this.ncLineItem.dispositions.push(this.ncData.ncPreDispCodes[i].disCode);
    //         }
    //     }
    // }

    // // updateDefectCodeList(){
    // //     if(this.ncDiscrepancyData.ncDefectCodes){
    // //         for(var i=0; i < this.ncDiscrepancyData.ncDefectCodes.length; i++){
    // //             this.ncLineItem.ncDefectCodes.push(this.ncDiscrepancyData.ncDefectCodes[i].defectCode);
    // //         }
    // //     }
    // // }

    // // enableDisableFields(){
    // //     let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
    // //     let ncPwdAdmin = this.ncIdentificationData.ncPwadminObject
    // //     if(ncType){
    // //         if(ncType.processValidate == 'D'){
    // //             this.lookUpUIElementById["processCode"].isVisible = false;
    // //         }
    // //         if(ncType.defLocValidate == 'D'){
    // //             this.lookUpUIElementById["defectLocation"].isVisible = false;
    // //         }
    // //         if(ncType.activateDis == 'T'){
    // //             this.lookUpUIElementById["detailTaskPlanReq"].isVisible = false;
    // //         }
    // //         else{
    // //             this.lookUpUIElementById["detailTaskPlanReq"].detailTaskPlanReq = ncType.activateTaskPlanningDis
    // //             if(ncPwdAdmin.allowEditTaskPlanReq == 'F'){
    // //                 this.lookUpUIElementById["detailTaskPlanReq"].isReadOnly = true
    // //             }
    // //         }
    // //     }
    // //     this.isNcNonTraceable = false
    // //     if(this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F'){
    // //         this.lookUpUIElementById["lineQty"].isReadOnly = false
    // //         this.isNcNonTraceable = true;
    // //     }
    // //     this.isProcessVisible = true;
    // //     if(ncPwdAdmin.allowProcPre == 'F' && this.ncRecord.ncStatus == 'WPD'){
    // //         this.isProcessVisible = false;
    // //     }
    // // }

    // drawAsterisks() {
    //     // this.lookUpUIElementById["ncDesc"].isRequired = false;
    //     // if(ncType.mustEnterNonconformDesc == "P"){
    //     //     this.lookUpUIElementById["ncDesc"].isRequired = true;
    //     // }
        
    //     this.lookUpUIElementById["causeCode"].isRequired = false;
    //     if(ncType.fillCcWd == 'T'){
    //         this.lookUpUIElementById["causeCode"].isRequired = true;
    //     }

    //     this.lookUpUIElementById["disposition"].isRequired = false;
    //     if(ncType.fillDisWd == 'T'){
    //         this.lookUpUIElementById["disposition"].isRequired = true;
    //     }
    // }

    // isNullOrEmpty(field){
    //     if(field == '' || field == null || field == 0){
    //         return true
    //     }
    //     return false
    // }

    // process(){
    //     this.saveData().then(data =>{
    //         // this.loadMemoTextForLetter().then(data =>{
    //             this.validateNclinesData();
    //         // })
    //     });
    // }

    // // loadNcDescInRequestObj(){
    // //      for(let i=0; i<=this.scope.letterHighest;i++){
            
    // //      }
    // // }

    // validateNclinesData(){
    //     for(let i =0; i<this.ncDiscrepancyData.nclines.length;i++){
    //         // if(this.lookUpUIElementById["ncDesc"].isRequired && this.isNullOrEmpty(this.ncDiscrepancyData.nclines[i].nclineMtsn) ){
    //         //     this.lookUpUIElementById["ncDesc"].drawRedBorder = true;
    //         //     this.warningMessage = this.vari[0].NC_DESC_REQUIRED + ": "+ this.ncDiscrepancyData.nclines[i].ncLetter;
    //         //     angular.element('#warningMess').modal('show');
    //         //     return false;
    //         // }
    //         if(this.lookUpUIElementById["causeCode"].isRequired && this.isNullOrEmpty(this.ncDiscrepancyData.nclinesD[i].causeCode)){
    //             this.lookUpUIElementById["causeCode"].drawRedBorder = true;
    //             this.warningMessage = this.vari[0].CAUSE_CODE_REQUIRED + ": "+ this.ncDiscrepancyData.nclinesD[i].letterAndLine;
    //             angular.element('#warningMess').modal('show');
    //             return false;
    //         }
    //         if(this.lookUpUIElementById["disposition"].isRequired && this.isNullOrEmpty(this.ncDiscrepancyData.nclinesD[i].disposition)){
    //             this.lookUpUIElementById["disposition"].drawRedBorder = true;
    //             this.warningMessage = this.vari[0].DISPOSITION_REQUIRED + ": "+ this.ncDiscrepancyData.nclinesD[i].letterAndLine;
    //             angular.element('#warningMess').modal('show');
    //             return false;
    //         }          
    //     }
        
    //     if(this.ncRecord.ncLotControlled == 'T' || this.ncRecord.ncSerials != 'T'){
    //         for(let i =0; i<this.ncData.nclines.length;i++){
    //             let nclinesDQtyTotal = 0;
    //             for(let j = 0;j<this.ncData.nclinesD.length;i++){
    //                 if(this.ncData.nclinesD[j].ncLetter == this.ncData.nclines[i].ncLetter){
    //                     nclinesDQtyTotal = nclinesDQtyTotal + this.ncyData.nclinesD[j].lineQty
    //                 }
    //             }
    //             if(nclinesDQtyTotal != this.ncData.nclines[i].lineQty){
    //                 this.warningMessage = this.vari[0].QTY_DO_NOT_MATCH
    //                 angular.element('#warningMess').modal('show');
    //                 return false;
    //             }
    //         }
    //         this.processToNextNcStatus();
    //     }
    //     else if(this.ncRecord.ncSerials == 'T'){
    //         // let params = {
    //         //     ncsn: this.ncRecord.ncsn,
    //         //     businessUnit: this.userData.businessUnit
    //         // }
    //         // this.ncDispositionService.validateSerialAllotment(params)
    //         //     .then(data =>{
    //         //         if(data.message){
    //         //             this.warningMessage = data.avaliableSerialNums + " " + this.vari[0].UNASSIGNED_SERIAL_NUMS + " " + data.unassignedSerialNums +" " + this.vari[0].NOT_ALLOCATED
    //         //             angular.element('#warningMess').modal('show');
    //         //             return false;
    //         //         }
    //         //         else{
    //         //             this.processToNextNcStatus();
    //         //         }
    //         //     })
    //     }else{
    //         this.processToNextNcStatus();
    //     }
    // }

    // saveData() {
    //     let ncLineList = angular.copy(this.ncData.nclinesD);
    //     for(var i=0; i < ncLineList.length; i++){
    //         ncLineList[i].ndate = this.dateToFrmtDate(ncLineList[i].ndate);
    //     }
    //     let params = {
    //         ncLineDList: ncLineList,
    //         ncsn:   this.ncRecord.ncsn,
    //         businessUnit: this.userData.businessUnit,
    //         loginId: this.userData.loginId
    //     }
    //     return this.ncDispositionService.saveNcDisposition(params)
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
    //                 this.ncData.nclinesD = data.ncLineDList;
    //                 this.ncLineItem = this.getNCLine(this.ncLineItem.letterAndLine);
    //                 this.updateViews();
    //             }
    //         });
    // }

    // processToNextNcStatus(){
    //     $log.info('processToNextNcStatus');
    //     // let params = {
    //     //     ncsn: this.ncRecord.ncsn,
    //     //     businessUnit: this.userData.businessUnit,
    //     //     loginId: this.userData.loginId
    //     // }
    //     // this.ncDispositionService.processToNextNcStatus(params)
    //     //     .then(data =>{
    //     //         if(data.message){
    //     //             this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
    //     //             angular.element('#warningMess').modal('show');
    //     //         }
    //     //         else{
    //     //             let reqParams = {
    //     //                     ncnumber:data.ncRecord.ncnumber,
    //     //                     loginId:this.userData.loginId,
    //     //                     businessUnit:this.userData.businessUnit,
    //     //                     ncsn: data.ncRecord.ncsn,
    //     //                     siteCode: this.userData.restrictSupplierSite,
    //     //                     supplierNumber: this.userData.restrictSupplier,
    //     //                     securityGroups: this.userData.securityGroups
    //     //                 }
    //     //                 this.ncDiscrepancyService.getNcRecord(reqParams).
    //     //                     then(ncData => {
    //     //                         if(ncData.message){

    //     //                         }else{
    //     //                             this.domain.setNcData(ncData);
    //     //                             this.ncRecord = ncData.ncRecord;
    //     //                             super.setHeaderInfo(this.ncRecord);
    //     //                             // this.eraseRedBorders();
    //     //                             if(this.ncRecord.ncStatus == 'SPR' || this.ncRecord.ncStatus == 'WPD'){
    //     //                                 this.updateViews();
    //     //                             }
    //     //                             else{
    //     //                                 this.changeState();
    //     //                             }
    //     //                         }
    //     //                     })
    //     //         }
    //     //     });
    // }
    
    // // changeState(){
    // //     if(this.ncRecord.ncStatus == 'WCA'){
    // //         this.$state.go('app.nonconformance.nccausecorrectiveaction');
    // //     }
    // //     else if(this.ncRecord.ncStatus == 'WD'){
    // //         this.$state.go('app.nonconformance.nccausecorrectiveaction');
    // //     }
    // //     else if(this.ncRecord.ncStatus == 'WA'){
    // //         this.$state.go('app.nonconformance.nccausecorrectiveaction');
    // //     }
    // //     else if(this.ncRecord.ncStatus == 'WCL'){
    // //         this.$state.go('app.nonconformance.nccausecorrectiveaction');
    // //     }
    // // }

    // getLineQtyForInsertingLine(letter){
    //     let lineQtyTemp = 0
    //     let nclineQty = 0;
    //     for(let i = 0; i< this.ncData.nclinesD.length;i++){
    //         if(this.ncData.nclinesD[i].ncLetter == letter){
    //             lineQtyTemp = lineQtyTemp + this.ncData.nclinesD[i].lineQty
    //         }
    //     }
    //     for(let i = 0; i<this.ncData.nclines.length;i++){
    //         if(this.ncData.nclines[i].ncLetter == letter){
    //             nclineQty = this.ncData.nclines[i].lineQty;
    //             break
    //         }
    //     }
    //     let lineQty = nclineQty - lineQtyTemp;
    //     return lineQty;
    // }

    // getNextLineNumber(letter){
    //     if(this.isNullOrEmpty(this.ncData.nclinesD)){
    //         return 1;
    //     }else{
    //         let lineNumber = 0
    //         for(let i = 0; i< this.ncData.nclinesD.length;i++){
    //             if(this.ncData.nclinesD[i].ncLetter == letter){
    //                 if(lineNumber < this.ncData.nclinesD[i].lineNumber){
    //                     lineNumber =  this.ncData.nclinesD[i].lineNumber
    //                 }
    //             }
    //         }
    //         return ++lineNumber;
    //     }
    // }

    // getInsertIndex(){
    //     if(this.isNullOrEmpty(this.ncData.nclinesD)){
    //         return 0;
    //     }else{
    //         let index = this.ncData.nclinesD.length-1;
    //         for(let i = 0; i< this.ncData.nclinesD.length;i++){
    //             if(this.ncData.nclinesD[i].ncLetter == this.selectedLetter){
    //                 index = i
    //             }
    //         }
    //         return ++index;
    //     }
    // }

    // getCurrentLineIndex(letterAndLine){
    //     let index = 0;
    //     for(let i = 0; i< this.ncData.nclinesD.length;i++){
    //         if(this.ncData.nclinesD[i].letterAndLine == letterAndLine){
    //             index = i
    //         }
    //     }
    //     return index;
    // }

    // getHighestLine(){
    //     if(this.isNullOrEmpty(this.ncData.nclinesD)){
    //         return 'A1';
    //     }
    //     else{
    //         let highestLine = this.ncData.nclinesD[this.ncData.nclinesD.length -1].letterAndLine
    //         return highestLine;
    //     }
    // }
    
    // clickPrevious() {
    //     $log.info('clickPrevious');
    //     if (this.isNullOrEmpty(this.ncData.nclinesD) || this.ncLineItem.letterAndLine == this.ncData.nclinesD[0].letterAndLine) {
    //         return;
    //     }
    //     this.saveData().then(data => {
    //         let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
    //         currentIndex = currentIndex - 1;
    //         this.ncLineItem = this.getNCLine(this.ncData.nclinesD[currentIndex].letterAndLine);
    //         // this.getAllocatedBasedOnLetter();
    //         this.updateViews();         
    //     });     
    // }
    
    // clickNext() {
    //     $log.info('clickNext');
    //     if (this.isNullOrEmpty(this.ncData.nclinesD) || this.ncLineItem.letterAndLine == this.scope.highestLine) {
    //         return;
    //     }
    //     this.saveData().then(data => {
    //         let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
    //         currentIndex = currentIndex + 1;
    //         this.ncLineItem = this.getNCLine(this.ncData.nclinesD[currentIndex].letterAndLine);
    //         // this.getAllocatedBasedOnLetter();
    //         this.updateViews();        
    //     });
    // }
    
    // clickFirst() {
    //     $log.info('clickFirst');
    //     $log.info('clickPrevious');
    //     if (this.isNullOrEmpty(this.ncData.nclinesD) || this.ncLineItem.letterAndLine == this.ncData.nclinesD[0].letterAndLine) {
    //         return;
    //     }
    //     this.saveData().then(data => {
    //         this.ncLineItem = this.getNCLine(this.ncData.nclinesD[0].letterAndLine);
    //         // this.getAllocatedBasedOnLetter();
    //         this.updateViews();  
    //     });     
    // }

    // clickLast() {
    //     $log.info('clickLast');
    //     if (this.isNullOrEmpty(this.ncData.nclinesD) || this.ncLineItem.letterAndLine == this.scope.highestLine) {
    //         return;
    //     }
    //     this.saveData().then(data => {
    //         this.ncLineItem = this.getNCLine(this.ncData.nclinesD[this.ncData.nclinesD.length - 1].letterAndLine);
    //         // this.getAllocatedBasedOnLetter();
    //         this.updateViews();
    //     });  
    // }

    // clickAdd() {
    //     $log.info('clickAdd');
    //     angular.element('#letterSelect').modal('show');    
    // }

    // clickAddLetter(){
    //     $log.info('clickAddLeter');
    //     angular.element('#letterSelect').modal('hide');
    //     if(this.isFirstLoad){
    //         this.makeScreenEditable();
    //         this.isFirstLoad = false;
    //     }   
    //     this.saveData().then(data => {
    //         // this.scope.currentNumber = this.scope.currentNumber != -1 ? this.getNumberFromLetter(this.scope.letterHighest) + 1 : 0;
    //         let lineNum = this.getNextLineNumber(this.selectedLetter);
    //         this.ncLineItem =
    //             {
    //                 "attachmentGrp":0,
    //                 "attachmentGrpInvestigation":0,
    //                 "businessUnit":this.userData.businessUnit,
    //                 "causeCode":null,
    //                 "childDocNcsn":0,
    //                 "costOfQuality":0,
    //                 "detailTaskPlanReq":this.ncType.activateDis == 'F'? this.ncType.activateTaskPlanningDis:'F',
    //                 "disposition":null,
    //                 "dispMtsn":0,
    //                 "dispPn":null,
    //                 "dispPnSn":null,
    //                 "dresp":null,
    //                 "investigationMtsn":0,
    //                 "isAttachmentRevised":'F',
    //                 "isInvestAttachmentRevised":'F',
    //                 "isInvestTextRevised":'F',
    //                 "isLetterDeleted":'F',
    //                 "isPopupRevised":'F',
    //                 "isTextRevised":'F',
    //                 "lineNumber": lineNum,
    //                 "lineQty":this.getLineQtyForInsertingLine(this.selectedLetter),
    //                 "loginid":null,
    //                 "ncsn": this.ncRecord.ncsn,
    //                 "ncLetter": this.selectedLetter,
    //                 "ncLetterOrd":0,
    //                 "ndate":null,
    //                 "popupComplete":'F',
    //                 "referenceDesignator":null,
    //                 "revision":1,
    //                 "routeCode":null,
    //                 "splitToNumber":null,
    //                 "subtierSupplier": null,
    //                 "letterAndLine":this.selectedLetter+lineNum.toString()
    //             };
    //         // this.getAllocatedBasedOnLetter(); 
    //         this.ncData.nclinesD.splice(this.getInsertIndex(), 0, this.ncLineItem);
    //         this.sortLines();
    //         // this.ncData.nclinesD.push(this.ncLineItem);
    //         this.scope.letterHighest = this.ncLineItem.ncLetter;
    //         this.scope.highestLine = this.getHighestLine();
    //         this.updateViews();
    //     });
    // }

    // clickDelete() {
    //     $log.info('clickDelete');
    //     if (this.isNullOrEmpty(this.ncData.nclinesD)) {
    //         //display warning
    //         return;
    //     }
    //     let index = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
    //     this.ncData.nclinesD.splice(index, 1);
    //     if(index == 0){
    //         index = 1
    //     }
    //     index = index - 1;
    //     if(this.ncData.nclinesD[index]){
    //         this.ncLineItem = this.getNCLine(this.ncData.nclinesD[index].letterAndLine);
    //         this.scope.highestLine = this.getHighestLine();
    //     }else{
    //         this.ncLineItem ={};
    //         this.scope.highestLine = '';
    //     }
    //     this.updateViews();
    //     this.saveData();
    //     // this.getAllocatedBasedOnLetter();

    // }

    // clickCancel() {
    //     $log.info('clickCancel');
    //     let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
    //     this.ncLineItem = this.ncData.nclinesD[currentIndex] = jQuery.extend(true, {}, this.ncLineItemOrig);
    //     this.updateViews();
    // }

    // sortLines(){
    //     this.ncData.nclinesD.sort(function(a, b){
    //         if (a.letterAndLine < b.letterAndLine)
    //             return -1;
    //         if (a.letterAndLine > b.letterAndLine)
    //             return 1;
    //         return 0;
    //     });
    // }

    // getNCLine(letterAndLine) {
    //     this.resetMemoTextFlags();
    //     if (letterAndLine != '') {
    //         if (this.ncDiscrepancyData.nclinesD && this.ncDiscrepancyData.nclinesD.length > 0) {
    //             for (let i = 0; i < this.ncDiscrepancyData.nclinesD.length; i++) {
    //                 if (this.ncDiscrepancyData.nclinesD[i].letterAndLine === letterAndLine) {
    //                     return this.ncDiscrepancyData.nclinesD[i];
    //                 }
    //             }
    //         }
    //     }
    //     return {};
    // }

    // // getNCLineIndex(currentLetter) {
    // //     if (this.ncDiscrepancyData.nclines && this.ncDiscrepancyData.nclines.length > 0) {
    // //         for (let i = 0; i < this.ncDiscrepancyData.nclines.length; i++) {
    // //             if (this.ncDiscrepancyData.nclines[i].ncLetter === currentLetter) {
    // //                 return i;
    // //             }
    // //         }
    // //     }
    // //     return -1; //Line doesn't exist
    // // }

    // getLetterFromNumber(currentNumber) {
    //     if (currentNumber < 0) {
    //         return '';
    //     }
    //     let firstLetter = '';
    //     let secondLetter = '';
    //     if (currentNumber / 26 < 1) {
    //         firstLetter = '';
    //     } else {
    //         firstLetter = String.fromCharCode((currentNumber / 26) + 64);
    //     }
    //     secondLetter = String.fromCharCode((currentNumber % 26) + 65);
    //     return firstLetter + secondLetter;
    // }

    // // getNumberFromLetter(letter) {
    // //     if (letter.length > 1) {
    // //         return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
    // //     } else {
    // //         return letter.charCodeAt(0) - 65;
    // //     }
    // // }

    // getHighestNCLine() {
    //     if (this.ncData.nclinesD && this.ncData.nclinesD.length > 0) {
    //         return this.ncData.nclinesD[this.ncData.nclinesD.length - 1];
    //     }
    //     return {};
    // }

    // objectIsEmpty(obj) {
    //     return Object.keys(obj).length <= 0;
    // }

    // updateViews(){
    //     $log.info('updateViews');
    //     this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
    //     // this.formatDate();
    //     this.populateCodes();
    //     this.dispositionAttachSettings.attachmentGrp = this.ncLineItem.attachmentGrp;
    //     this.loadMemoTextForLetter();
    //     this.assingViewDataSources(this.generalView, this.standardView, this.NCDrawerView);
    // }

    // loadMemoTextForLetter(){
    //     let descriptionMemoReqDto = {
    //         moduleType: "NC",
    //         rStatus: "A",
    //         mtsn: this.ncLineItem.dispMtsn,
    //         businessUnit: this.userData.businessUnit
    //     };
    //     if (descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0) {
    //         return this.ncDispositionService.getMemoText(descriptionMemoReqDto)
    //             .then(data => {
    //                 this.ncLineItem.dispDescription = data.text;
    //             });
    //     } else {
    //         this.ncLineItem.dispDescription = '';
    //     }
    // }

    // dateToFrmtDate(dateObj) {
    //     let date = new Date(dateObj);
    //     let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' +  date.getFullYear();
    //     return frmtDate;
    // }

    // // saveDiscrepancyAttachments(attachmentGrp) {
    // //     this.ncLineItem.attachmentGrp = attachmentGrp;
    // //     this.ncLineItem.isAttachmentRevised = 'T';
    // // }

    // updateDiscrepancyText() {
    //     console.log("updateDiscrepancyText");
    //     this.ncLineItem.isTextRevised = 'T';
    // }

    // resetMemoTextFlags() {
    //     if(this.ncDiscrepancyData.nclinesD){
    //         for (let i = 0; i < this.ncDiscrepancyData.nclinesD.length; i++) {
    //             this.ncDiscrepancyData.nclinesD[i].isTextRevised = 'F';
    //             this.ncDiscrepancyData.nclinesD[i].isAttachmentRevised = 'F';
    //         }
    //     }
    // }

    // // /**Set scrren in view only mode */
    // setScreenViewOnly() {
    //     this.isNcViewOnly = true;
    //     this.dispositionAttachSettings.isViewOnly = true;
    //     this.standardDispoAttachSettings.isViewOnly = true;
    //     let combinedArrayOfAllSection = [this.generalView, this.standardView, this.NCDrawerView];
    //     super.setScreenViewOnly(combinedArrayOfAllSection);  
    // }

    // // // process() {
    // // //     this.validateNcLines();
    // // // }

    // // // validateNcLines() {
    // // //     this.warningMessage = '';
    // // //     let ncType = this.ncIdentificationData.ncTypes;
    // // //     if(this.warningMessage){
    // // //         angular.element('#warningMess').modal('show');
    // // //     }
    // // // }

    // // // processToWCA(){
    // // //     let params = {
    // // //         nextState: 'WCA',
    // // //         currentState: this.caRecord.caStatus,
    // // //         casn: this.caRecord.casn,
    // // //         businessUnit: this.userData.businessUnit,   
    // // //         loginid: this.userData.loginId
    // // //     }
    // // //     this.processCa(params).then(data => {
    // // //             let message = data.message;
    // // //             if (message) {
    // // //                 if (message.indexOf("exception") >= 0) {
    // // //                     this.warningMessage = message;
    // // //                 } else {
    // // //                     this.warningMessage = this.vari[0][message];
    // // //                 }
    // // //                 angular.element('#warningMess').modal('show');
    // // //             } else {
    // // //                 this.caIdentificationData.caResults = data.caRecord;
    // // //                 this.caIdentificationData.calineCaCo = data.calineCaCo;
    // // //                 this.$state.go('app.correctiveaction.cacausecorrectiveaction', params);
    // // //             }    
    // // //     }); 
    // // // }

    // // /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    // loadUILayout(){
    //     let ncType = this.ncRecord.ncType
    //     let params = {
    //         loginId : this.userData.loginId,
    //         screenName : this.name,
    //         typeCode: ncType,
    //         businessUnit: this.userData.businessUnit
    //     }
    //     super.loadUILayout(params).then(result =>{
    //         if(result && angular.isString(result.layoutObject)){
    //             let uiLayoutObj = angular.fromJson(result.layoutObject);
    //             if(uiLayoutObj) {
    //                 $log.info("Loading custom layout from server");
    //                 if(uiLayoutObj.generalView) {
    //                     this.generalView = uiLayoutObj.generalView;
    //                 }
    //                 if(uiLayoutObj.standardView) {
    //                     this.responseActionView = uiLayoutObj.responseActionView;
    //                 }
    //                 if(uiLayoutObj.NCDrawerView) {
    //                     this.NCDrawerView = uiLayoutObj.NCDrawerView;
    //                 }
    //             } else {
    //                 this.defaultUiFields();                
    //             }
    //         }
    //         else{
    //             this.defaultUiFields();
    //             $log.info("using default UI Layout for screen:"+params.screenName+" type:"+ncType);
    //             if (result && result.message) {
    //                 $log.warn("Error from server on uiLoad: ", result.message);
    //             }
    //         }
    //         this.assingViewDataSources(this.generalView, this.standardView, this.NCDrawerView);            
    //         let combinedArrayOfAllSection = [this.generalView, this.standardView, this.NCDrawerView];
    //         this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
    //         if(this.isNullOrEmpty(this.ncData.nclinesD)){
    //             this.makeScreenReadOnly();
    //             this.isFirstLoad = true;
    //         }
    //         if(this.ncRecord){
    //             if(this.ncRecord.ncStatus && this.ncRecord.ncStatus == 'WD'){
    //                 if(!this.userData.menuAccessMap.PStsDisposition349){
    //                     this.$state.go('error', { data: "User do not have access to the screen: Disposition (WD)" }); 
    //                 }
    //                 else if(this.userData.menuAccessMap.PStsDisposition349.accessType == 'V'){
    //                     this.setScreenViewOnly();
    //                 }
    //             }
    //             else{
    //                 this.setScreenViewOnly();
    //             }
    //         }
            
    //         // this.enableDisableFields();
    //         // this.updateViews();
    //         this.drawAsterisks();
    //     });
    // }

    // // validatePartNum(){
    // //     console.log('ngblur');
    // //     let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
    // //     if(ncType.pnValidate == "V"){
    // //         let params ={
    // //             businessUnit: this.userData.businessUnit,
    // //             masterBusinessUnit: this.userData.masterBusinessUnit,
    // //             partNumber: this.ncLineItem.dispPn
    // //         }
    // //         this.ncDiscrepancyService.validatePn(params)
    // //             .then(data =>{
    // //                 if(data.message){
    // //                     this.warningMessage = this.vari[0][message];
    // //                     this.lookUpUIElementById["dispPn"].drawRedBorder = true;
    // //                     angular.element('#warningMess').modal('show');
    // //                 }
    // //             })
    // //     }
        
    // // }

    // // /** Save UI layout configuration into the database */
    // // saveConfiguration() {
    // //     let ncType = this.ncIdentificationData.ncTypeObject.typeCode;
    // //     let generalView = this.getViewWithoutDataSources(this.generalView);
    // //     let standardView = this.getViewWithoutDataSources(this.standardView);
    // //     let NCDrawerView = this.getViewWithoutDataSources(this.NCDrawerView);

    // //     let uiLayout = {generalView: generalView, standardView: standardView, CADrawerView: CADrawerView};
    // //     let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties. 
        
    // //     let params = {
    // //         loginId : this.userData.loginId,
    // //         screenName : this.name,
    // //         typeCode: ncType,
    // //         businessUnit: this.userData.businessUnit,
    // //         layoutObject: uiLayoutString
    // //     }
    // //     $log.info("UI Layout save obj:", params);
    // //     super.saveUILayout(params).then(result =>{
    // //         if(result.message){
    // //             this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
    // //             angular.element('#warningMess').modal('show');
    // //         }
    // //     });
    // // }

    // // allocatedDeallocate(){
    // //     angular.element("#allocateDeallocate").modal('show');
    // //     // this.loadTraceGridWithData();
    // //     // this.loadAssignGridWithData();
    // // }

    // // closeAllocateDeallocate(){
    // //     this.saveData();
    // // }

    // // getSerialAssignGridConfig() {
    // //     let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
    // //     gridConfig['columns'] = this.ncDiscrepancyService.getSerialAssignGridColumns(this.vari[0]);
    // //     gridConfig['onContentReady'] = (e) => {    
    // //         $log.info('onContentReady', e);
    // //         e.component.selectRowsByIndexes(0);
    // //     }
    // //     gridConfig['paging'] = { 
    // //         pageSize: 10 
    // //     }
    // //     gridConfig['onSelectionChanged'] = (e) => {    
    // //         $log.info('onSelectionChanged', e);    
    // //         // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
    // //         //     this.getStandardTextMemo(e.selectedRowsData[0]);
    // //         // }       
    // //     }
    // //     gridConfig['export'] = {
    // //         enabled: false
    // //     }
    // //     return gridConfig;
    // // }

    // loadSerialAssignGridWithData(){
    //     this.serialAssignGridConfig = this.getSerialAssignGridConfig();
    //     this.serialAssignGridData =[];
    // }

    // // /* Trace grid */
    // // getTraceGridConfig() {
    // //     let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
    // //     gridConfig['columns'] = this.ncDiscrepancyService.getTraceGridColumns(this.vari[0]);
    // //     gridConfig['onContentReady'] = (e) => {    
    // //     }
    // //     gridConfig['scrolling'] = { 
    // //         mode: 'infinte' 
    // //     }
    // //     gridConfig['selection'] = {
    // //         mode: 'multiple'
    // //     }
    // //     gridConfig['onRowClick'] = (e) => {
    // //         $log.info('onRowClickForTrace', e);
    // //         this.setDataToGlobalVar(e)
    // //     }
    // //     gridConfig['onSelectionChanged'] = (e) => {    
    // //         $log.info('onSelectionChanged', e);    
    // //         // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
    // //         //     this.getStandardTextMemo(e.selectedRowsData[0]);
    // //         // }       
    // //     }
    // //     gridConfig['export'] = {
    // //         enabled: false
    // //     }
    // //     return gridConfig;
    // // }

    // // loadTraceGridWithData(){
    // //     this.traceGridConfig = this.getTraceGridConfig();
    // //     this.traceGridData = [];
    // // } 

    // // /* Assign grid */
    // // getAssignGridConfig() {
    // //     let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
    // //     gridConfig['columns'] = this.ncDiscrepancyService.getAssignGridColumns(this.vari[0]);
    // //     gridConfig['onContentReady'] = (e) => {    
    // //     }
    // //     gridConfig['scrolling'] = { 
    // //         mode: 'infinte' 
    // //     }
    // //     gridConfig['selection'] = {
    // //         mode: 'multiple'
    // //     }
    // //     gridConfig['onRowClick'] = (e) => {
    // //         $log.info('onRowClickForAssign', e);
    // //         this.setDataToGlobalVar(e)
    // //     }
    // //     gridConfig['onSelectionChanged'] = (e) => {    
    // //         $log.info('onSelectionChanged', e);    
    // //         // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
    // //         //     this.getStandardTextMemo(e.selectedRowsData[0]);
    // //         // }       
    // //     }
    // //     gridConfig['export'] = {
    // //         enabled: false
    // //     }
    // //     return gridConfig;
    // // }

    // // /* move Tracebility between two grids */ 
    // // loadAssignGridWithData(){
    // //     this.assignGridConfig = this.getAssignGridConfig();
    // //     this.assignGridData = [];
    // // } 

    // // setDataToGlobalVar(e){
        
    // //     this.moveData = e.component.getSelectedRowsData()
    // //     this.eventObjFor = e
    // // }

    // // moveTraceToAssign(){
    // //     // let rowIndex = gridGetRowIndexByKey(this.traceGridContainer, this.eventObjFor.key);
    // //     // removeSelectedRowFromTrace();
    // //     // console.log("rowIndex for Trace:", rowIndex);
    // //     // this.traceGridData.splice(rowIndex, 1);
    // //     // this.assignGridData.push(this.moveData[0]);
    // //     // this.assignGridData.push(this.moveData[1]);
    // //     this.insertNcSerialCreate(this.moveData)
    // // }

    // // moveAssignToTrace(){
    // //     this.deleteNcSerialCreate(this.moveData)
    // // }

    // // loadAllocateDeallocateTrace(ncSerialMasterListBasedOnLetterForTrace){
    // //     this.loadTraceGridWithData();
    // //     if(ncSerialMasterListBasedOnLetterForTrace){
    // //         for(var i=0; i < ncSerialMasterListBasedOnLetterForTrace.length; i++){
    // //             let element = {
    // //                 ncsn:ncSerialMasterListBasedOnLetterForTrace[i].ncsn,
    // //                 ncLetter:this.ncLineItem.ncLetter,
    // //                 serialNumber:ncSerialMasterListBasedOnLetterForTrace[i].sn,
    // //                 lotCode: ncSerialMasterListBasedOnLetterForTrace[i].lotCode,
    // //                 dateCode: ncSerialMasterListBasedOnLetterForTrace[i].dateCode,
    // //                 heatCode: ncSerialMasterListBasedOnLetterForTrace[i].heatCode,
    // //                 businessUnit:ncSerialMasterListBasedOnLetterForTrace[i].businessUnit,
    // //                 quantity:ncSerialMasterListBasedOnLetterForTrace[i].quantity,
    // //                 ncTransactSn:ncSerialMasterListBasedOnLetterForTrace[i].ncTransactSn
    // //             }
    // //             this.traceGridData.push(element);
    // //         }
    // //     }
    // // }

    // // loadAllocateDeallocateAssign(ncSerialMasterListBasedOnLetterForAssign){
    // //     this.loadAssignGridWithData();
    // //     if(ncSerialMasterListBasedOnLetterForAssign){
    // //         for(var i=0; i < ncSerialMasterListBasedOnLetterForAssign.length; i++){
    // //             let element = {
    // //                 ncsn:ncSerialMasterListBasedOnLetterForAssign[i].ncsn,
    // //                 ncLetter:this.ncLineItem.ncLetter,
    // //                 serialNumber:ncSerialMasterListBasedOnLetterForAssign[i].sn,
    // //                 lotCode: ncSerialMasterListBasedOnLetterForAssign[i].lotCode,
    // //                 dateCode: ncSerialMasterListBasedOnLetterForAssign[i].dateCode,
    // //                 heatCode:ncSerialMasterListBasedOnLetterForAssign[i].heatCode,
    // //                 businessUnit:ncSerialMasterListBasedOnLetterForAssign[i].businessUnit,
    // //                 quantity:ncSerialMasterListBasedOnLetterForAssign[i].quantity,
    // //                 ncTransactSn:ncSerialMasterListBasedOnLetterForAssign[i].ncTransactSn
    // //             }
    // //             this.assignGridData.push(element);
    // //         }
            
    // //     }
    // //     this.serialAssignGridData = this.assignGridData;
    // // }

    // // getAllocatedBasedOnLetter(notUpdateViews){
    // //     if(this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T'){
    // //         let params = {
    // //             ncsn: this.ncRecord.ncsn,
    // //             businessUnit: this.userData.businessUnit,
    // //             ncLetter: this.ncLineItem.ncLetter
    // //         }
    // //         this.ncDiscrepancyService.getAllocatedBasedOnLetter(params)
    // //             .then(data => {
    // //                 if(data.message){

    // //                 }
    // //                 else{
    // //                     if(data.ncSerialMasterList || data.ncSerialMasterForUnassigned){
    // //                         this.ncSerialMasterListBasedOnLetterForAssign = data.ncSerialMasterList;
    // //                         this.ncSerialMasterListBasedOnLetterForTrace =  data.ncSerialMasterForUnassigned;
    // //                         this.loadAllocateDeallocateAssign(this.ncSerialMasterListBasedOnLetterForAssign);
    // //                         this.loadAllocateDeallocateTrace(this.ncSerialMasterListBasedOnLetterForTrace);
    // //                     }
    // //                 }
    // //                 this.updateQuantityBasedOnGrid();
    // //                 if(notUpdateViews){

    // //                 }else{
    // //                     this.updateViews(); 
    // //                 }
    // //             });
    // //     }
    // //     this.updateViews();
    // // }

    // // insertNcSerialCreate(moveData){
    // //     let ncSerailCreateList = [];
    // //     for(var i =0;i<moveData.length ; i++){
    // //         let element ={
    // //             ncsn:moveData[i].ncsn,
    // //             ncLetter: moveData[i].ncLetter,
    // //             businessUnit: moveData[i].businessUnit,
    // //             ncTransactSn: moveData[i].ncTransactSn,
    // //             quantity: moveData[i].quantity,
    // //         }
    // //         ncSerailCreateList.push(element);
    // //     }
    // //     let params ={
    // //         ncSerailCreateList : ncSerailCreateList
    // //     }
    // //     this.ncDiscrepancyService.saveNcSerialCreatePerLetterPerTracebility(params)
    // //         .then(data => {
    // //             if(data.message){

    // //             }else{
    // //                 this.getAllocatedBasedOnLetter(true);
    // //                 this.moveData = [];
    // //             }
    // //         });
        
    // // }

    // // deleteNcSerialCreate(moveData){
    // //     let ncSerailCreateList = [];
    // //     for(var i =0;i<moveData.length ; i++){
    // //         let element ={
    // //             ncsn:moveData[i].ncsn,
    // //             ncLetter: moveData[i].ncLetter,
    // //             businessUnit: moveData[i].businessUnit,
    // //             ncTransactSn: moveData[i].ncTransactSn,
    // //             quantity: moveData[i].quantity,
    // //         }
    // //         ncSerailCreateList.push(element);
    // //     }
    // //     let params ={
    // //         ncSerailCreateList : ncSerailCreateList
    // //     }
    // //     this.ncDiscrepancyService.deleteNcSerialCreate(params)
    // //         .then(data => {
    // //             if(data.message){

    // //             }else{
    // //                 this.getAllocatedBasedOnLetter(true);
    // //                 this.moveData = [];
    // //             }
    // //         });
    // // }

    // // updateQuantityBasedOnGrid(){
    // //     if(this.serialAssignGridData){
    // //         let quantity = 0;
    // //         for(let i=0; i<this.serialAssignGridData.length ; i++){
    // //             quantity = quantity + this.serialAssignGridData[i].quantity;
    // //         }
    // //         this.ncLineItem.lineQty = quantity;
    // //         this.ncLineItem.defectQty = quantity;
    // //         this.updateViews(); 
    // //     }
    // // }

    // // showStandardDispo() {
    // //     this.standardDispoGridConfig = this.getStandardDispoGridConfig();
    // //     this.standardDispoGridData = []
    // //     this.standardDispoModalValue = '';
    // //     this.dataService.getStandardDispData(false,'')
    // //         .then(data => {
    // //             $log.info('Received: ', data);
    // //             if (data.message) {
    // //                 this.$state.go('error', { data: data.message });                    
    // //             }else{
    // //                 this.standardDispoGridData = data.data.standardDisp;
                    
    // //                 // this.domain.setCAList(this.caListGridData);
    // //             }
    // //         });
    // //     angular.element('#standardDispoSelect').modal('show');
    // // }

    // // getStandardDispoGridConfig() {
    // //     let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
    // //     gridConfig['columns'] = this.ncDiscrepancyService.getStandardDispoGridColumns(this.vari[0]);
    // //     gridConfig['onContentReady'] = (e) => {    
    // //         $log.info('onContentReady', e);
    // //         e.component.selectRowsByIndexes(0);
    // //     }
    // //     gridConfig['paging'] = { 
    // //         pageSize: 3 
    // //     }
    // //     gridConfig['onSelectionChanged'] = (e) => {    
    // //         $log.info('onSelectionChanged', e);    
    // //         if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
    // //             this.getStandardDispoMemoText(e.selectedRowsData[0]);
    // //         }       
    // //     }
    // //     gridConfig['export'] = {
    // //         enabled: false
    // //     }
    // //     return gridConfig;
    // // }

    // // getStandardDispoMemoText(selectedRowData) {
    // //     $log.info('getStandardTextMemo()', angular.toJson(selectedRowData));
    // //     let standardDispoMemoReqDto = {
    // //         moduleType: "NC",
    // //         rStatus: "A",
    // //         mtsn: selectedRowData.standardDispMtsn,
    // //         businessUnit: selectedRowData.businessUnit
    // //     };
    // //     if (standardDispoMemoReqDto.mtsn != null && standardDispoMemoReqDto.mtsn != 0) {
    // //         this.ncDiscrepancyService.getMemoText(standardDispoMemoReqDto)
    // //             .then(data => {
    // //                 this.standardDispoModalValue = data.text;
    // //             });
    // //     } else {
    // //         this.standardDispoModalValue = '';
    // //     }

    // //     this.standardDispoAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    // // }

    // // appendStandardDispo() {
    // //     this.ncLineItem.ncDesc = (this.ncLineItem.ncDesc || '') + '\n' + (this.standardDispoModalValue || '');
    // //     this.updateDiscrepancyText();

    // //     if (this.standardDispoAttachSettings.attachmentGrp != 0) {
    // //         var copyAttachmentsDTO = {
    // //             copyFromAttachmentDTO: {},
    // //             copyToAttachmentDTO: {}
    // //         };

    // //         copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardDispoAttachSettings.moduleType;
    // //         copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
    // //         copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardDispoAttachSettings.businessUnit;
    // //         copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardDispoAttachSettings.attachmentGrp;

    // //         copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.dispositionAttachSettings.moduleType;
    // //         copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
    // //         copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.dispositionAttachSettings.businessUnit;
    // //         copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.dispositionAttachSettings.attachmentGrp;

    // //         this.dataService.copyAttachments(copyAttachmentsDTO)
    // //             .then(result => {
    // //                 this.ncLineItem.attachmentGrp = this.dispositionAttachSettings.attachmentGrp = result.data;
    // //                 this.ncLineItem.isAttachmentRevised = 'T';
    // //             });
    // //     }
    // // }


    // // /** Convert all string date into javascript object to display in UI*/
    // // // formatDate(){
    // // //     this.ncLineItem.ndate = this.ncLineItem.ndate? this.frmtDateToDate(this.ncLineItem.ndate) : null;
    // // // }

    // // frmtDateToDate(strDate) {
    // //     let date = new Date(strDate);
    // //     return date;
    // // }
}

export default ncClosureController;
