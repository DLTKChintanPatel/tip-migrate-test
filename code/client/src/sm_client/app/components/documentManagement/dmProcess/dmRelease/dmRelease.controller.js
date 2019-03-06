// LINT_TAG C0A57B4687AEEFD2B023E35522331185D57AF1018FC099E199B96CC2E75E8F25
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance } from '../../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openZoomMemoForm } from '../../../common/zoomMemoForm/zoomMemoForm.controller';
import { openCorrectiveActionFindForm } from '../../../common/correctiveActionFindForm/correctiveActionFindForm.controller';

class dmReleaseController extends dmProcessController {
    constructor(dmReleaseService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super('dmRelease',dmReleaseService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout);
        this.stateName = $state.current.name;
        this.$stateParams = $stateParams;
        this.domain = dmprocessdomain;
        this.saveDataDisable = false;
        this.ncScope = $scope;
        this.disObsoleteBtn(false);
        this.dmReleaseService = dmReleaseService;
        // if (this.domain.getSiStateData()) {
        //     this.siState = this.domain.getSiStateData();
        // } else {
        //     this.siState = this.$state.previousState.name;
        // }

        this.lookUp = {};
        this.todayDate = new Date();
        this.standardDispoGridContainer = 'standardDispoGridContainer';
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.loginIdContainer = 'loginIdContainer';
        this.parentScope = $scope.$parent.$parent.vm;
        this.serialAssignGridData = [];
        this.location = $location;
        this.scope = {};
        this.ncLineItem = {};
        this.scope.currentNumber = -1;
        this.scope.letterHighest = '';
        this.taskPlanEnable = true;
        this.taskPlanHide = false;
        this.processClick = false;
        // this.isProcessVisible = true;
        this.isFromNcUIConfig = false;
        // if ( this.$state.current.name.includes('nctypesetupuiconfig') ) {
        //     this.isFromNcUIConfig = true;
        //     this.domain.clear();
        //     this.nctypesetupdomain = nctypesetupdomain;
        //     this.domain.setNcType( this.nctypesetupdomain.ncType );
        // }
        this.creatingNC = false;
        this.caChanged = new Set();
        this.oldCaValues = new Map();
        this.userClickedOkayForNcDescWarning = [];
        this.userClickedOkayForNcInvestWarning = [];
        this.defaultContacts = [];
        this.traceGridData = [];
        this.assignGridData = [];
        this.internalUser = this.userData.restrictSupplier ? false : true;
        this.textLoadedSet = new Set();
        this.investTextLoadedSet = new Set();
        this.hasDependency = true;
        this.initAttachmentBars();
        // if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" || this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate" ) {
        //     this.domain.setNcData( this.dataService.getNcData() );
        //     this.domain.setSiStateData( this.siState );
        //     this.domain.setSelectedListRow( this.dataService.getNcData().ncRecord );
        //     this.domain.selectedListRow.isNcViewOnly = false;
        // } else if ( this.$state.previousState.name == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult" ) {
        //     this.domain.setNcData( this.$stateParams.ncData );
        //     this.domain.setSelectedListRow( this.domain.getNcData().ncRecord );
        //     this.domain.selectedListRow.isNcViewOnly = false;
        // }

        this.setIsStatusViewOnly(true);
        this.loadData(this);
        this.canEditWithoutReverse = false;
        this.canEditThisStatus = false;

        $scope.$on('tip:logout', () => {
            $log.info("dmRelease tip:logout");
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
        $scope.$on('NC_RECORD_CHANGED', () => {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
            // Activate not needed, state.go reloads the page & data already
            // this.activate();
        });

        $scope.$on('RECORD_CHANGED', function () {
            //Called from UI config tab of NC Type Setup
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        });

        $scope.$on('NC_RECORD_SAVE', () => {
            this.saveCustomElementsData(this.ncLineItem.ncLetter);
            //this.validateNclinesData().then( () => {
            this.saveData();
            //}, () => {
            //} );
        });

        $scope.$on('DM_PROCESS_SAVE', () => {
            this.process();
        });

        this.ncStdDisElement = {
            "id": "tancstddis",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue": "standardDispoModalValue"
        };

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("NCDiscrepancyParentId", displayAdminPane);

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        });
        if (self.vari) {
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        }
    }

    loadData(self) {
        self.dataLoading = true;
        if (this.domain.dmData.dmRecord.dmStatus === 'OBS') {
            this.isStatusViewOnly = true;
            this.domain.setProcessEnabled(true);
        }
        this.oldCaValues.clear();
        if (this.ncData && this.ncData.nclines) {
            for (let i = 0; i < this.ncData.nclines.length; i++) {
                this.oldCaValues.set(i, this.ncData.nclines[i].canumber);
                this.ncData.nclines[i].isTextRevised = 'F';
                this.ncData.nclines[i].isInvestTextRevised = 'F';
                this.ncData.nclines[i].isAttachmentRevised = 'F';
                this.ncData.nclines[i].isInvestAttachmentRevised = 'F';
            }
        }

        if (this.userData.restrictSupplier) {
            this.getDefaultContacts();
        }
        if (this.domain.documentBean && this.domain.documentBean.dmsn) {
            this.canEditThisStatus = true;
            this.activate();
        }
        setTimeout(function () {
            self.dataLoading = false;
        }, 250);
    }

    activate() {
        super.activate();
        // this.initUISortingOptions();
        this.loadSerialAssignGridWithData()
        this.setDocumentAsPerDmSetUp();
    }

    setDocumentAsPerDmSetUp() {

        this.domain.documentBean.dateModified = this.dateToFrmtDate(this.todayDate);
        if (this.domain.dmTypeInDM) {
            if (this.domain.dmTypeInDM.forcePriorRevSuperseded === "T") {
                this.domain.documentBean.revSupersedesPreRev = 'T';
            }

            if (this.domain.dmTypeInDM.alwReleaseSecdOnly === "T") {
                this.domain.documentBean.alwReleaseSecdOnly = 'T';
            }
        }
    }

    verifyNoUpdate() {
        if (this.domain.documentBean.isVerified === 'T') {
            this.domain.documentBean.verifiedBy = this.userData.loginId;
            this.domain.documentBean.dateVerified = this.dateToFrmtDate(this.todayDate);
        } else if (this.domain.documentBean.isVerified === 'F') {
            this.domain.documentBean.isVerified = null;
            this.domain.documentBean.dateVerified = null;
        }
    }

    warningClickOk() {
        this.doFocus();
    }

    clickOkWarnModal() {
        angular.element('#warningMessNcDiscrep').modal('hide');
        if (this.warningMessage == this.vari[0].SAVE_IDENTIFICATION_FIRST) {
            // this.$state.go('app.nonconformance.ncidentification');
            super.navigateToPage('ncidentification');
        } else {
            this.doFocus();
        }
    }


    initAttachmentBars() {
        this.discrepancyAttachSettings = {
            "isViewOnly": false,
            "moduleType": "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.standardDispoAttachSettings = {
            "isViewOnly": false,
            "moduleType": "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.investigationAttachSettings = {
            "isViewOnly": false,
            "moduleType": "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.setupAttachBars(this.discrepancyAttachSettings);
        this.setupAttachBars(this.standardDispoAttachSettings);
        this.setupAttachBars(this.investigationAttachSettings);
    }

    assignViewDataSources(generalView, standardView, NCDrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(standardView);
        this.assignUILayoutDataSources(NCDrawerView);
    }

    dataModified() {
        if (this.ncRecord.ncsn && !this.dataLoading) {
            this.domain.isNcUpdating = true;
        }
    }

    drilldownRevisedBy() {
        this.viewInfoDrilldown(this.ncLineItem.loginid, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }


    enableDisableTaskPlanButton() {
        this.taskPlanEnable = true;
        // if ( this.ncType.activateDis == 'F' ) {
        if ((this.ncLineItem && this.ncLineItem.detailTaskPlanReq == 'F')) {
            this.taskPlanEnable = false;
        } else if (this.ncLineItem.detailTaskPlanReq == 'T') {
            this.taskPlanEnable = true;
        }
        // }
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    openTaskPlanning() {
        this.validateNclinesData().then(() => {
            let savePromise = this.saveData();
            savePromise.then(() => {
                let params = {
                    "currentLetter": this.ncLineItem.ncLetter,
                    "fromState": this.$state.current.name,
                    "recordIsViewOnly": this.getIsStatusViewOnly(),
                    "lineNumber": 1
                };
                // this.$state.go('app.nonconformance.nctaskplan', params);
                super.navigateToPage('nctaskplan', params);
            });
        }, () => {
        });
    }

    process() {
        // this.processClick = true;
        // this.saveCustomElementsData(this.ncLineItem.ncLetter);
        // this.validateNclinesData().then(() => {
        //     this.saveData().then(() => {
        //         this.validateQty().then(() => {
        //             this.processToNextNcStatus();
        //         }, () => {
        //         });
        //     });
        // }, () => {
        // });
        let params = {
            'dmsn': this.domain.documentBean.dmsn,
            'businessUnit': this.domain.documentBean.businessUnit,
            'dmStatus': this.domain.documentBean.dmStatus
        }
        this.dataService.documentProcessToNextStatus(params)
        .then( data => {
            $log.info( 'Received: ', data );
            if ( data.message ) {
                this.$state.go( 'error', { "data": data.message } );
            } else {
                this.domain.setProcessEnabled(true);
                this.domain.documentBean = data.data.dmDocument;
                if (this.domain.documentBean.dmStatus === 'WA') {
                    this.$state.go("app.documentmanagement.dmapprovals");
                } else if (this.domain.documentBean.dmStatus === 'WR') {
                    this.$state.go("app.documentmanagement.dmrelease");
                } else if (this.domain.documentBean.dmStatus === 'REL'){
                    this.$state.go("app.documentmanagement.dmrelease");
                }
            }
        });
    }


    // Need memos loaded so we can do validation correctly
    preloadAllMemos() {
        var deferred = this.$q.defer();
        var promiseList = [];
        for (let i = 0; i < this.ncData.nclines.length; i++) {
            let promise = this.loadMemosForLine(i);
            promiseList.push(promise);
        }

        Promise.all(promiseList).then(function () {
            deferred.resolve([]);
        });
        return deferred.promise;
    }

    // checkFromState() {
    //     if (this.siState == "app.sourceinspection.sourcenccriteriaselect") {
    //         this.$state.go('app.sourceinspection.sourceresults');
    //     } else if (this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate") {
    //         this.$state.go('app.shopfloorexecution.sfetestinspect.sfetestinspectcreate');
    //     } else if (this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult") {
    //         this.$state.go('app.shopfloorexecution.sfeipinspect.sfeipinspectresult');
    //     }
    // }

    processToNextNcStatus() {
        let self = this;
        let params = {
            "ncsn": this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode": this.ncRecord.ncLocation,
            "isCreateApprovalGroup": false,
            "loginId": this.userData.loginId
        };
        this.dmReleaseService.getNextStatusAssignTo(params).then(data => {
            if (data.message) {
                self.warningMessage = data.message;
                angular.element('#warningMessNcDiscrep').modal('show');
            } else {
                if (data.approvalGroup && data.approvalGroup.length > 0) {
                    self.nextStatusAssignee = data.approvalGroup;
                    if (self.nextStatusAssignee === self.nextStatusAssignee.toLowerCase()) {
                        self.ncRecord.ncWhoResp = self.nextStatusAssignee;
                        self.processToNextStatus();
                    } else {
                        params = {
                            "businessUnit": self.userData.businessUnit,
                            "approvalGroup": self.nextStatusAssignee
                        };
                        self.dmReleaseService.getApprovalData(params)
                            .then(result => {
                                if (result.message) {
                                    self.warningMessage = result.message;
                                    angular.element('#warningMessNcDiscrep').modal('show');
                                } else {
                                    self.loginIdGridData = result.loginIdList;
                                    if (self.loginIdGridData && self.loginIdGridData.length > 0) {
                                        self.loginIdGridConfig = self.getLoginIdGridConfig();
                                        angular.element('#loginIdModal').modal('show');
                                    } else {
                                        self.ncRecord.ncWhoResp = result.approvalGroup;
                                        self.processToNextStatus();
                                    }
                                }
                            });
                    }
                } else {
                    self.processToNextStatus();
                }
            }
        });
    }

    loginIdModalClickOk() {
        this.ncRecord.ncWhoResp = this.assignToTemp;
        angular.element('#loginIdModal').modal('hide');
        this.processToNextStatus();
    }

    loginIdModalClickCancel() {
        this.assignToTemp = null;
        angular.element('#loginIdModal').modal('hide');
    }

    processToNextStatus() {

    }

    changeState() {
        $log.info('changeState from ' + this.ncRecord.ncStatus);
        if (this.ncRecord.ncStatus == 'WCA') {
            // this.$state.go('app.nonconformance.nccausecorrectiveaction');
            super.navigateToPage('nccausecorrectiveaction');
        } else if (this.ncRecord.ncStatus == 'WD' && this.ncPwAdmin.allowViewWdPriorToWcl == 'F') {
            this.$state.go('app.nonconformance.ncidentification');
        } else if (this.ncRecord.ncStatus == 'WD') {
            // this.$state.go('app.nonconformance.ncdisposition');
            super.navigateToPage('ncdisposition');
        } else if (this.ncRecord.ncStatus == 'WA') {
            // this.$state.go('app.nonconformance.dmrelease', {}, {reload: true});
            super.navigateToPage('dmrelease', {}, true);
        } else if (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS') {
            // this.$state.go('app.nonconformance.ncclosure');
            super.navigateToPage('ncclosure');
        }
    }

    clickFirst() {
        let params = angular.copy(this.domain.documentBean);
        if (!params.dmDocumentToKeywordList) {
            params.dmDocumentToKeywordList = [];
        }
        if (params.docReviewDate !== null) {
            params.docReviewDate = this.dateToFrmtDate(this.domain.documentBean.docReviewDate);
        }
            this.dataService.saveOrUpdateDmDocument(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.message
                    angular.element("#warningMess").modal("show");
                } else if(data.data.dmDocument) {
                    this.domain.documentBean = data.data.dmDocument;
                    this.saveDataDisable = true;
                    this.domain.setProcessEnabled(false);
                }
            });
    }

    saveData() {
        let params = {
            "dmsn": this.domain.documentBean.dmsn,
            "businessUnit": this.domain.documentBean.dmsn,
            "dmNotificationsList": this.serialAssignGridData,
        }
        this.dataService.saveOrUpdateDmNotifications(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.message
                angular.element("#warningMessNcDiscrep").modal("show");
            } else if(data.data.dmDocument) {
                this.saveDataDisable = true;
            }
        });
    }
    changeDetected() {

    }
    clickAdd() {
        $log.info('clickAdd');
        this.addLine();
    }

    addLine() {
        let params =
            {
                "dmNotificationsPk": 0,
                "dmsn": this.domain.documentBean.dmsn,
                "approvalGroup": null,
                "businessUnit": this.userData.businessUnit,
                "revision": 1,
                "lastEscLoginid": '',
                "docRev": this.domain.documentBean.docRev,
                "Status": '',
                "isVerified": 'T',
                "docReviewDate": null
            };
        this.serialAssignGridData.push(params);
    }

    clickDelete() {
        $log.info('clickDelete');
        if (this.scope.currentNumber != this.getNumberFromLetter(this.scope.letterHighest)) {
            this.warningMessage = this.vari[0].LETTER_DELETE_WARNING;
            angular.element('#warningMessNcDiscrep').modal('show');
            return;
        }
        for (let nclineD of this.ncData.nclinesD) {
            if (ncLineItem.ncLetter === nclineD.ncLetter) {
                this.warningMessage = this.vari[0].NC_MATCHING_DISCREPANCY_LETTER;
                angular.element('#warningMessNcDiscrep').modal('show');
                return;
            }
        }
        if (this.scope.currentNumber > -1) {
            this.ncData.nclines.splice(this.scope.currentNumber, 1);
            if (this.scope.currentNumber > 0) {
                this.scope.currentNumber--;
            }
            this.ncLineItem = this.getNCLine(this.scope.currentNumber);
            this.loadCustomElementsData(this.ncLineItem.ncLetter);
            this.scope.letterHighest = this.getHighestNCLine().ncLetter ? this.getHighestNCLine().ncLetter : '';
            this.checkModifyNcline();
            this.updateViews();
            this.saveData();
            this.enableDisableFields();
        }
    }

    clickCancel() {
        $log.info('clickCancel');
        this.ncLineItem = this.ncData.nclines[this.scope.currentNumber] = jQuery.extend(true, {}, this.ncLineItemOrig);
        this.loadCustomElementsData(this.ncLineItem.ncLetter);
        this.checkModifyNcline();
        this.updateViews();
    }


    objectIsEmpty(obj) {
        return Object.keys(obj).length <= 0;
    }

    updateMemosTextForLetter() {
        for (let i = 0; i < this.ncData.nclines.length; i++) {
            if (this.ncData.nclines[i].isTextRevised == 'T') {
                this.domain.setMemoText(this.ncData.nclines[i].nclineMtsn, this.ncData.nclines[i].ncDesc);
            }
            if (this.ncData.nclines[i].isInvestTextRevised == 'T') {
                this.domain.setMemoText(this.ncData.nclines[i].investigationMtsn, this.ncData.nclines[i].ncInvestigation);
            }
        }
    }

    loadMemosForLine(lineIndex) {
        var deferred = this.$q.defer();
        if (lineIndex > -1 && this.ncData.nclines.length > lineIndex) {
            let promise1 = this.loadDescMemoTextForLetter(lineIndex);
            let promise2 = this.loadInvestMemoTextForLetter(lineIndex);
            Promise.all([promise1, promise2]).then(function () {
                deferred.resolve([]);
            });
        } else {
            deferred.resolve([]);
        }
        return deferred.promise;
    }

    loadDescMemoTextForLetter(lineIndex) {
        var deferred = this.$q.defer();

        if (!this.textLoadedSet.has(lineIndex)) {
            this.textLoadedSet.add(lineIndex);
            // Nonconformance Description
            let memoTextReqDto = {
                "moduleType": "NC",
                "rStatus": "A",
                "mtsn": this.ncData.nclines[lineIndex].nclineMtsn,
                "businessUnit": this.userData.businessUnit
            };

            // if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            if (this.ncData.nclines[lineIndex].isTextRevised !== 'T') {
                let memoText = this.domain.getMemoText(memoTextReqDto.mtsn);

                if (memoText != null) {
                    this.ncData.nclines[lineIndex].ncDesc = memoText;
                    deferred.resolve([]);
                } else {
                    return this.dmReleaseService.getMemoText(memoTextReqDto)
                        .then(data => {
                            if (data && data.text !== null && data.text !== "") {
                                this.ncData.nclines[lineIndex].ncDesc = data.text;
                                this.domain.setMemoText(memoTextReqDto.mtsn, data.text);
                            }
                            deferred.resolve([]);
                        });
                }
            } else {
                if (!this.creatingNC) {
                    if (this.ncType.autofillNcdescWithSummary == 'T' && this.ncLineItem.ncLetter == 'A' && !this.ncData.nclines[lineIndex].ncDesc) {
                        this.ncData.nclines[lineIndex].ncDesc = this.ncRecord.ncSummary;
                        this.ncData.nclines[lineIndex].isTextRevised = 'T';
                    }
                    // } else {
                    //     this.ncData.nclines[lineIndex].ncDesc = '';
                    // }
                }
                deferred.resolve([]);
            }
        } else {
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
        this.ncLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    updateInvestigationText() {
        this.ncLineItem.isInvestTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags() {
        if (this.ncData.nclines) {
            for (let i = 0; i < this.ncData.nclines.length; i++) {
                this.ncData.nclines[i].isTextRevised = 'F';
                this.ncData.nclines[i].isAttachmentRevised = 'F';
                this.ncData.nclines[i].isInvestTextRevised = 'F';
                this.ncData.nclines[i].isInvestAttachmentRevised = 'F';
            }
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        this.discrepancyAttachSettings.isViewOnly = true;
        this.standardDispoAttachSettings.isViewOnly = true;
        this.investigationAttachSettings.isViewOnly = true;
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    setIsStatusViewOnly(disabled) {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled(!disabled);
        // if(this.isStatusViewOnly) {
        //     if(this.ncRecord && this.ncRecord.ncsn > 0) {
        //         super.unlockNc(this.ncRecord.ncsn);
        //     }
        // }
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly;
    }

    validatePartNum() {
        let ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        if (ncType.dispPnValidate == "V") {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "partNumber": this.ncLineItem.dispPn
            };
            this.dmReleaseService.validatePartNum(params)
                .then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message];
                        this.lookUpUIElementById.dispPn.drawRedBorder = true;
                        angular.element('#warningMessNcDiscrep').modal('show');
                    }
                });
        }
    }

    getSerialAssignGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmReleaseService.getSerialAssignGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit,
            // "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
            var dataGrid = getGridInstance( self.serialAssignGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                self.selectedRelationIndex = 0;
                e.component.selectRowsByIndexes( 0 );
            } else {
                e.component.selectRowsByIndexes(this.newRecIndex);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, ( index, col ) => {
                if(col.dataField === 'approvalGroup') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.approvalGroup) {
                            container.append(`${options.data.approvalGroup} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (this.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openDmCategoryFormView(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.serialAssignGridData.indexOf(e.data);
        };
        gridConfig.onCellClick = (e) => {
            // $log.info('onCellClick', e);
            // if (e.data && (e.data.businessUnit != this.userData.businessUnit ) ) {
            //     this.disableDeleteButton = true;
            //     e.component.columnOption("disposition", "allowEditing", false);
            //     e.component.columnOption("templateName", "allowEditing", false);
            // } else {
            //     this.disableDeleteButton = false;
            //     e.component.columnOption("disposition", "allowEditing", true);
            //     e.component.columnOption("templateName", "allowEditing", true);
            // }

            // if (this.isGridDataModified == false) {
            //      this.newRecIndex = e.rowIndex;
            // }
            // e.component.selectRowsByIndexes(e.rowIndex);
        }
        gridConfig.onSelectionChanged = ( e ) => {
        };
        gridConfig.onRowUpdating = ( e ) => {
            // if ( e.newData.disposition ) {
            //     e.newData.disposition = e.newData.disposition ? e.newData.disposition.toUpperCase() : null;
            // }
            // if ( e.newData.templateName ) {
            //     e.newData.templateName = e.newData.templateName ? e.newData.templateName.toUpperCase() : null;
            // }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            // if ( this.itemMasterRecord.businessUnit != this.userData.businessUnit ) {
            //     e.cancel = true;
            // } else {
                let defer = $.Deferred();
                this.deleteRow( e.data, defer, e);
                e.cancel = defer.promise();
            // }
        };
        return gridConfig;
    }

    loadSerialAssignGridWithData() {
        this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        this.serialAssignGridData = [];
    }

    cleanup(eventType) {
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
                        // this.updateMemosTextForLetter();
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
                    //this.validateNclinesData( () => {
                    super.cleanup();
                    if (this.ncRecord && this.ncRecord.ncsn > 0) {
                        this.saveData(true);
                        super.unlockNc(this.ncRecord.ncsn);
                    }
                    doLogout = false;
                    //}, () => {
                    //} );
                    break;
            }
        }
        return doLogout;
    }

    /**Used when WD status is disabled and while processing from WPD to WA */

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    openDmCategoryFormView() {
        openPersonApprovalGroupModal(this, "DM_APPROVALS");
    }
    

    displayErrorMessage(message) {
        this.warningMessage = message;
        angular.element('#warningMessNcDiscrep').modal('show');
    }
}

export default dmReleaseController;
