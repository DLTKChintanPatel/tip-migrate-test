'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridGetRowIndexByKey, gridSelectRows, gridSaveEditData } from '../../grid/grid.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class NcIdentificationController extends NonconformanceController {
    constructor(ncIdentificationService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ncIdentification', dataService, nonconformancedomain,ncIdentificationService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.stateName = $state.current.name;
        this.name = 'ncIdentification';
        $log.info(this.$state.includes.params);
        this.stateParams = $stateParams;
        this.location =  $location;
        this.ncsn = $stateParams.ncsn;
        this.userData = this.dataService.getUser().getUserData();
        this.ncIdentificationService = ncIdentificationService;
        this.traceByLotGridContainer = 'traceByLotGridContainer';
        this.traceBySerialGridContainer = 'traceBySerialGridContainer';
        this.supplierListGridContainer = 'supplierListGridContainer';
        this.assigneeListGridContainer = 'assigneeListGridContainer';
        this.supplierListGridData = [];
        this.continueWithoutSaving = false;
        this.parentScope = $scope.$parent.$parent.vm;
        this.traceByLotGridCanEdit = true;
        this.isSaveDisable = false;
        this.isFromNcUIConfig = false;
        this.isNcViewOnly = false;
        this.isTraceBySerialDisabled = false;
        this.isTraceByLotDateHeatDisabled = false;
        this.isTraceByNoneDisabled = false;
        this.defaultContacts = [];
        this.scope = $scope;
        this.partInfo = {};

        //this.loadData(this);

        $scope.$on('tip:logout', (event) => {
            $log.info("ncIdent tip:logout");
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
            self.activate();;
         });
         $scope.$on('NC_RECORD_SAVE', function(event,arg){
            self.saveData();
        });

         this.activate();
    }

    // loadData(self) {
    //     if ( !self.domain.getNcType() || !self.domain.getNcType().typeCode) {
    //         self
    //     self.getNc(self.domain.getSelectedListRow()).then(data => {
    //         self.domain.setNcData(data.data);

    //         self.activate();
    //         self.initUISortingOptions();
    //         self.loadNcIdentificationData();
    //         });
    //     } else {
    //         self.activate();
    //         self.initUISortingOptions();
    //         self.loadNcIdentificationData();
    //     }
    //}

     activate() {
        super.activate();
        this.isNcCreating = false;
        this.isNcUpdating = false;
        if(this.domain.getNcType().typeCode){
            console.log("ncTypeObj: ",this.domain.getNcType())
            this.isNcCreating = true;
            this.isTraceByNone = true;
            this.isTraceByLotDateHeat = false;
            this.isTraceBySerial = false;
            super.emptyHeaderInfo(this.parentScope);
        }
        this.lookUp = {};
        this.ncRecord = {};
        this.serialMaster = [];
        this.serialMasterList = [];

        if(this.ncsn){
            let request = {
                loginId: this.userData.loginId,
                businessUnit: this.userData.businessUnit,
                ncsn: this.ncsn,
                isNcViewOnly: true,
                securityGroups: this.userData.securityGroups,
            }
            this.dataService.getNcRecord(request)
            .then(data => {
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.setNcData(data.data);
                    this.ncIdentificationData = this.domain.getNcData();
                    this.ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
                    this.ncRecord = this.ncIdentificationData.ncRecord
                    super.setHeaderInfo(this.ncRecord, this.parentScope);
                    let row = {
                        ncSupplier: this.ncRecord.ncSupplier,
                        siteCode:   this.ncRecord.siteCode,
                        ncNumber: this.ncRecord.ncnumber,
                        ncType: this.ncRecord.ncType,
                        ncStatus:   this.ncRecord.ncStatus,
                        ncPartNumber:   this.ncRecord.ncPn,
                        ncDateCreated: this.ncRecord.ncDateCreat,
                        ncDateClosed: this.ncRecord.ncDateCls,
                        ncSummary: this.ncRecord.ncSummary,
                        ncPo: this.ncRecord.ncPo,
                        ncLn: this.ncRecord.ncLn,
                        releaseNum: this.ncRecord.releaseNum,
                        isNcViewOnly: true
                    }


                    this.domain.setNcList([]);
                    this.domain.currentGridResults = []
                    this.domain.currentNcRecordIndex = 0;
                    this.domain.setSelectedListRow(row);
                    this.initUISortingOptions();
                    this.loadNcIdentificationData();
                }});
        }
        else{
            this.ncIdentificationData = this.domain.getNcData();
            this.ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
            this.initUISortingOptions();
            this.loadNcIdentificationData();
        }
    }

     /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsNCDrawer = {
            connectWith: '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsCriticalView = {
            connectWith: '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
         this.sortableOptionsQuantityView = {
            connectWith: '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.quantityView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }
        this.sortableOptionsStandardView = {
            connectWith: '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            stop: (e, ui) => {
                var logEntry = this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        }

        if(this.userData.isWebAdmin == false){
            this.sortableOptionsNCDrawer = {
                disabled : true
            }
            this.sortableOptionsCriticalView = {
                disabled : true
            }
            this.sortableOptionsQuantityView = {
                disabled : true
            }
            this.sortableOptionsStandardView = {
                disabled : true
            }
        }
    }

    saveData() {
        if(this.validateRequiredFields()){
            if(this.validateQtyInfo()){
                let params = {
                    partNumber: this.ncRecord.ncPn,
                    businessUnit: this.userData.businessUnit
                }
                this.ncIdentificationService.getPartDetail(params).then(data => {
                    this.partInfo = data;
                });
                if(this.isNcCreating){
                this.popUpTracebilityModal()
                }
                else{
                    this.saveNcDataToDb();
                }
            }
        }else{
            this.drawRedBorders();
        }
    }

    updateViews(){
        $log.info('updateViews');
        this.lookUpUIElementById["ncSupplier"].elementType = this.userData.restrictSupplier? "dropdown": "searchableinput"
        this.formatDate();
        this.populateCodes(this.lookUpUIElementById);
        this.ncRecordOrig = angular.copy(this.ncRecord);
        this.assignViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
    }

    saveNcDataToDb(cleanup){
        if(this.isNcCreating || this.isNcUpdating || cleanup){
            if(this.isSaveDisable){
                this.warningMessage = this.vari[0].INVALID_PART_NUM;
                angular.element('#warningMess').modal('show');
                return;
            }
            if(this.ncRecord.ncPo){
                this.ncRecord.ncPo = (this.ncRecord.ncPo).toUpperCase();
            }
            this.ncRecord.ncSupplier = this.ncRecord.ncSupplier;
            this.ncRecord.businessUnit = this.ncRecord.businessUnit? this.ncRecord.businessUnit : this.userData.businessUnit;
            this.ncRecord.ncType = this.ncRecord.ncType? this.ncRecord.ncType : this.domain.getNcType().typeCode;
            this.ncRecord.ncTypeRev = this.ncRecord.ncTypeRev? this.ncRecord.ncTypeRev : this.domain.getNcType().typeRev;
            if(this.ncRecord.ncDateCreat){
                this.ncRecord.ncDateCreat = this.dateToFrmtDate(this.ncRecord.ncDateCreat);
            }else{
                this.ncRecord.ncDateCreat = $('#ncDateCreat').val()? $('#ncDateCreat').val() : null;
            }
            let ncRecordParams = {};
            ncRecordParams.nonconformance = angular.copy(this.ncRecord);
            ncRecordParams.loginId = this.userData.loginId;
            ncRecordParams.businessUnit = this.userData.businessUnit;
            ncRecordParams.isNcCreating = this.isNcCreating;
            ncRecordParams.isNcUpdating = this.isNcUpdating;
            ncRecordParams.ncsn = this.ncRecord.ncsn? this.ncRecord.ncsn : 0;
            if(this.isNcCreating){
                ncRecordParams.isSerialized = false
                if(this.isTraceBySerial == true || this.isTraceBySerial == 'T'){
                    ncRecordParams.isSerialized = true;
                }
                ncRecordParams.isLotControlled = false
                if(this.isTraceByLotDateHeat == true || this.isTraceByLotDateHeat == 'T'){
                    ncRecordParams.isLotControlled = true
                }
            }


            // if(this.ncRecord.ncSerials && this.ncRecord.ncSerials == 'T'){
            //     ncRecordParams.isSerialized = true
            // }else if(this.ncRecord.ncSerials && this.ncRecord.ncSerials == 'F'){
            //     ncRecordParams.isSerialized = false
            // }else{
            //     ncRecordParams.isSerialized = this.isTraceBySerial
            // }
            // if(this.ncRecord.ncSerials && this.ncRecord.ncLotControlled == 'T'){
            //     ncRecordParams.isSerialized = true
            // }else if(this.ncRecord.ncSerials && this.ncRecord.ncLotControlled == 'F'){
            //     ncRecordParams.isSerialized = false
            // }else{
            //     ncRecordParams.isSerialized = this.isTraceByLotDateHeat
            // }
            ncRecordParams.serialMaster = this.serialMasterList;
            if(cleanup){
                if(!ncRecordParams.isNcCreating){
                    super.saveAndCleanup(ncRecordParams, cleanup);
                }
            }else{
                this.ncIdentificationService.saveNcIdentification(ncRecordParams)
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
                            let reqParams = {
                                ncnumber:data.nonconformance.ncnumber,
                                loginId:this.userData.loginId,
                                businessUnit:this.userData.businessUnit,
                                ncsn: data.nonconformance.ncsn,
                                siteCode: this.ncRecord.siteCode,
                                supplierNumber: this.ncRecord.ncSupplier,
                                securityGroups: this.userData.securityGroups
                            }
                            this.ncIdentificationService.getNcRecord(reqParams).
                                then(ncData => {
                                    if(ncData.message){
                                        this.warningMessage = ncData.message;
                                        angular.element('#warningMess').modal('show');
                                    }else{

                                        if(this.ncRecord.ncsn){
                                            this.domain.setNcData(ncData);
                                            this.ncRecord = ncData.ncRecord;
                                            super.setHeaderInfo(this.ncRecord, this.parentScope);
                                            this.formatDate();
                                            this.eraseRedBorders();
                                        }else{
                                            this.domain.setNcData(ncData);
                                            this.ncRecord = ncData.ncRecord;
                                            super.setHeaderInfo(this.ncRecord, this.parentScope);
                                            this.formatDate();
                                            this.eraseRedBorders();
                                            let row = {
                                                ncSupplier: this.ncRecord.ncSupplier,
                                                siteCode:   this.ncRecord.siteCode,
                                                ncNumber: this.ncRecord.ncnumber,
                                                ncType: this.ncRecord.ncType,
                                                ncStatus:   this.ncRecord.ncStatus,
                                                ncPartNumber:   this.ncRecord.ncPn,
                                                ncDateCreated: this.ncRecord.ncDateCreat,
                                                ncDateClosed: this.ncRecord.ncDateCls,
                                                ncSummary: this.ncRecord.ncSummary,
                                                ncPo: this.ncRecord.ncPo,
                                                ncLn: this.ncRecord.ncLn,
                                                releaseNum: this.ncRecord.releaseNum,
                                                isNcViewOnly: false
                                            }

                                            let ncList = this.domain.getNcList();
                                            ncList.push(row);
                                            this.domain.setNcList(ncList);
                                            this.domain.currentNcRecordIndex = (this.domain.getCurrentGridResults().length);
                                            this.ncRecord.isNcViewOnly = false;
                                            this.domain.setSelectedListRow(row);

                                        }


                                        if(this.isNcUpdating){
                                            this.updateViews();
                                        }
                                        else{
                                            this.domain.setNcType({});
                                            this.$state.go('app.nonconformance.ncdiscrepancy');
                                        }
                                        if(this.userData.restrictSupplier) {
                                            this.getDefaultContacts();
                                        }
                                    }
                                // this.domain.setCAList(this.caListGridData);
                                })
                    }
                });
            }
        }
    }

    cancelData() {
        this.ncRecord = this.ncIdentificationData.ncRecord = angular.copy(this.ncRecordOrig);
        this.isNcUpdating = false;
        this.isNcCreating = false;
        this.updateViews();
        this.$state.go('app.nonconformance.nclist');
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    getDefaultContacts() {
        let params = {
            "supplier": this.ncRecord.ncSupplier,
            "siteCode": this.isNullOrEmpty(this.ncRecord.siteCode)? 'N/A' : this.ncRecord.siteCode,
            "businessUnit": this.ncRecord.businessUnit
        }
        this.dataService.getSupplierDefaultContacts(params).then(data =>{
            if (data.data.message){
                this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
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
        this.ncRecord.whoModified = ncRecord.whoModified
        this.ncRecord.dateModified = ncRecord.dateModified
        this.ncRecord.revision = ncRecord.revision
        this.ncRecord.nextEscDate = ncRecord.nextEscDate
        this.ncRecord.lastEscLoginId = ncRecord.lastEscLoginId
        this.ncRecord.ncWhoResp = ncRecord.ncWhoResp
        this.ncRecord.nonconformPk = ncRecord.nonconformPk
        super.setHeaderInfo(this.ncRecord, this.parentScope);
    }

     /**Set scrren in view only mode */
    setScreenViewOnly() {
        this.isNcViewOnly = true;
        let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        if(this.ncIdentificationData.message){
            this.warningMessage = this.ncIdentificationData.message;
            angular.element('#warningMess').modal('show');
        }
    }

    /** Validate Qty info */
    validateQtyInfo(){
         this.warningMessage ="";
        if(!this.ncRecord.ncLotQty || this.ncRecord.ncLotQty == 0){
            this.lookUpUIElementById["ncLotQty"].drawRedBorder = true;
            this.warningMessage = this.vari[0]['LOT_QTY_NOT_EMPTY']
            angular.element('#warningMess').modal('show');
            return false;
        }
        if(!this.ncRecord.ncQtyNc || this.ncRecord.ncQtyNc == 0){
            this.lookUpUIElementById["ncQtyNc"].drawRedBorder = true;
            this.warningMessage = this.vari[0]['NC_QTY_NOT_EMPTY']
            angular.element('#warningMess').modal('show');
            return false;
        }
        if(this.ncRecord.ncQtyNc > this.ncRecord.ncLotQty){
            this.lookUpUIElementById["ncQtyNc"].drawRedBorder = true;
            this.lookUpUIElementById["ncLotQty"].drawRedBorder = true;
            this.warningMessage = this.vari[0]['NC_QTY_GREATER_THAN_LOT_QTY']
            angular.element('#warningMess').modal('show');
            return false;
        }
        return true;
    }

    /**Validate required fields */
    validateRequiredFields() {
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        let isValid = false;
        if(this.ncRecord.ncSupplier || !this.lookUpUIElementById["ncSupplier"].isRequired){
            if(this.ncRecord.ncSummary || !this.lookUpUIElementById["ncSummary"].isRequired ){
                if(this.ncRecord.siteCode || !this.lookUpUIElementById["siteCode"].isRequired){
                    if(this.ncRecord.ncDrawNum || !this.lookUpUIElementById["ncDrawNum"].isRequired){
                        if(this.ncRecord.ncDrawRev || !this.lookUpUIElementById["ncDrawRev"].isRequired){
                            if(this.ncRecord.ncPo || !this.lookUpUIElementById["ncPo"].isRequired){
                                if(this.ncRecord.ncLn || !this.lookUpUIElementById["ncLn"].isRequired){
                                    if(this.ncRecord.ncQtyInsp  || !this.lookUpUIElementById["ncQtyInsp"].isRequired){
                                        if(this.ncRecord.ncReferenceDoc  || !this.lookUpUIElementById["ncReferenceDoc"].isRequired){
                                            isValid = true;
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        if(!isValid){
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS']
            angular.element('#warningMess').modal('show');
        }
        if(isValid){
            if(!this.ncRecord.ncPo && this.ncRecord.releaseNum && this.ncRecord.releaseNum != 0){
                isValid = false;
                this.warningMessage = this.vari[0]['RELEASE_NUM_REQUIRES_PO'];
                angular.element('#warningMess').modal('show');
            }
        }


        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders() {
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();

        if(this.lookUpUIElementById["ncSupplier"].isRequired && !this.ncRecord.ncSupplier){
            this.lookUpUIElementById["ncSupplier"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["ncSupplier"].drawRedBorder = false;
        }
        if(this.lookUpUIElementById["siteCode"].isRequired && !this.ncRecord.siteCode){
            this.lookUpUIElementById["siteCode"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["siteCode"].drawRedBorder = false;
        }
        if(this.lookUpUIElementById["ncSummary"].isRequired && !this.ncRecord.ncSummary){
            this.lookUpUIElementById["ncSummary"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["ncSummary"].drawRedBorder = false;
        }
        if(this.lookUpUIElementById["ncDrawNum"].isVisible && this.lookUpUIElementById["ncDrawNum"].isRequired && !this.ncRecord.ncDrawNum){
            this.lookUpUIElementById["ncDrawNum"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["ncDrawNum"].drawRedBorder = false;
        }
        if(this.lookUpUIElementById["ncDrawRev"].isVisible && this.lookUpUIElementById["ncDrawRev"].isRequired && !this.ncRecord.ncDrawRev){
            this.lookUpUIElementById["ncDrawRev"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["ncDrawRev"].drawRedBorder = false;
        }
        if(this.lookUpUIElementById["ncReferenceDoc"].isVisible && this.lookUpUIElementById["ncReferenceDoc"].isRequired && !this.ncRecord.ncReferenceDoc){
            this.lookUpUIElementById["ncReferenceDoc"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["ncReferenceDoc"].drawRedBorder = false;
        }
        if(this.lookUpUIElementById["ncQtyInsp"].isRequired && !this.ncRecord.ncQtyInsp){
            this.lookUpUIElementById["ncQtyInsp"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["ncQtyInsp"].drawRedBorder = false;
        }

        if(this.lookUpUIElementById["ncQtyNc"].isRequired && !this.ncRecord.ncQtyNc){
            this.lookUpUIElementById["ncQtyNc"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["ncQtyNc"].drawRedBorder = false;
        }

        if(this.lookUpUIElementById["ncLotQty"].isRequired && !this.ncRecord.ncLotQty){
            this.lookUpUIElementById["ncLotQty"].drawRedBorder = true;
        }else{
            this.lookUpUIElementById["ncLotQty"].drawRedBorder = false;
        }

    }

    /**Draw red borders around required fields. */
    eraseRedBorders() {
        this.lookUpUIElementById["ncSummary"].drawRedBorder = false;
        this.lookUpUIElementById["ncDrawNum"].drawRedBorder = false;
        this.lookUpUIElementById["ncDrawRev"].drawRedBorder = false;
        this.lookUpUIElementById["ncReferenceDoc"].drawRedBorder = false;
        this.lookUpUIElementById["ncQtyNc"].drawRedBorder = false;
        this.lookUpUIElementById["ncQtyInsp"].drawRedBorder = false;
        this.lookUpUIElementById["ncSupplier"].drawRedBorder = false;
        this.lookUpUIElementById["siteCode"].drawRedBorder = false;
    }

    popUpTracebilityModal(){
        this.isTraceBySerial = false;
        this.isTraceByLotDateHeat = false;
        if(this.isTraceByLotDateHeatDisabled){
            this.isTraceByLotDateHeat = true
            this.isTraceByNone = false
        }
        if(this.isTraceBySerialDisabled){
            this.isTraceBySerial = true
            this.isTraceByNone = false
        }
        if(this.ncType.promptForTraceability == 'T'){
            angular.element('#tracebility').modal('show');
        }
        else{
            this.clickOkOnTraceModal();
        }
    }

    clickOkOnTraceModal(){
        if(this.isTraceBySerial == true && this.isTraceByLotDateHeat == false){
            //Modal for Serail Number generation
            angular.element('#traceBySerial').modal('show');
            this.ncPn = this.ncRecord.ncPn
            this.setDonaminTracebility();
            this.loadTraceBySerialGrid()
        }
        else if(this.isTraceBySerial == false && this.isTraceByLotDateHeat == true){
            //Modal for Heat,Lot and Date Code
            angular.element('#traceByLot').modal('show');
            this.setDonaminTracebility();
            this.loadTraceByLotGrid()
        }
        else if(this.isTraceBySerial == true && this.isTraceByLotDateHeat == true){
            //Modal for both
            angular.element('#traceBySerial').modal('show');
            this.setDonaminTracebility();
            this.ncPn = this.ncRecord.ncPn
            this.loadTraceBySerialGrid()
        }
        else  if(this.isTraceBySerial == false && this.isTraceByLotDateHeat == false){
            this.setDonaminTracebility();
            this.saveNcDataToDb();
        }

    }

    setDonaminTracebility(){
        this.domain.setIsNcSerialized(this.isTraceBySerial);
        this.domain.setIsNcLotControlled(this.isTraceByLotDateHeat);
        this.domain.setIsNcNonTraceble(this.isTraceByNone);
    }

    traceByLotOk(){
        let dataGrid = getGridInstance(this.traceByLotGridContainer); 
        dataGrid.saveEditData().then(data=> {
            if(this.validateTraceByLot()){
                if(this.traceByLotGridData && this.traceByLotGridData.length > 0){
                    angular.element('#traceByLot').modal('hide');
                    this.populateNcSerialMaster(this.traceByLotGridData);
                    this.saveNcDataToDb();
                }
            }
        })
    }

    traceBySerialOk(){
        // validation
        if(this.validateTraceBySerial()){
            angular.element('#traceBySerial').modal('hide');
            this.processNextFromSerialModel();
        }
    }

    processNextFromSerialModel(){
        this.ncRecord.ncQtyNc = this.traceBySerialGridData.length
        if(this.isTraceByLotDateHeat){
            angular.element('#traceBySerial').modal('hide');
            angular.element('#traceByLot').modal('show');
            this.loadTraceByLotGrid();
        }else{
            this.populateNcSerialMaster(this.traceBySerialGridData);
            this.saveNcDataToDb();
        }
    }

    traceBySerialClick(){
        this.isTraceByNone = false;
        if(this.isTraceBySerial == false && this.isTraceByLotDateHeat == false){
            this.isTraceByNone = true;
        }
    }

    traceByLotClick(){
        this.isTraceByNone = false;
        if(this.isTraceBySerial == false && this.isTraceByLotDateHeat == false){
            this.isTraceByNone = true;
        }
    }

    noTrace(){
        this.isTraceBySerial = false;
        this.isTraceByLotDateHeat = false;
    }

    generateSerialNums(){
        let params = {
            "serialPattern": this.serialPattern,
            "startingSerial": this.startSerialNum,
            "endingSerial": this.endSerialNum,
            "quantity": this.ncRecord.ncLotQty
        }

        this.dataService.getSerialNumberRange(params).then(data =>{
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';

            if (data.data.message){
                this.invalidSerialRange = true;
                switch (data.data.messageCode) {
                    case 1:
                        let msg = this.vari[0].SN_END_MATCH_EXPECTED;
                        this.invalidSerialRangeMessage = msg.replace("%1%", data.data.messageText);
                        break;
                    case 2:
                        this.invalidSerialRangeMessage = this.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    case 3:
                        this.invalidSerialRangeMessage = this.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    default:
                        this.invalidSerialRangeMessage = data.data.message;
                }
            } else {
                let serialsList = [];
                let serialNum = '';
                for(let i =0; i<data.data.serialNumbers.length;i++){
                    serialNum = data.data.serialNumbers[i];
                    let serialNumObj = {
                        serialNumber: serialNum
                    }
                    serialsList.push(serialNumObj);
                }

                this.traceBySerialGridData = serialsList;
                this.numberOfSn = this.traceBySerialGridData.length;
            }
        });
    }

    validateTraceBySerial(){
        if(this.traceBySerialGridData.length < this.ncRecord.ncLotQty){
           this.warningMessForSerial = this.vari[0].SERIAL_NUMS_LESS_THAN_LOT;
           angular.element('#traceBySerial').modal('hide');
           angular.element('#warningMessForSerial').modal('show');
           return false;
        }
        else if(this.traceBySerialGridData.length > this.ncRecord.ncLotQty){
            this.warningMessForSerial = this.vari[0].SERIAL_NUMS_CANNOT_BE_GREATER_THAN_LOT_QTY;
            angular.element('#traceBySerial').modal('hide');
            angular.element('#warningMessForSerial').modal('show');
            return false;
        }
        return true;

    }

    validateTraceByLot(){
        if(this.traceByLotGridData.length > 0){
            let quantity = 0;
            for(let i =0; i<this.traceByLotGridData.length;i++){
                quantity = quantity + this.traceByLotGridData[i].quantity;
            }
            if(quantity > this.ncRecord.ncQtyNc){
                this.warningMessForLot = this.vari[0].SUM_OF_QTY_MUST_BE_EQUAL_TO_NCQTYNC;
                angular.element('#traceByLot').modal('hide');
                angular.element('#warningMessForLot').modal('show');
                return false;
            }
            if(this.partInfo.isValid){
                for(let i =0; i<this.traceByLotGridData.length;i++){
                    if(this.partInfo.traceByLotCode == 'T' && !this.traceByLotGridData[i].lotCode){
                        this.warningMessForLot = this.vari[0].LOT_CODE_BLANK_WARN;
                        angular.element('#traceByLot').modal('hide');
                        angular.element('#warningMessForLot').modal('show');
                        return false;
                    }
                    if(this.partInfo.traceByHeatCode == 'T' && !this.traceByLotGridData[i].heatCode){
                        this.warningMessForLot = this.vari[0].HEAT_CODE_BLANK_WARN;
                        angular.element('#traceByLot').modal('hide');
                        angular.element('#warningMessForLot').modal('show');
                        return false;
                    }
                    if(this.partInfo.traceByDateCode == 'T' && !this.traceByLotGridData[i].dateCode){
                        this.warningMessForLot = this.vari[0].DATE_CODE_BLANK_WARN;
                        angular.element('#traceByLot').modal('hide');
                        angular.element('#warningMessForLot').modal('show');
                        return false;
                    }
                }
            }
            return true
        }
        else{
            this.warningMessForLot = this.vari[0].REQUIRE_LOT_TRACEABILITY;
            angular.element('#traceByLot').modal('hide');
            angular.element('#warningMessForLot').modal('show');
            return false
        }


    }

    warningMessForLotClickOk(){
            angular.element('#warningMessForLot').modal('hide');
            angular.element('#traceByLot').modal('show');

    }


    warningMessForSerialClickCancel(){
        angular.element('#warningMessForSerial').modal('hide');
        angular.element('#traceBySerial').modal('show');
    }

    warningMessForSerialClickOk(){
        if(this.traceBySerialGridData.length > this.ncRecord.ncLotQty){
            angular.element('#warningMessForSerial').modal('hide');
            angular.element('#traceBySerial').modal('show');
        }
        else if(this.traceBySerialGridData.length < this.ncRecord.ncLotQty){
            angular.element('#warningMessForSerial').modal('hide');
            if(this.traceBySerialGridData.length == 0){
                this.warningMessForSerialRequired = this.vari[0].SERIAL_REQUIRED;
                angular.element('#warningMessForSerialRequired').modal('show');
            }else{
                this.processNextFromSerialModel();
            }
        }
    }

    warningMessForSerialRequiredClickOk(){
        angular.element('#warningMessForSerialRequired').modal('hide');
        angular.element('#traceBySerial').modal('show');
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout(){
        let params = {
            loginId : this.userData.loginId,
            screenName : 'ncIdentification',
            typeCode: this.ncType.typeCode,
            businessUnit: this.userData.businessUnit
        }
        super.loadUILayout(params).then(result =>{
            if(result && angular.isString(result.layoutObject)){
                this.defaultUiFields();
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if(uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
                    let allElementsById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                    if(uiLayoutObj.criticalView) {
                        this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allElementsById);
                    }
                    if(uiLayoutObj.quantityView) {
                        this.quantityView = this.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView, allElementsById);
                    }
                    if(uiLayoutObj.standardView) {
                        this.standardView = this.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allElementsById);
                    }
                    if(uiLayoutObj.adminDrawerView) {
                        this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allElementsById);
                    }
                }
            }
            else{
                this.defaultUiFields();
                $log.info("using default UI Layout for screen:"+params.screenName+" type:"+this.ncType.typeCode);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assignViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            this.enableDisableField();
            if(this.domain.getIsStateFromNcUIConfig() == true){
                // this.setScreenViewOnly();
                this.isNcViewOnly = true;
                this.isFromNcUIConfig = true;
            }
            else if(!this.userData.restrictSupplier){
                if(this.ncRecord && this.ncRecord.ncStatus){
                    if((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == 'V') || this.ncRecord.ncStatus != 'NEW' || this.ncIdentificationData.recordAlreadyLocked == true ){
                        this.setScreenViewOnly();
                    }
                }


            }
            else if(this.userData.restrictSupplier){
                if(this.ncRecord && this.ncRecord.ncStatus){
                    if((this.userData.menuAccessMap.PSfrmNcProcess65 && this.userData.menuAccessMap.PSfrmNcProcess65.accessType == 'V') || this.ncRecord.ncStatus != 'NEW' || this.ncIdentificationData.recordAlreadyLocked == true || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.ncRecord.ncWhoResp, this.enums.MODULE_NAME.NC)){
                        this.setScreenViewOnly();
                    }
                }
            }
            this.drawAsterisks();
            this.updateViews();
        });
    }

    /** Disable and enable field based on NC type */
    enableDisableField(){

        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        if(ncType) {
            this.lookUpUIElementById["ncLotQty"].isReadOnly = ncType.lockNcLotQty === 'T' && !this.isNcCreating? true : false;
            this.lookUpUIElementById["ncPo"].isReadOnly = ncType.lockPoFld === 'T'? true : false;
            this.lookUpUIElementById["ncPo"].isVisible = ncType.poNumberValidate == 'D'? false : true;
            this.lookUpUIElementById["ncLn"].isReadOnly = ncType.lockPoLineFld === 'T'? true : false;
            this.lookUpUIElementById["ncLn"].isVisible = ncType.poNumberValidate == 'D'? false : true;
            this.lookUpUIElementById["releaseNum"].isVisible = ncType.poNumberValidate == 'D'? false : true;
            this.lookUpUIElementById["ncBuyer"].isReadOnly = ncType.lockBuyerFld === 'T'? true : false;
            this.lookUpUIElementById["ncBuyer"].isVisible = ncType.buyerValidate === 'D'? false : true;
            this.lookUpUIElementById["ncRecNum"].isVisible = ncType.rnmbrValidate === 'D'? false : true;
            this.lookUpUIElementById["ncPartCriticality"].isVisible = ncType.partCriticalityValidate === 'D'? false : true;
            this.lookUpUIElementById["ncSupplier"].isReadOnly = ncType.lockSupplierFld === 'T'? true : false;
            // this.lookUpUIElementById["ncSupplier"].isVisible = ncType.buyerValidate === 'D'? false : true;
            // this.lookUpUIElementById["customerNumber"].isReadOnly = ncType.lockCustomerNumber == 'T'? true : false;
            this.lookUpUIElementById["customerNumber"].isVisible = ncType.customerNumberValidate == 'D'? false : true;
            this.lookUpUIElementById["ncReferenceDoc"].isVisible = ncType.refDocValidate == 'D'? false : true;
            this.lookUpUIElementById["ncDrawNum"].isVisible = ncType.drawingNumValidate == 'D'? false : true;
            this.lookUpUIElementById["ncDrawRev"].isVisible = ncType.drawingRevValidate == 'D'? false : true;
            this.lookUpUIElementById["mslLevel"].isVisible = ncType.mslLevelValidate == 'D'? false : true;
            this.lookUpUIElementById["ncSupPn"].isVisible = ncType.supplierPartValidate === 'D'?  false: true;
            this.lookUpUIElementById["mfgPartNumber"].isVisible = ncType.manPartNumValidate === 'D'?  false: true;
            //All the part number related fields use the same validation field to determine visibility
            this.lookUpUIElementById["ncPn"].isVisible = ncType.pnValidate === 'D'?  false: true;
            this.lookUpUIElementById["ncPn"].isReadOnly = ncType.lockPnFldGen === 'T'?  true: false;
            this.lookUpUIElementById["ncPnDesc"].isVisible = ncType.pnValidate === 'D'?  false: true;
            this.lookUpUIElementById["ncPnDesc"].isReadOnly = true;
            this.lookUpUIElementById["ncPnRev"].isVisible = ncType.pnValidate === 'D'?  false: true;
            this.lookUpUIElementById["ncModelNumber"].isVisible = ncType.pnValidate === 'D'?  false: true;
            this.lookUpUIElementById["ncCommodity"].isVisible = ncType.pnValidate === 'D'?  false: true;
            if(ncType.lockPoFld == 'T'){
                this.lookUpUIElementById["releaseNum"].isReadOnly = true
            }
            this.lookUpUIElementById["siteCode"].isVisible = this.userData.businessUnitObj.activateSupplierBySiteCode == "T" && ncType.siteCodeValidate != 'D' ? true: false;
            this.lookUpUIElementById["siteCode"].isReadOnly = this.lookUpUIElementById["ncSupplier"].isReadOnly == true ? true: false;
            if (this.lookUpUIElementById["manufacturer"]) {
                this.lookUpUIElementById["manufacturer"].isReadOnly = ncType.lockMfgFld === 'T' ? true : false;
                this.lookUpUIElementById["manufacturer"].isVisible = ncType.mfgValidate === 'D' ? false : true;
            }
        }
    }

    drawAsterisks() {
        let ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject: this.domain.getNcType();
        if(ncType.forceNcSummary === 'T'){
            this.lookUpUIElementById["ncSummary"].isRequired = true;
        }else{
            this.lookUpUIElementById["ncSummary"].isRequired = false;
        }
        if(this.lookUpUIElementById["ncPo"].isReadOnly == false && (ncType.poNumberValidate == 'V' || ncType.poNumberValidate == 'N')){
            this.lookUpUIElementById["ncPo"].isRequired = true;
            this.lookUpUIElementById["ncLn"].isRequired = true;
            this.lookUpUIElementById["releaseNum"].isRequired = true;
        }else{
            this.lookUpUIElementById["ncPo"].isRequired = false;
        }

        this.lookUpUIElementById["ncLotQty"].isRequired = this.lookUpUIElementById["ncLotQty"].isReadOnly == false? true: false;

        if( this.lookUpUIElementById["ncDrawNum"].isVisible == true){
            this.lookUpUIElementById["ncDrawNum"].isRequired = ncType.forceDrawingNum == 'T'? true: false;
        }
        else{
            this.lookUpUIElementById["ncDrawNum"].isRequired = false;
        }
        if( this.lookUpUIElementById["ncReferenceDoc"].isVisible == true){
            this.lookUpUIElementById["ncReferenceDoc"].isRequired = ncType.forceReferenceDoc == 'T'? true: false;
        }
        else{
            this.lookUpUIElementById["ncReferenceDoc"].isRequired = false;
        }
        if( this.lookUpUIElementById["ncDrawRev"].isVisible == true){
            this.lookUpUIElementById["ncDrawRev"].isRequired = ncType.forceDrawingRev == 'T'? true: false;
        }
        else{
            this.lookUpUIElementById["ncDrawRev"].isRequired = false;
        }

        this.lookUpUIElementById["ncQtyInsp"].isRequired = ncType.forceInspectQty == 'T'? true: false;
        this.lookUpUIElementById["ncQtyNc"].isRequired = true;
        this.lookUpUIElementById["siteCode"].isRequired = false;
        if(this.lookUpUIElementById["siteCode"].isVisible && this.lookUpUIElementById["siteCode"].isReadOnly == false){
            this.lookUpUIElementById["siteCode"].isRequired = true;
        }
    }

    assignViewDataSources(criticalView, quantityView, standardView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView)
        this.assignUILayoutDataSources(quantityView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    dataModified(){
        if(this.ncRecord.ncsn){
            this.isNcUpdating = true;
        }
    }

    poModified(){
        if(this.ncRecord.ncPo == ""){
            this.ncRecord.ncPn = "";
            this.ncRecord.ncSummary = "";
            this.ncRecord.ncRecNum = "";
            this.ncRecord.ncSupPn = "";
            this.ncRecord.ncPnDesc = "";
            this.ncRecord.mfgPartNumber = "";
            this.ncRecord.ncCommodity = "";
            this.ncRecord.ncPnRev = "";
            this.ncRecord.ncBuyer = "";
            this.ncRecord.customerNumber = "";
            this.ncRecord.ncDrawNum = "";
            this.ncRecord.ncDrawRev = "";
            this.ncRecord.mslLevel = "";
            this.ncRecord.ncReferenceDoc = "";
            this.ncRecord.ncModelNumber = "";
            this.ncRecord.ncPartCriticality = "";
            this.dataModified();
        }
    }

    defaultUiFields() {
        this.adminDrawerView = [

        ];

        this.criticalView = [
            {
                id: "ncSummary",
                elementType: "textarea",
                displayLabelID: "NC_SUMMARY",
                isVisible: true,
                isReadOnly: false,
                isRequired: true,
                drawRedBorder: false,
                dataSourceName: "ncRecord",
                maxlength: 255,
                bindValue: "ncSummary",
                ngChangeEventName: "dataModified",
                zoomMemoEventName: "openZoomMemoForm"
            },
            {
                id: "ncPn",
                elementType: "searchableinput",
                displayLabelID: "PART_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncPn",
                ngClickEventName: "insertPartNumber",
                ngBlurEventName: "lookUpPO",
                ngChangeEventName: "dataModified"
            },
            {
                id: "ncPnDesc",
                elementType: "input",
                displayLabelID: "PART_DESCRIPTION",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncPnDesc",
            },
            {
                id: "ncRecNum",
                elementType: "input",
                displayLabelID: "RECEIVER_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncRecNum",
            },
            {
                id:  "ncPnRev",
                elementType: "input",
                displayLabelID: "PART_REVISION",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncPnRev",
            },
            {
                id: "ncPo",
                elementType: "searchableinput",
                displayLabelID: "PO_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncPo",
                cssClass: 'uppercase',
                ngChangeEventName: "poModified",
                ngBlurEventName: "lookUpPO",
                ngClickEventName: "insertPoNumber"
            },
            {
                id: "ncCommodity",
                elementType: "input",
                displayLabelID: "COMMODITY_CODE",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncCommodity",
            },
            {
                id: "ncLn",
                elementType: "number",
                displayLabelID: "PO_LINE_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncLn",
                ngBlurEventName: "lookUpPO",
                ngChangeEventName: "dataModified",
            },
            {
                id: "ncSupplier",
                elementType: this.userData.restrictSupplier? "dropdown": "searchableinput",
                displayLabelID: "SUPPLIER",
                isRequired: true,
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncSupplier",
                dropdownselection: "supplierList",
                ngChangeEventName: "updateSiteCode",
                ngClickEventName: "openNcSupplierFindForm"
            },
            {
                id: "releaseNum",
                elementType: "number",
                displayLabelID: "RELEASE_NUM",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "releaseNum",
                ngBlurEventName: "lookUpPO",
                ngChangeEventName: "dataModified",
            },
            {
                id: "siteCode",
                elementType: "dropdown",
                displayLabelID: "SITE_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "siteCode",
                dropdownselection: "siteCodeList"
            },
            {
                id: "ncSupPn",
                elementType: "input",
                displayLabelID: "SUPPLIER_PART_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncSupPn",
                ngChangeEventName: "dataModified",
            },
            {
                id: "mfgPartNumber",
                elementType: "input",
                displayLabelID: "MFG_PART_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "mfgPartNumber",
            }
        ];
        this.quantityView = [
            {
                id: "ncLotQty",
                elementType: "number",
                displayLabelID: "LOT",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncLotQty",
                ngChangeEventName: "dataModified",
            },
            {
                id: "ncQtyInsp",
                elementType: "number",
                displayLabelID: "INSPECTED",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncQtyInsp",
                ngChangeEventName: "dataModified",
            },
            {
                id: "ncQtyNc",
                elementType: "number",
                displayLabelID: "NONCONFORMING",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncQtyNc",
                ngChangeEventName: "dataModified",
            }

        ];
        this.standardView = [
            {
                id: "ncBuyer",
                elementType: "input",
                displayLabelID: "BUYER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncBuyer",
            },
            {
                id: "customerNumber",
                elementType: "input",
                displayLabelID: "CUSTOMER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "customerNumber",
            },
            {
                id: "ncInspector",
                elementType: "input",
                displayLabelID: "AUTHOR",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncInspector",
            },
            {
                id: "ncDrawNum",
                elementType: "input",
                displayLabelID: "DRAWING_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncDrawNum",
                ngChangeEventName: "dataModified",
            },
            {
                id: "ncDateCreat",
                elementType: "date",
                displayLabelID: "DATE_CREATED",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncDateCreat",
            },
            {
                id: "ncDrawRev",
                elementType: "input",
                displayLabelID: "DRAWING_REVISION",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncDrawRev",
                ngChangeEventName: "dataModified",
            },
            {
                id: "mslLevel",
                elementType: "input",
                displayLabelID: "MOISTURE",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "mslLevel",
            },
            {
                id: "ncReferenceDoc",
                elementType: "input",
                displayLabelID: "REFERENCE_DOC",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "ncReferenceDoc",
                ngChangeEventName: "dataModified",
            },
            {
                id: "ncModelNumber",
                elementType: "input",
                displayLabelID: "NC_MODEL_NUMBER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncModelNumber",
            },
            {
                id: "ncPartCriticality",
                elementType: "input",
                displayLabelID: "PART_CRITICALITY",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: true,
                dataSourceName: "ncRecord",
                bindValue: "ncPartCriticality",
            },
            {
                id: "manufacturer",
                elementType: "input",
                displayLabelID: "MANUFACTURER",
                isVisible: true,
                drawRedBorder: false,
                isReadOnly: false,
                dataSourceName: "ncRecord",
                bindValue: "manufacturer",
                ngChangeEventName: "dataModified",
            }
        ];
    }

    loadNcIdentificationData() {
        this.bindDataToScreen();
        if(this.ncRecord && this.ncRecord.ncsn >0){
            super.lockNc(this.ncRecord.ncsn);
        }
    }

     /** bindDataToScreen binds the NC information to the UI: Fields, grids and the NC Objective attachment bar. */
    bindDataToScreen() {
        this.ncRecord = this.ncIdentificationData.ncRecord? this.ncIdentificationData.ncRecord : this.ncRecord;
        this.populateCodes();
        // getDefaultContacts
        if(this.userData.restrictSupplier) {
            this.ncRecord.businessUnit = this.userData.businessUnit;
            this.getDefaultContacts();
        }
        if(this.isNcCreating){
            this.ncRecord.ncInspector = this.userData.loginId;
            this.ncRecord.ncDateCreat = this.getCurrentDate();
            this.ncRecord.customerNumber = this.userData.restrictCustomer;
        }
        this.formatDate();
        this.loadUILayout();
        if(this.ncType.lockPoFld == 'F' && this.isNcCreating == true){
            this.ncRecord.releaseNum = 0;
        }
    }

       /** Convert all string date into javascript object to display in UI*/
    formatDate(){
        this.ncRecord.ncDateCreat = this.ncRecord.ncDateCreat? this.frmtDateToDate(this.ncRecord.ncDateCreat) : null;
    }

    populateCodes(lookUpArrayIsReady){
        this.ncRecord.supplierList = [];
        if(this.userData.suppliers){
            for(var i=0; i < this.userData.suppliers.length; i++){
                this.ncRecord.supplierList.push(this.userData.suppliers[i]);
            }
            if(lookUpArrayIsReady){
                //Auto select the supplier if there is only one to select and then lock the field
                if(this.ncRecord.supplierList.length == 1 && !this.ncRecord.ncSupplier){
                    this.ncRecord.ncSupplier = this.ncRecord.supplierList[0];
                    this.lookUpUIElementById["ncSupplier"].isReadOnly = true;
                }else if(!this.ncRecord.ncSupplier){
                    //Auto select default supplier if there is multiple available in list
                    if(this.ncRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1){
                        this.ncRecord.ncSupplier = this.userData.restrictSupplier;
                    }
                }
            }
        }
        this.updateSiteCode(lookUpArrayIsReady);
    }

    getCurrentDate(){
        let currentDate = new Date();
        return currentDate;
    }

    lookUpPO() {
        console.log('ngblur');

        if ((!this.isNcCreating && !this.isNcUpdating) || event.relatedTarget == null || (["ncPo", "ncLn", "releaseNum", "cancel"].indexOf(event.relatedTarget.id) != -1)) {
            return;
        }

        if(this.ncRecord && this.ncRecord.ncPo && this.ncRecord.ncLn &&  (this.ncRecord.releaseNum || this.ncRecord.releaseNum == 0)){
            let params = {
                businessUnit: this.userData.businessUnit,
                poNumber: (this.ncRecord.ncPo).toUpperCase(),
                poLine: this.ncRecord.ncLn,
                releaseNum: this.ncRecord.releaseNum
            }

            this.ncIdentificationService.validatePO(params)
                .then(data => {
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message] + " " + this.vari[0].PLEASE_ENTER_CORRECT_INFO ;
                        }
                        this.isSaveDisable = true
                        this.ncRecord.ncPn = "";
                        this.ncRecord.ncPnDesc = "";
                        this.ncRecord.mfgPartNumber = "";
                        this.ncRecord.ncCommodity = "";
                        this.ncRecord.ncPnRev = "";
                        this.ncRecord.mslLevel = "";
                        this.ncRecord.ncBuyer = "";
                        this.ncRecord.ncModelNumber = "";
                        this.ncRecord.ncPartCriticality = "";

                        angular.element('#warningMess').modal('show');
                        this.isTraceByNoneDisabled = false;
                        this.isTraceByLotDateHeatDisabled = false;
                        this.isTraceBySerialDisabled = false;
                        this.isTraceByNone = true;
                        this.isTraceByLotDateHeat = false;
                        this.isTraceBySerial = false
                        // $("#releaseNum").focus();
                        this.ncRecord.ncSupplier = "";
                        this.ncRecord.siteCode = "";
                        this.lookUpUIElementById["ncSupplier"].isReadOnly = this.ncType.lockSupplierFld === 'T'? true : false;;
                        this.lookUpUIElementById["siteCode"].isReadOnly =  this.lookUpUIElementById["ncSupplier"].isReadOnly == true? true : false;

                    } else {
                        this.isSaveDisable = false;
                        this.ncRecord.ncPn = data.partNumber;
                        this.ncRecord.ncPnDesc = data.partDesc;
                        this.ncRecord.mfgPartNumber = data.mfgPartNumber;
                        this.ncRecord.ncCommodity = data.commRefNum;
                        this.ncRecord.ncPnRev = data.partRevision;
                        this.ncRecord.mslLevel = data.mslLevel;
                        this.ncRecord.ncBuyer = data.partBuyer;
                        this.ncRecord.ncModelNumber = data.modelNumber;
                        this.ncRecord.ncPartCriticality = data.partCriticalityCode;

                        this.isTraceByLotDateHeatDisabled = (data.traceByLotCode == "T" || data.traceByHeatCode == "T" || data.traceByDateCode == "T")? true : false;
                        this.isTraceBySerialDisabled = (data.traceBySerialNumber == "T")? true:false;
                        if(this.isTraceByLotDateHeatDisabled || this.isTraceBySerialDisabled){
                            this.isTraceByNoneDisabled = true
                        }

                        this.ncRecord.ncSupplier = data.supplier;
                        this.ncRecord.siteCode = data.siteCode;
                        this.updateSiteCode();
                        this.lookUpUIElementById["ncSupplier"].isReadOnly = this.lookUpUIElementById["ncSupplier"].isVisible == true? true : this.lookUpUIElementById["ncSupplier"].isReadOnly;
                        this.lookUpUIElementById["siteCode"].isReadOnly =  this.lookUpUIElementById["siteCode"].isVisible == true? true : this.lookUpUIElementById["siteCode"].isReadOnly;
                    }
                });
        }
        // else{
        //     this.warningMessage = this.vari[0].PLEASE_ENTER_CORRECT_INFO ;
        //     angular.element('#warningMess').modal('show');
        //     // $("#releaseNum").focus();
        // }
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show")
        openZoomMemoForm(this);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        let ncType = this.ncType.typeCode

        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let quantityView = this.getViewWithoutDataSources(this.quantityView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {criticalView: criticalView, quantityView: quantityView, standardView: standardView, adminDrawerView: adminDrawerView};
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

    loadTraceByLotGrid(){
        this.traceByLotGridConfig = this.getTraceByLotGridConfig();
        this.traceByLotGridData = [];
        if(this.isTraceBySerial){
            for(let i=0;i< this.traceBySerialGridData.length; i++){
                let element = {
                    serialNumber:this.traceBySerialGridData[i].serialNumber,
                    lotCode: null,
                    dateCode: null,
                    heatCode: null,
                    quantity: 1
                }
                this.traceByLotGridData.push(element);
            }
        }
    }

    getTraceByLotGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
            gridConfig['columns'] = this.ncIdentificationService.getTraceByLotGridColumns(this.vari[0],this.isTraceBySerial);
            gridConfig['editing'] =  {
                mode: 'cell'
            }
            gridConfig['bindingOptions'] =  {
                dataSource: 'vm.results',
                'editing.allowUpdating': 'vm.gridcanedit',
                'editing.allowDeleting': 'vm.gridcanedit',
                'editing.allowAdding': 'vm.gridcanedit',
            }
            gridConfig['onContentReady'] = (e) => {
                $log.info('onContentReady', e);
            }
            gridConfig['onEditingStart'] = (e) => {
                $log.info('onEditingStart', e);
                let currentRow = gridGetRowIndexByKey(this.traceByLotGridContainer, e.key);
                if(this.selectedRowIndex !== currentRow){
                    gridSelectRows(this.traceByLotGridContainer, e.key, false);
                }
            }
            gridConfig['onSelectionChanged'] = (e) => {
                $log.info('onSelectionChanged', e);
                //On grid data update this event is getting fired with null selected data
                if(e.selectedRowsData.length > 0){
                    let currentRow = gridGetRowIndexByKey(this.traceByLotGridContainer, e.selectedRowsData[0]);
                    if(this.selectedRowIndex !== currentRow){
                        gridSaveEditData(this.traceByLotGridContainer);
                        // this.saveTaskPlans(true);
                        // this.updateMemoText(e.selectedRowsData[0]);
                        // this.capaAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpTaskPlan;
                        // this.followUpAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpFollowup;
                        this.selectedRowIndex = gridGetRowIndexByKey(this.traceByLotGridContainer, e.selectedRowsData[0]);
                    }
                }
                if(e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0){
                    e.component.selectRowsByIndexes(this.selectedRowIndex);
                }
            }
            gridConfig['onRowClick'] = (e) => {
                $log.info('onRowClick', e);
            }
            gridConfig['onRowRemoving'] = (e) => {
                $log.info('onRowRemoving', e);
            }
            gridConfig['onInitNewRow'] = (e) => {
                $log.info('onInitNewRow', e);
            }
            gridConfig['onRowUpdating'] =(e) => {
                $log.info('onRowUpdating');
            }


            return gridConfig;
    }

    loadTraceBySerialGrid(){
        this.traceBySerialGridConfig = this.getTraceBySerialGridConfig();
        this.traceBySerialGridData = [];
    }

    getTraceBySerialGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
            gridConfig['columns'] = this.ncIdentificationService.getTraceBySerialGridColumns(this.vari[0]);
            gridConfig['editing'] =  {
                mode: 'cell'
            }
            gridConfig['bindingOptions'] =  {
                dataSource: 'vm.results',
                'editing.allowUpdating': 'vm.gridcanedit',
                'editing.allowDeleting': 'vm.gridcanedit',
                'editing.allowAdding': 'vm.gridcanedit',
            }
            gridConfig['onContentReady'] = (e) => {
                $log.info('onContentReady', e);
                // var dataGrid = getGridInstance(this.caTaskPlanGridContainer);
                // var keys = dataGrid.getSelectedRowKeys();
                // if(keys.length == 0){
                //     e.component.selectRowsByIndexes(0);
                //     this.caRowData = e.component.getSelectedRowsData(0)[0];
                //     // if(this.caRowData){
                //     //     let defer = this.getCA(this.caRowData);
                //     //     defer.then(data => {
                //     //         if (!data.message) {
                //     //             this.domain.setDomainData(data);
                //     //             let rowData = data.caResults;
                //     //             super.setHeaderInfo(rowData.revision, rowData.caStatus, rowData.whoModified, rowData.dateModified, rowData.caWhoResp, rowData.businessUnit, rowData.canumber);

                //     //         }
                //     //     });
                //     // }
                // }
            }
            gridConfig['onEditingStart'] = (e) => {
                $log.info('onEditingStart', e);
                let currentRow = gridGetRowIndexByKey(this.traceBySerialGridContainer, e.key);
                if(this.selectedRowIndex !== currentRow){
                    gridSelectRows(this.traceBySerialGridContainer, e.key, false);
                }
            }
            gridConfig['onSelectionChanged'] = (e) => {
                $log.info('onSelectionChanged', e);
                //On grid data update this event is getting fired with null selected data
                if(e.selectedRowsData.length > 0){
                    let currentRow = gridGetRowIndexByKey(this.traceBySerialGridContainer, e.selectedRowsData[0]);
                    if(this.selectedRowIndex !== currentRow){
                        gridSaveEditData(this.traceBySerialGridContainer);
                        // this.saveTaskPlans(true);
                        // this.updateMemoText(e.selectedRowsData[0]);
                        // this.capaAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpTaskPlan;
                        // this.followUpAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpFollowup;
                        this.selectedRowIndex = gridGetRowIndexByKey(this.traceBySerialGridContainer, e.selectedRowsData[0]);
                    }
                }
                if(e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0){
                    e.component.selectRowsByIndexes(this.selectedRowIndex);
                }
            }
            gridConfig['onRowClick'] = (e) => {
                $log.info('onRowClick', e);
                // let defer = this.getCA(e.data);
                // defer.then(data => {
                //     $log.info('Received Selected Row Data: ', data);
                //     if (data.message) {
                //         this.$state.go('error', { data: data.message });
                //     }else{
                //         if(data){
                //             this.domain.setDomainData(data);
                //             this.navigateToIdentificationTab(data.caResults);
                //         }
                //     }
                // });
            }
            return gridConfig;
    }

    populateNcSerialMaster(gridData){
        for(let i =0;i<gridData.length;i++){
            let element = {
                businessUnit: this.userData.businessUnit,
                transactSn: 0,
                serialNumber: gridData[i].serialNumber? gridData[i].serialNumber : null,
                dateCode: gridData[i].dateCode ? gridData[i].dateCode : null,
                heatCode: gridData[i].heatCode ? gridData[i].heatCode : null,
                lotCode: gridData[i].lotCode ? gridData[i].lotCode : null,
                quantity: gridData[i].quantity?gridData[i].quantity:1,
                modLinkTransactSn: null,
                modLinkFrom: null
            }
            this.serialMasterList.push(element);
        }
    }

    defaultAll(){
        if(this.traceByLotGridData && this.traceByLotGridData.length > 0){
            for(let i=0;i<this.traceByLotGridData.length;i++){
                this.traceByLotGridData[i].dateCode = this.defaultDateCode;
                this.traceByLotGridData[i].heatCode = this.defaultHeatCode;
                this.traceByLotGridData[i].lotCode = this.defaultLotCode;
            }
        }
    }

    warningClickOk(){
        if (this.isNcCreating || this.isNcUpdating) {
            if(this.warningMessage.includes(this.vari[0].PLEASE_ENTER_CORRECT_INFO)){
                setTimeout(function() { $("#ncPo").focus(); }, 100);
            }
        }
    }

    updateSiteCode(lookUpArrayIsReady){
        if(this.userData.restrictSupplier){
            this.ncRecord.siteCodeList = [];
            let ncSupplier =  this.ncRecord.ncSupplier;
            for (var i in this.userData.supplierSiteCodeMap[ncSupplier]) {
                this.ncRecord.siteCodeList.push(this.userData.supplierSiteCodeMap[ncSupplier][i]);
            }
            if(lookUpArrayIsReady){
                //Auto select the supplier if there is only one to select and then lock the field
                if(this.ncRecord.supplierList.length == 1 && this.ncRecord.siteCodeList.length == 1){
                    this.ncRecord.siteCode = this.ncRecord.siteCodeList[0];
                    this.lookUpUIElementById["siteCode"].isReadOnly = true;
                }else{
                    //Auto select default site code if there is multiple available in list
                    if(this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && this.ncRecord.siteCodeList.indexOf(this.userData.restrictSupplierSite) > -1){
                        this.ncRecord.siteCode  = this.userData.restrictSupplierSite;
                    }
                }
            }
            //Clear the sitecode on supplier number change
            if(this.ncRecord.siteCodeList && this.ncRecord.siteCode && this.ncRecord.siteCodeList.indexOf(this.ncRecord.siteCode) < 0){
                this.ncRecord.siteCode = "";
            }
        }
        else{
            this.validateSupplierAndGetSiteCodes()
        }
    }

    validateSupplierAndGetSiteCodes(){
        if(this.ncRecord && this.ncRecord.ncSupplier){
            let params ={
                businessUnit: this.userData.businessUnit,
                supplier: this.ncRecord.ncSupplier
            }
            this.ncIdentificationService.validateSupplier(params).then(data=>{
                this.ncRecord.siteCodeList = data.siteCodeList;
                if(this.ncRecord.siteCodeList && this.ncRecord.siteCode && this.ncRecord.siteCodeList.indexOf(this.ncRecord.siteCode) < 0){
                    this.ncRecord.siteCode = "";
                }
            })
        }

    }

    openNcSupplierFindForm(){
        if(this.isNcViewOnly != true){
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }
    }

    supplierFindFormGridClickOK(supplierRowData){
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        this.ncRecord.ncSupplier = supplierRowData.supplierNumber
    }

    changeState(){
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if(this.goingToStateWithoutSaving){
            this.$state.go(this.goingToStateWithoutSaving, {});
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (this.ncRecord) {
            switch(eventType) {
                case "stateChange":
                    if(event){
                        //Need to show warning when user wants to navigate to different screen without creating a NC
                        if(!this.isFromNcUIConfig && !this.ncRecord.ncsn && !this.continueWithoutSaving){
                            this.goingToStateWithoutSaving = super.getGoingToState();
                            event.preventDefault();
                            doLogout = false;
                            this.warningMessage = this.vari[0].WARN_ON_NAVIGATION
                            angular.element('#warnOnUnSavedData').modal('show');
                            break;
                        }
                    }
                    super.cleanup();
                    $log.info("goingtostate=", super.getGoingToState());
                    // this.saveData();
                    if ((!super.getGoingToState().includes("app.nonconformance") || super.getGoingToState().includes("app.nonconformance.nclist")) && this.ncRecord && this.ncRecord.ncsn >0) {
                        super.unlockNc(this.ncRecord.ncsn);
                    }
                    doLogout = false;
                    break;
                case "tip:download":
                    doLogout = false;
                    break;
                case "unloadHandler":
                case "tip:logout":
                    $log.info("unloadHandler");
                    super.cleanup();
                    if(this.ncRecord && this.ncRecord.ncsn >0){
                        this.saveNcDataToDb(true);
                        super.unlockNc(this.ncRecord.ncsn);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    // Part Number tab

    insertPartNumber(){
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this, true);

    }

    partNumberFindFormGridClickOK(selectedRow){
        angular.element('#partNumberQuery').modal('hide');
        this.ncRecord.ncPn = selectedRow[0].partNumber;
    }

    // PO Number tab

    insertPoNumber(){
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this, true);

    }

    poNumberFindFormGridClickOK(selectedRow){
        angular.element('#poNumberQuery').modal('hide');
        this.ncRecord.ncPo = selectedRow[0].poNumber;
    }

    changeSelectedRow(){
        this.loadData();
    }

}

export default NcIdentificationController;
