'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class ncCauseCorrectiveActionController extends NonconformanceController {
    constructor(ncCauseCorrectiveActionService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ncCauseCorrectiveAction', dataService, nonconformancedomain,ncCauseCorrectiveActionService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.stateName = $state.current.name;
        this.name = 'ncCauseCorrectiveAction';
        this.siState =this.domain.getSiStateData();
        this.processClick = false;
        this.ncCaCoService = ncCauseCorrectiveActionService;
        this.lookUp = {};
        this.fromState = this.$state.previousState.url;
        if (this.fromState == "/nclist") {
            this.directLoad = true;
            this.loadData(this);
        }

        this.parentScope = $scope.$parent.$parent.vm;
        this.loginIdContainer = 'loginIdContainer';
        this.scope = {};
        this.location = $location;
        this.scope = {};
        this.ncLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';
        this.isNcViewOnly = false;
        this.isFromNcUIConfig = false;
        this.defaultContacts = [];
        this.internalUser = (this.userData.restrictSupplier == null? true:false);
        if (!this.directLoad) {
            this.ncIdentificationData = this.domain.getNcData();
            this.ncRecord = this.ncIdentificationData.ncRecord;
            if (this.userData.restrictSupplier) {
                this.getDefaultContacts();
            }
            this.ncPwadmin = this.ncIdentificationData.ncPwadminObject
            this.ncType = this.ncIdentificationData.ncTypeObject ? this.ncIdentificationData.ncTypeObject : this.domain.getNcType();
            if ((this.ncRecord && this.ncRecord.ncsn) || this.domain.getIsStateFromNcUIConfig() == true) {
                this.activate();
            }

            if (!this.directLoad) {
                this.ncIdentificationData = this.domain.getNcData();
                this.ncRecord = this.ncIdentificationData.ncRecord;
                if (this.userData.restrictSupplier) {
                    this.getDefaultContacts();
                }
                this.ncPwadmin = this.ncIdentificationData.ncPwadminObject
                this.ncType = this.ncIdentificationData.ncTypeObject ? this.ncIdentificationData.ncTypeObject : this.domain.getNcType();
                if ((this.ncRecord && this.ncRecord.ncsn) || this.domain.getIsStateFromNcUIConfig() == true) {
                    this.activate();
                }
                else {
                    this.warningMessage = this.vari[0].SAVE_IDENTIFICATION_FIRST
                    angular.element('#warningMess').modal('show');
                }
            }

            $scope.$on('tip:logout', (event) => {
                $log.info("ncCauseCorrective tip:logout");
                this.removeOrAddListeners(false);
                var doLogout = this.cleanup("tip:logout");
                if (angular.isUndefined(doLogout)) {
                    doLogout = true;
                }
                if (doLogout) {
                    this.logout(true);
                } else {
                    this.springlogout();
                }
            });

            let self = this;
            $scope.$on('NC_RECORD_CHANGED', function (event, arg) {
                self.$state.go(self.stateName, {}, {reload: self.stateName});
                self.activate();
            });
            $scope.$on('NC_RECORD_SAVE', function(event,arg){
                self.saveData();
            });
        }

        }

        loadData(self) {
            self.getNc(self.domain.getSelectedListRow()).then(data => {
                $log.info("getNc data: " + data);
                self.domain.setNcData(data.data);
                self.ncIdentificationData = self.domain.getNcData();
                self.ncRecord = self.ncIdentificationData.ncRecord;
                if (self.userData.restrictSupplier) {
                    self.getDefaultContacts();
                }
                self.ncPwadmin = self.ncIdentificationData.ncPwadminObject
                self.ncType = self.ncIdentificationData.ncTypeObject ? self.ncIdentificationData.ncTypeObject : self.domain.getNcType();
                self.activate();
                $log.info("loadData");
            });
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
                connectWith: '#NCCauseParentId .tipitem',
                'ui-floating': true,
                stop: (e, ui) => {
                    var logEntry = this.adminDrawerView.map(function (i) {
                        return i.id;
                    }).join(', ');
                }
            }
            this.sortableOptionsGeneralView = {
                connectWith: '#NCCauseParentId .tipitem',
                'ui-floating': true,
                stop: (e, ui) => {
                    var logEntry = this.generalView.map(function (i) {
                        return i.id;
                    }).join(', ');
                }
            }

            if (this.userData.isWebAdmin == false) {
                this.sortableOptionsAdminDrawerView = {
                    disabled: true
                }
                this.sortableOptionsGeneralView = {
                    disabled: true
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
                    bindValue: "ncLetter",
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
                    width: 'col-xs-6 col-sm-3 col-md-3',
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
                {
                    id: "caCode",
                    elementType: "dropdownInputCombo",
                    displayLabelID: "CAUSE_CODE",
                    isVisible: true,
                    isReadOnly: false,
                    dataSourceName: "ncLineItem",
                    width: 'col-xs-6 col-sm-3 col-md-3',
                    dropdownselection: "causeCodeList",
                    bindValue: "caCode",
                    inputBindValue: "causeCodeDescription",
                    ngChangeEventName: "updateCauseCodeDescription",
                    drawRedBorder: false
                },
                {
                    id: "corrCode",
                    elementType: "dropdownInputCombo",
                    displayLabelID: "CORRECTIVE_ACTION",
                    isVisible: true,
                    isReadOnly: false,
                    dataSourceName: "ncLineItem",
                    width: 'col-xs-6 col-sm-3 col-md-3',
                    dropdownselection: "correctCodeList",
                    bindValue: "corrCode",
                    inputBindValue: "correctCodeDescription",
                    ngChangeEventName: "updateCorrectCodeDescription",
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
                    width: 'col-xs-6 col-sm-3 col-md-3',
                    dropdownselection: "subtierSupplierList"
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
                    zoomMemoEventName: "openZoomMemoForm"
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
                    zoomMemoEventName: "openZoomMemoForm"
                },

            ];
        }

        loadNcDomainData() {
            this.bindDataToScreen();
            if(this.ncRecord && this.ncRecord.ncsn >0){
                super.lockNc(this.ncRecord.ncsn);
            }
        }

        //  /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
        bindDataToScreen() {
            this.ncDomainData = this.domain.getNcData();
            // this.caLineItem = this.caDomainData.calineCaCo[0];
            this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, 'A');
            if (!this.objectIsEmpty(this.ncLineItem)) {
                this.scope.currentNumber = 0;
                this.scope.letterHighest = this.getHighestNCLine(this.ncDomainData.nclinesCaCo).ncLetter;
                this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
            }
            this.loadUILayout();
        }

        populateCodes() {
            this.ncLineItem.causeCodeList = [];
            if (this.ncDomainData.ncCauseCodes) {
                for (let i = 0; i < this.ncDomainData.ncCauseCodes.length; i++) {
                    this.ncLineItem.causeCodeList.push(this.ncDomainData.ncCauseCodes[i].causeCode);
                }
            }
            this.ncLineItem.correctCodeList = [];
            if (this.ncDomainData.ncCaCodes) {
                for (let i = 0; i < this.ncDomainData.ncCaCodes.length; i++) {
                    this.ncLineItem.correctCodeList.push(this.ncDomainData.ncCaCodes[i].correctCode);
                }
            }
            this.ncLineItem.subtierSupplierList = [];
            if (this.ncDomainData.subtierSuppliers) {
                this.ncLineItem.subtierSupplierList.push("");
                for (let i = 0; i < this.ncDomainData.subtierSuppliers.length; i++) {
                    this.ncLineItem.subtierSupplierList.push(this.ncDomainData.subtierSuppliers[i]);
                }
            }
        }

        updateCauseCodeDescription(){
            if (this.ncDomainData.ncCauseCodes) {
                for (let i = 0; i < this.ncDomainData.ncCauseCodes.length; i++) {
                    if (this.ncLineItem.caCode == this.ncDomainData.ncCauseCodes[i].causeCode) {
                        this.ncLineItem.causeCodeDescription = this.ncDomainData.ncCauseCodes[i].causeLongDesc;
                    }
                }
            }
        }

        updateCorrectCodeDescription(){
            if (this.ncDomainData.ncCaCodes) {
                for (let i = 0; i < this.ncDomainData.ncCaCodes.length; i++) {
                    if (this.ncLineItem.corrCode == this.ncDomainData.ncCaCodes[i].correctCode) {
                        this.ncLineItem.correctCodeDescription = this.ncDomainData.ncCaCodes[i].correctLongDesc;
                    }
                }
            }
        }

        saveData(cleanup) {
            let ncLineList = angular.copy(this.ncDomainData.nclinesCaCo);
            let params = {
                ncLineCList: ncLineList,
                ncsn: this.ncRecord.ncsn,
                businessUnit: this.userData.businessUnit,
                loginId: this.userData.loginId
            }

            this.domain.clearMemoText();

            if (cleanup) {
                super.saveAndCleanup(params, cleanup);
            } else {
                return this.ncCaCoService.saveCaCoForNc(params)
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
                            this.ncDomainData.nclinesCaCo = data.ncLineCList;
                            this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, this.getLetterFromNumber(this.scope.currentNumber));
                            // this.updateViews();
                            this.resetMemoTextFlags();
                            if(!this.processClick){
                                this.checkFromState();
                            }
                        }
                    });
            }
        }

        checkFromState(){
            if(this.siState == "app.sourceinspection.sourcenccriteriaselect"){
                this.$state.go('app.sourceinspection.sourceresults');
            }
        }

        clickPrevious() {
            $log.info('clickPrevious');
            if (this.scope.currentNumber <= 0) {
                return;
            }
            this.saveData().then(data => {
                this.scope.currentNumber--;
                this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, this.getLetterFromNumber(this.scope.currentNumber));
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
                this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, this.getLetterFromNumber(this.scope.currentNumber));
                this.updateViews();
            });
        }

        clickFirst() {
            $log.info('clickFirst');
            if (this.scope.currentNumber <= 0) {
                return;
            }
            this.scope.currentNumber = 0;
            this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, this.getLetterFromNumber(this.scope.currentNumber));
            this.updateViews();
        }

        clickLast() {
            $log.info('clickLast');
            if (this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter(this.scope.letterHighest)) {
                return;
            }
            this.scope.currentNumber = this.getNumberFromLetter(this.scope.letterHighest);
            this.ncLineItem = this.getNCLine(this.ncDomainData.nclinesCaCo, this.scope.letterHighest);
            this.updateViews();
        }

        clickCancel() {
            $log.info('clickCancel');
            this.ncLineItem = this.ncDomainData.nclinesCaCo[this.scope.currentNumber] = jQuery.extend(true, {}, this.ncLineItemOrig);
            this.updateViews();
        }

        updateViews(){
            $log.info('updateViews');
            this.ncLineItemOrig = jQuery.extend(true, {}, this.ncLineItem);
            // this.formatDate();
            this.populateCodes();
            this.updateCauseCodeDescription();
            this.updateCorrectCodeDescription();
            this.causeAttachSettings.attachmentGrp = this.ncLineItem.attachGrpCause;
            this.correctiveActionAttachSettings.attachmentGrp = this.ncLineItem.attachGrpCa;
            this.resetMemoTextFlags();
            this.loadMemoTextForLetter();
            this.assingViewDataSources(this.generalView, this.adminDrawerView);
        }

        updateMemosTextForLetter() {
            if (this.ncLineItem.isCauseTextRevised == 'T') {
                this.domain.setMemoText(this.ncLineItem.causeMtsn, this.ncLineItem.causeDescription);
            }

            if (this.ncLineItem.isCaTextRevised == 'T') {
                this.domain.setMemoText(this.ncLineItem.correctMtsn, this.ncLineItem.correctiveActionDescription);
            }
        }

        loadMemoTextForLetter() {

            let causeMemoReqDto = {
                moduleType: "NC",
                rStatus: "A",
                mtsn: this.ncLineItem.causeMtsn,
                businessUnit: this.userData.businessUnit
            };

            if (causeMemoReqDto.mtsn != null && causeMemoReqDto.mtsn != 0) {
                let caMemoText = this.domain.getMemoText(causeMemoReqDto.mtsn);

                if (caMemoText != null) {
                    this.ncLineItem.causeDescription = caMemoText;
                } else {
                    this.ncCaCoService.getMemoText(causeMemoReqDto)
                        .then(data => {
                            this.ncLineItem.causeDescription = data.text;
                            this.domain.setMemoText(causeMemoReqDto.mtsn, data.text);
                        });
                }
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
                let coMemoText = this.domain.getMemoText(correctMemoReqDto.mtsn);

                if (coMemoText != null) {
                    this.ncLineItem.correctiveActionDescription = coMemoText;
                } else {
                    this.ncCaCoService.getMemoText(correctMemoReqDto)
                        .then(data => {
                            this.ncLineItem.correctiveActionDescription = data.text;
                            this.domain.setMemoText(correctMemoReqDto.mtsn, data.text);
                        });
                }
            } else {
                this.ncLineItem.correctiveActionDescription = '';
            }
        }

        saveCauseAttachments(attachmentGrp) {
            console.log("saveCauseAttachments");
            this.ncLineItem.attachGrpCause = attachmentGrp;
            this.ncLineItem.isCauseAttachmentRevised = 'T';
        }

        saveCorrectiveActionAttachments(attachmentGrp) {
            console.log("saveCorrectiveActionAttachments");
            this.ncLineItem.attachGrpCa = attachmentGrp;
            this.ncLineItem.isCaAttachmentRevised = 'T';
        }

        updateCauseDescription() {
            console.log("updateCauseDescription");
            this.ncLineItem.isCauseTextRevised = 'T';
        }

        updateCorrectiveActionDescription(){
            console.log("updateCorrectiveActionDescription");
            this.ncLineItem.isCaTextRevised = 'T';
        }

        resetMemoTextFlags() {
            console.log("resetMemoTextFlags");
            if (this.ncDomainData.nclinesCaCo) {
                for (let i = 0; i < this.ncDomainData.nclinesCaCo.length; i++) {
                    this.ncDomainData.nclinesCaCo[i].isCauseTextRevised = 'F';
                    this.ncDomainData.nclinesCaCo[i].isCaTextRevised = 'F';
                    this.ncDomainData.nclinesCaCo[i].isCauseAttachmentRevised = 'F';
                    this.ncDomainData.nclinesCaCo[i].isCaAttachmentRevised = 'F';
                }
            }
        }

        setScreenViewOnly() {
            this.isNcViewOnly = true;
            this.causeAttachSettings.isViewOnly = true;
            this.correctiveActionAttachSettings.isViewOnly = true;
            let combinedArrayOfAllSection = [this.generalView, this.adminDrawerView];
            super.setScreenViewOnly(combinedArrayOfAllSection);
        }

        isNullOrEmpty(field){
            if (field == '' || field == null || field == 0) {
                return true
            }
            return false
        }

        process() {
            this.processClick = true;
            this.saveData().then(data => {
                if (this.validateNcLinesCaCo()) {
                    this.processToNextNcStatus();
                }
            })
        }

        validateNcLinesCaCo() {
            this.warningMessage = '';
            for (let i = 0; i < this.ncDomainData.nclinesCaCo.length; i++) {
                if (this.lookUpUIElementById["caCode"].isRequired && this.isNullOrEmpty(this.ncDomainData.nclinesCaCo[i].caCode)) {
                    this.warningMessage = this.vari[0].CAUSE_CODE_REQUIRED + ": " + this.ncDomainData.nclinesCaCo[i].ncLetter;
                    this.lookUpUIElementById["caCode"].drawRedBorder = true;
                    angular.element('#warningMess').modal('show');
                    return false;
                }
                if (this.lookUpUIElementById["corrCode"].isRequired && this.isNullOrEmpty(this.ncDomainData.nclinesCaCo[i].corrCode)) {
                    this.warningMessage = this.vari[0].CORRECTIVE_ACTION_REQUIRED + ": " + this.ncDomainData.nclinesCaCo[i].ncLetter;
                    this.lookUpUIElementById["corrCode"].drawRedBorder = true;
                    angular.element('#warningMess').modal('show');
                    return false;
                }
                if (this.lookUpUIElementById["subtierSupplier"].isVisible && this.isNullOrEmpty(this.ncDomainData.nclinesCaCo[i].subtierSupplier) && this.ncType.subtierSupplierValidate == 'V') {
                    this.warningMessage = this.vari[0].ENTER_SUBTIER_SUPPLIER_REQUIRED + ": " + this.ncDomainData.nclinesCaCo[i].ncLetter;
                    this.lookUpUIElementById["subtierSupplier"].drawRedBorder = true;
                    angular.element('#warningMess').modal('show');
                    return false;
                }
            }
            return true;

        }

        processToNextNcStatus(){
            let params = {
                ncsn: this.ncRecord.ncsn,
                businessUnit: this.userData.businessUnit,
                enableApprovalByLocateCode: this.ncType.enableApprovalRelation == 'T' ? true : false,
                isCreateApprovalGroup: false,
                loginId: this.userData.loginId
            }
            this.ncCaCoService.getNextStatusAssignTo(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    if (data.approvalGroup && data.approvalGroup.length > 0) {
                        this.nextStatusAssignee = data.approvalGroup;
                        if (this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase()) {
                            this.ncRecord.ncWhoResp = this.nextStatusAssignee;
                            this.processToNextStatus();
                        } else {
                            params = {
                                businessUnit: this.userData.businessUnit,
                                approvalGroup: this.nextStatusAssignee
                            };
                            this.ncCaCoService.getApprovalData(params).
                                then(data => {
                                    if (data.message) {
                                        this.warningMessage = data.message;
                                        angular.element('#warningMess').modal('show');
                                    }
                                    else {
                                        this.loginIdGridData = data.loginIdList;
                                        if (this.loginIdGridData && this.loginIdGridData.length > 0) {
                                            this.loginIdGridConfig = this.getLoginIdGridConfig();
                                            angular.element('#loginIdModal').modal('show');
                                        }
                                        else {
                                            this.ncRecord.ncWhoResp = data.approvalGroup
                                            this.processToNextStatus();
                                        }
                                    }
                                })
                        }
                    }
                    else {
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
                enableApprovalByLocateCode: this.ncType.enableApprovalRelation == 'T' ? true : false,
                loginId: this.userData.loginId,
                ncWhoResp: this.ncRecord.ncWhoResp
            }
            this.ncCaCoService.processToNextNcStatus(params)
                .then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                        angular.element('#warningMess').modal('show');
                    }
                    else {
                        if(data.isCreateApprovalGroup){
                            this.isCreateApprovalGroup = data.isCreateApprovalGroup;
                            openPersonApprovalGroupModal(this,"NC_APPROVALS");
                        }else{
                            let reqParams = {
                                ncnumber: data.ncRecord.ncnumber,
                                loginId: this.userData.loginId,
                                businessUnit: this.userData.businessUnit,
                                ncsn: data.ncRecord.ncsn,
                                siteCode: data.ncRecord.siteCode,
                                supplierNumber: data.ncRecord.ncSupplier,
                                securityGroups: this.userData.securityGroups
                            }
                            this.ncCaCoService.getNcRecord(reqParams).
                                then(ncData => {
                                    if (ncData.message) {

                                    } else {
                                        this.domain.setNcData(ncData);
                                        this.ncRecord = ncData.ncRecord;
                                        super.setHeaderInfo(this.ncRecord, this.parentScope);
                                        // this.eraseRedBorders();
                                        // Based on NC status change the state
                                        this.changeState();
                                    }
                                })
                        }
                    }
                });
        }

        changeState(){
            if (this.ncRecord.ncStatus == 'WPD') {
                // this.$state.go('app.nonconformance.ncdiscrepancy');
                super.navigateToPage('ncdiscrepancy');
            }
            else if (this.ncRecord.ncStatus == 'WD') {
                // this.$state.go('app.nonconformance.ncdisposition');
                super.navigateToPage('ncdisposition');
            }
            else if (this.ncRecord.ncStatus == 'WA') {
                // this.$state.go('app.nonconformance.ncapprovals');
                super.navigateToPage('ncapprovals');
            }
            else if (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS') {
                // this.$state.go('app.nonconformance.ncclosure');
                super.navigateToPage('ncclosure');
            }
        }


        // /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
        loadUILayout(){
            let ncType = this.ncType.typeCode
            let params = {
                loginId: this.userData.loginId,
                screenName: this.name,
                typeCode: ncType,
                businessUnit: this.userData.businessUnit
            }
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = uiLayoutObj.adminDrawerView;
                        }
                        if (uiLayoutObj.generalView) {
                            this.generalView = uiLayoutObj.generalView;
                        }
                    } else {
                        this.defaultUiFields();
                    }
                }
                else {
                    this.defaultUiFields();
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + ncType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assingViewDataSources(this.generalView, this.adminDrawerView);
                let combinedArrayOfAllSection = [this.generalView, this.adminDrawerView];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                super.setHeaderInfo(this.ncRecord, this.parentScope);
                if (this.domain.getIsStateFromNcUIConfig() == true) {
                    // this.setScreenViewOnly();
                    this.isNcViewOnly = true;
                    this.isFromNcUIConfig = true;
                    this.scope.letterHighest = '';
                }
                else if (!this.userData.restrictSupplier) {
                    if (this.ncRecord && this.ncRecord.ncStatus) {
                        if ((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType == "V") || this.ncRecord.ncStatus != 'WCA' || this.ncIdentificationData.recordAlreadyLocked == true) {
                            this.setScreenViewOnly();
                        }
                    }
                    else {
                        this.setScreenViewOnly();
                    }
                }
                else if (this.userData.restrictSupplier) {
                    if (this.ncRecord && this.ncRecord.ncStatus) {
                        // TODO: Need to add after TUG
                        // if(!this.userData.menuAccessMap.PStsCauseCorrect349 && this.userData.isWebAdmin != true){
                        //     this.$state.go('error', { data: "User do not have access to the screen : Cause/Corrective Action (WCA)" });
                        // }
                        // else if((this.userData.menuAccessMap.PStsCauseCorrect349.accessType == "V" && this.userData.isWebAdmin != true) || this.ncRecord.ncStatus != 'WCA'){
                        //     this.setScreenViewOnly();
                        // }
                        if ((this.userData.menuAccessMap.PSfrmNcProcess65 && this.userData.menuAccessMap.PSfrmNcProcess65.accessType == "V") || this.ncRecord.ncStatus != 'WCA' || this.ncIdentificationData.recordAlreadyLocked == true || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.ncRecord.ncWhoResp, this.enums.MODULE_NAME.NC)) {
                            this.setScreenViewOnly();
                        }
                    }
                    else {
                        this.setScreenViewOnly();
                    }

                } else {
                    this.setScreenViewOnly();
                }

                this.showHideFieldsBasedOnNcType();
                this.drawAsterisks();
                this.updateViews();
            });
        }

        showHideFieldsBasedOnNcType(){
            if (this.ncType) {
                this.lookUpUIElementById["subtierSupplier"].isVisible = true;
                if (this.ncType.subtierSupplierValidate == 'D') {
                    this.lookUpUIElementById["subtierSupplier"].isVisible = false;
                }
            }
        }

        drawAsterisks(){
            if (this.ncType) {
                this.lookUpUIElementById["caCode"].isRequired = false;
                if (this.ncType.fillCcWca == "T") {
                    this.lookUpUIElementById["caCode"].isRequired = true;
                }
                this.lookUpUIElementById["corrCode"].isRequired = false;
                if (this.ncType.fillCaWca == "T") {
                    this.lookUpUIElementById["corrCode"].isRequired = true;
                }
            }
        }

        /** Save UI layout configuration into the database */
        saveConfiguration() {
            let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
            let generalView = this.getViewWithoutDataSources(this.generalView);

            let uiLayout = { adminDrawerView: adminDrawerView, generalView: generalView };
            let uiLayoutString = angular.toJson(uiLayout);  //Angular toJson strips out any $$ properties.

            let params = {
                loginId: this.userData.loginId,
                screenName: this.name,
                typeCode: this.ncType.typeCode,
                businessUnit: this.userData.businessUnit,
                layoutObject: uiLayoutString
            }
            $log.info("UI Layout save obj:", params);
            super.saveUILayout(params).then(result => {
                if (result.message) {
                    this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                    angular.element('#warningMess').modal('show');
                }
            });
        }

        openTaskPlanning() {
            let params = {
                currentLetter: this.ncLineItem.ncLetter,
                fromState: this.$state.current.name
            }
            // this.$state.go('app.nonconformance.nctaskplan', params);
            super.navigateToPage('nctaskplan', params);
        }

        getDefaultContacts() {
            if(this.ncRecord){
                let params = {
                    "supplier": this.ncRecord.ncSupplier,
                    "siteCode": this.isNullOrEmpty(this.ncRecord.siteCode) ? 'N/A' : this.ncRecord.siteCode,
                    "businessUnit": this.ncRecord.businessUnit
                }
                this.dataService.getSupplierDefaultContacts(params).then(data => {
                    if (data.data.message) {
                        this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP
                        angular.element('#warningMess').modal('show');
                    } else {
                        if (data.data.contactList.length > 0) {
                            this.defaultContacts[0] = data.data.contactList[0];
                            if (data.data.contactList[1]) {
                                this.defaultContacts[1] = data.data.contactList[1];
                            }
                        }
                    }
                });
            }
        }

        reassignNcPrompt(){
            if (!this.isNullOrEmpty(this.ncRecord.ncsn)) {
                if (this.userData.restrictSupplier && this.defaultContacts.length == 0) {
                    this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
                    angular.element('#warningMess').modal('show');
                } else {
                    angular.element('#reassignModel').modal('show');
                    openReassignModal(this.ncType, this, "NC");
                }
            }
            else {
                this.warningMessage = this.vari[0].SAVE_NC_FIRST
                angular.element('#warningMess').modal('show');
            }
        }

        reassignNc(newWhoResp){
            if (!this.isNullOrEmpty(this.ncRecord.ncsn)) {
                let params = {
                    businessUnit: this.userData.businessUnit,
                    supplierNumber: this.ncRecord.ncSupplier,
                    ncsn: this.ncRecord.ncsn,
                    reassignComntText: this.reassignComntText ? this.reassignComntText : null,
                    newNcWhoResp: newWhoResp,
                    isSupplier: this.userData.restrictSupplier ? true : false
                }
                this.dataService.reassignNc(params).then(data => {
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#warningMess').modal('show');
                    }
                    else {
                        this.updateNcRecordFieldAfterReassign(data.data.ncRecord);
                        this.warningMessage = this.vari[0].NC_REASSIGNED_TO + " " + data.data.ncRecord.ncWhoResp;
                        angular.element('#warningMess').modal('show');
                    }
                });
            }
            else {
                this.warningMessage = this.vari[0].SAVE_NC_FIRST
                angular.element('#warningMess').modal('show');
            }
        }

        updateNcRecordFieldAfterReassign(ncRecord){
            this.ncRecord.whoModified = ncRecord.whoModified,
                this.ncRecord.dateModified = ncRecord.dateModified,
                this.ncRecord.revision = ncRecord.revision,
                this.ncRecord.nextEscDate = ncRecord.nextEscDate,
                this.ncRecord.lastEscLoginId = ncRecord.lastEscLoginId,
                this.ncRecord.ncWhoResp = ncRecord.ncWhoResp,
                this.ncRecord.nonconformPk = ncRecord.nonconformPk
            super.setHeaderInfo(this.ncRecord, this.parentScope);
        }

        getLoginIdGridConfig() {
            let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
            gridConfig['columns'] = this.ncCaCoService.getLoginIdGridColumns(this.vari[0]);
            gridConfig['columnAutoWidth'] = true;
            gridConfig['wordWrapEnabled'] = true;
            gridConfig['onContentReady'] = (e) => {
                $log.info('onContentReady', e);
                let dataGrid = getGridInstance(this.loginIdContainer);
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                    this.setData(e.component.getSelectedRowsData(0)[0]);
                }
                else {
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
            if (data) {
                this.assignToTemp = data.loginid;
            }
        }

        // /** Convert all string date into javascript object to display in UI*/
        // formatDate(){
        //     this.caLineItem.actionDueDate = this.caLineItem.actionDueDate? this.frmtDateToDate(this.caLineItem.actionDueDate) : null;
        // }

        cleanup(eventType, event) {
            $log.info("cleanup eventType =" + eventType);
            var doLogout = true;
            if (this.ncRecord) {
                switch (eventType) {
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
                        if (this.causeAttachSettings.viewingDoc || this.correctiveActionAttachSettings.viewingDoc) {
                            this.causeAttachSettings.viewingDoc = false;
                            this.correctiveActionAttachSettings.viewingDoc = false;
                            doLogout = false;
                        }
                        break;
                    case "unloadHandler":
                    case "tip:logout":
                        super.cleanup();
                        if (this.ncRecord && this.ncRecord.ncsn > 0) {
                            this.saveData(true);
                            super.unlockNc(this.ncRecord.ncsn);
                        }
                        doLogout = false;
                        break;
                }
            }
            return doLogout;
        }

    /**Used when WD status is disabled and while processing from WCA to WA */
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
                        this.ncRecord = data.ncRecord;
                        this.ncIdentificationData.ncRecord = data.ncRecord;
                        super.setHeaderInfo(this.ncRecord, this.parentScope);
                        // this.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
                        super.navigateToPage('ncapprovals', {}, true);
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



export default ncCauseCorrectiveActionController;
