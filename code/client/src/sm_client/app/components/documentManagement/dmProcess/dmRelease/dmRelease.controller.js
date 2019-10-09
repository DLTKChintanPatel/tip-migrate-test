// LINT_TAG 864227C9409567EB795720072AA1B30C98A96B96FA19A3CAFE54F98EBAE3315C
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridGetSelectedRowKeys } from '../../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';
// import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openZoomMemoForm } from '../../../common/zoomMemoForm/zoomMemoForm.controller';
// import { openCorrectiveActionFindForm } from '../../../common/correctiveActionFindForm/correctiveActionFindForm.controller';

class dmReleaseController extends dmProcessController {
    constructor(dmReleaseService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http) {
        super('dmRelease', dmReleaseService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http);
        this.stateName = $state.current.name;
        this.$stateParams = $stateParams;
        this.domain = dmprocessdomain;
        this.saveDataDisable = false;
        this.dmScope = $scope;
        this.disObsoleteBtn(false);
        this.dmReleaseService = dmReleaseService;
        this.lookUp = {};
        this.todayDate = new Date();
        this.dmReleaseGridContainer = 'dmReleaseListGridContainer';
        this.parentScope = $scope.$parent.$parent.vm;
        this.dmReleaseGridData = [];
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

        this.setIsStatusViewOnly(true);
        this.loadData(this);
        this.canEditWithoutReverse = false;
        this.canEditThisStatus = false;

        if (this.userData.menuAccessMap.DMtsRelease659.accessType === "E" && this.domain.screenViewOnly == false) {
            this.isStatusViewOnly = false;
        } else {
            this.isStatusViewOnly = true;
        }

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

        $scope.$on('SELECTED_ROW_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });

        $scope.$on('DM_PROCESS_SAVE', () => {
            this.process();
        });

        this.ncStdDisElement = {
            "id":         "tancstddis",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardDispoModalValue"
        };

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("NCDiscrepancyParentId", displayAdminPane);

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.dmReleaseGridConfig = self.getDmReleaseGridConfig();
        });
        if (self.vari) {
            self.dmReleaseGridConfig = self.getDmReleaseGridConfig();
        }
    }

    loadData(self) {
        self.dataLoading = true;
        if (!this.domain.dmData || !this.domain.dmData.dmRecord) {
            this.isStatusViewOnly = true;
            return;
        }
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
        // if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
        //     this.canEditThisStatus = true;
        this.activate();
        // }
        setTimeout(function () {
            self.dataLoading = false;
        }, 250);
    }

    activate() {
        super.activate();
        // this.initUISortingOptions();
        this.loadDmReleaseGridWithData();
        this.setDocumentAsPerDmSetUp();
    }

    setDocumentAsPerDmSetUp() {
        this.domain.dmData.dmRecord.dateModified = this.dateToFrmtDate(this.todayDate);
        if (this.domain.dmTypeInDM) {
            if (this.domain.dmTypeInDM.forcePriorRevSuperseded === "T") {
                this.domain.dmData.dmRecord.revSupersedesPreRev = 'T';
            }

            if (this.domain.dmTypeInDM.alwReleaseSecdOnly === "T") {
                this.domain.dmData.dmRecord.alwReleaseSecdOnly = 'T';
            }
        }
    }

    verifyNoUpdate() {
        this.domain.dmData.dmRecord.dateVerified = this.dateToFrmtDate(this.todayDate);
        if (this.domain.dmData.dmRecord.isVerified === 'T') {
            this.domain.dmData.dmRecord.verifiedBy = this.userData.loginId;
        } else if (this.domain.dmData.dmRecord.isVerified === 'F') {
            this.domain.dmData.dmRecord.isVerified = null;
            this.domain.dmData.dmRecord.dateVerified = null;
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
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.standardDispoAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.investigationAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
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
        this.domain.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            this.viewInfoDrilldown(this.ncLineItem.loginid, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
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
        // this.validateNclinesData().then(() => {
        //     let savePromise = this.saveData();
        //     savePromise.then(() => {
        //         let params = {
        //             "currentLetter":    this.ncLineItem.ncLetter,
        //             "fromState":        this.$state.current.name,
        //             "recordIsViewOnly": this.getIsStatusViewOnly(),
        //             "lineNumber":       1
        //         };
        //         // this.$state.go('app.nonconformance.nctaskplan', params);
        //         super.navigateToPage('nctaskplan', params);
        //     });
        // }, () => {
        // });
        this.saveData();
        this.$state.go("app.documentmanagement.dmprocess.dmtaskplan");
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
            'dmsn':         this.domain.dmData.dmRecord.dmsn,
            'businessUnit': this.domain.dmData.dmRecord.businessUnit,
            'dmStatus':     this.domain.dmData.dmRecord.dmStatus
        };
        this.dataService.documentProcessToNextStatus(params)
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.domain.setProcessEnabled(true);
                    this.domain.dmData.dmRecord = data.data.dmDocument;
                    if (this.domain.dmData.dmRecord.dmStatus === 'WA') {
                        this.$state.go("app.documentmanagement.dmapprovals");
                    } else if (this.domain.dmData.dmRecord.dmStatus === 'WR') {
                        this.$state.go("app.documentmanagement.dmrelease");
                    } else if (this.domain.dmData.dmRecord.dmStatus === 'REL') {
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

    processToNextNcStatus() {
        let self = this;
        let params = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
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
                            "businessUnit":  self.userData.businessUnit,
                            "approvalGroup": self.nextStatusAssignee
                        };
                        self.dmReleaseService.getApprovalData(params)
                            .then(result => {
                                if ( result.message ) {
                                    if (self.vari[0][result.message]) {
                                        self.warningMessage = self.vari[0][result.message];
                                    } else {
                                        self.warningMessage = result.message;
                                    }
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
        let params = angular.copy(this.domain.dmData.dmRecord);
        if (!params.dmDocumentToKeywordList) {
            params.dmDocumentToKeywordList = [];
        }
        if (params.docReviewDate !== null) {
            params.docReviewDate = this.dateToFrmtDate(this.domain.dmData.dmRecord.docReviewDate);
        }
        this.dataService.saveOrUpdateDmDocument(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.data.dmDocument) {
                this.domain.dmData.dmRecord = data.data.dmDocument;
                this.saveDataDisable = true;
                this.domain.setProcessEnabled(false);
            }
        });
    }

    saveData() {
        let params = {
            "dmsn":                this.domain.dmData.dmRecord.dmsn,
            "businessUnit":        this.domain.dmData.dmRecord.dmsn,
            "dmNotificationsList": this.dmReleaseGridData,
        };
        this.dataService.saveOrUpdateDmNotifications(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMessNcDiscrep").modal("show");
            } else if (data.data.dmDocument) {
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
                "dmsn":              this.domain.dmData.dmRecord.dmsn,
                "approvalGroup":     null,
                "businessUnit":      this.userData.businessUnit,
                "revision":          1,
                "lastEscLoginid":    '',
                "docRev":            this.domain.dmData.dmRecord.docRev,
                "Status":            '',
                "isVerified":        'T',
                "docReviewDate":     null
            };
        this.dmReleaseGridData.push(params);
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
            Promise.all([ promise1, promise2 ]).then(function () {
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
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         this.ncData.nclines[lineIndex].nclineMtsn,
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
                "businessUnit":       this.userData.businessUnit,
                "masterBusinessUnit": this.userData.masterBusinessUnit,
                "partNumber":         this.ncLineItem.dispPn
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

    getDmReleaseGridConfig() {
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
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
            // "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance( self.dmReleaseGridContainer );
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
                if (col.dataField === 'approvalGroup') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.approvalGroup) {
                            container.append(`${options.data.approvalGroup} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (this.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openDmCategoryFormView(${options.rowIndex})"></i>`)(self.dmScope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.dmReleaseGridData.indexOf(e.data);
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
        };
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

    loadDmReleaseGridWithData() {
        this.dmReleaseGridConfig = this.getDmReleaseGridConfig();
        if (this.domain.dmData && this.domain.dmData.dmNotoficationsList) {
            this.dmReleaseGridData = this.domain.dmData.dmNotoficationsList;
        } else {
            this.dmReleaseGridData = [];
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.$state.go(this.goingToStateWithoutSaving, {});
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!super.getGoingToState().includes("dmprocess")) {
                    this.unlockDocument();
                }
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }

    unlockDocument(cleanup) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "dmsn":         this.domain.dmData.dmRecord.dmsn
        };
        $log.info('params: ' + params);
        this.dataService.unlockDocument(params, cleanup);
    }

    /**Used when WD status is disabled and while processing from WPD to WA */

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    openDmCategoryFormView(index) {
        let datagrid = getGridInstance( this.dmReleaseGridContainer );
        // let tpsn = datagrid.getKeyByRowIndex(rowIndex);
        this.gridKey = this.dmReleaseGridData[index];
        this.domain.findFormLoaded.tipreassigneefindform = true;
        this.timeout(() => {
            openPersonApprovalGroupModal(this, "DM_RELEASE");
        }, 0);
    }

    approvalGroupClickOk(newResp) {
        if (newResp) {
            this.gridKey.approvalGroup = newResp;
        }
    }

    displayErrorMessage(message) {
        this.warningMessage = message;
        angular.element('#warningMessNcDiscrep').modal('show');
    }

    drilldownAssignedTo(fieldValue) {
        this.domain.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            if (this.domain.dmData && this.domain.dmData.dmRecord && fieldValue) {
                this.viewInfoDrilldown(fieldValue, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            }
        }, 0);
    }
}

export default dmReleaseController;
