// LINT_TAG 414BF4D931043CEAEA78FBA7EA1B1A7DFD935ED80E40C1477619EFC845F035D6
'use strict';
import $log from 'hlog';
import dmProcessController from '../dmProcess.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridGetSelectedRowKeys } from '../../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';
// import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openZoomMemoForm } from '../../../common/zoomMemoForm/zoomMemoForm.controller';
// import { openCorrectiveActionFindForm } from '../../../common/correctiveActionFindForm/correctiveActionFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';
import lodash from 'lodash';

class dmReleaseController extends dmProcessController {
    constructor(dmReleaseService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, notificationService) {
        super('dmRelease', dmReleaseService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, notificationService);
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
        this.domain.sName = $state.current.name;
        // this.taskPlanEnable = true;
        // this.taskPlanHide = false;
        this.processClick = false;
        this.messageDialogBoxService = messageDialogBoxService;
        this.internalUser = this.userData.restrictSupplier ? false : true;
        this.textLoadedSet = new Set();
        this.investTextLoadedSet = new Set();
        this.hasDependency = true;
        this.currentDate = this.getCurrentDate();
        this.loadData(this);
        this.canEditWithoutReverse = false;
        this.canEditThisStatus = false;
        this.allAttachmentBarSettings = [];

        this.notificationEdited = false;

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
            self.process();
        });

        $scope.$on('DM_SAVE_CHANGES', () => {
            self.saveData();
        });

        $scope.$on('DM_CANCEL_CHANGES', () => {
            self.cancelChanges();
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

    setScreenViewOnly() {
        this.isStatusViewOnly = true;
    }

    loadData(self) {
        self.dataLoading = true;
        this.isStatusViewOnly = false;
        if (!this.domain.dmData || !this.domain.dmData.dmRecord || !this.hasTypeEditAccess()) {
            this.isStatusViewOnly = true;
            return;
        }
        if (!this.userData.menuAccessMap.DMtsRelease659 || this.userData.menuAccessMap.DMtsRelease659.accessType != "E" || this.domain.screenViewOnly == true || this.domain.dmData.dmRecord.dmStatus === 'OBS') {
            this.isStatusViewOnly = true;
        }
        if (this.domain.dmData.dmRecord.dmStatus === 'OBS') {
            this.domain.setProcessEnabled(true);
        }

        if (this.userData.restrictSupplier) {
            this.getDefaultContacts();
        }
        // if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
        //     this.canEditThisStatus = true;
        this.initAttachmentBars();
        this.activate();

        if (this.domain.dmData.dmRecord.dmsn > 0) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMessNcDiscrep').modal('show');
                    } else if ( data.isLocked && this.domain.lockedByOther) {
                        this.setScreenViewOnly();
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            angular.element('#warningMessNcDiscrep').modal('show');
                        }
                    } else {
                        this.subscribeRecordLockUpdate(this.domain.dmData.dmRecord);
                    }
                }
            });
        }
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
        this.loadCommentData(this.domain.dmData.dmRecord);
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts(this.domain.dmData);
        }
    }

    initAttachmentBars() {
        this.commentAttachSettings = {
            "isViewOnly":          this.isStatusViewOnly || this.domain.selectedListRow.dmStatus === 'VD',
            "moduleType":          "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        super.setupAttachBars(this.commentAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.commentAttachSettings ];
    }

    loadCommentData(dmType) {
        if (this.domain.dmData.dmRecord) {
            this.commentAttachSettings.attachmentGrp = this.domain.dmData.dmRecord.attachGrpRel ? this.domain.dmData.dmRecord.attachGrpRel : dmType.attachGrpRel;
            if (dmType && dmType.relMtsn > 0) {
                let memoRequestDto = {
                    "moduleType":   "DM",
                    "rStatus":      "A",
                    "mtsn":         dmType.relMtsn,
                    "businessUnit": dmType.businessUnit
                };
                if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                    this.dataService.getMemo(memoRequestDto)
                        .then(data => {
                            //$("#commentsText").html(data.data.memoHtml);
                            this.domain.dmData.dmRecord.relStringMtsn = angular.copy(data.data.text);
                        });
                } else {
                    this.domain.dmData.dmRecord.relStringMtsn = "";
                }
            } else {
                if ( this.domain.dmData && this.domain.dmData.dmRecord) {
                    this.domain.dmData.dmRecord.relStringMtsn = "";
                }
            }
        }
    }

    setDocumentAsPerDmSetUp() {
        this.domain.dmData.dmRecord.dateModified = this.dateToFrmtDate(this.domain.dmData.dmRecord.dateModified);
        this.domain.dmData.dmRecord.docReviewDate = this.frmtDateToDate(this.domain.dmData.dmRecord.docReviewDate);
        if (this.domain.dmData.dmType) {
            if (this.domain.dmData.dmType.forcePriorRevSuperseded === "T") {
                this.domain.dmData.dmRecord.revSupersedesPreRev = 'T';
            }

            // if (this.domain.dmData.dmType.alwReleaseSecdOnly === "T") {
            //     this.domain.dmData.dmRecord.alwReleaseSecdOnly = 'T';
            // }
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

    commentChanged() {
        this.domain.dmData.dmRecord.relMtsnEdited = true;
        this.dataUpdated();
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

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDateYyyyMmDd(currentDate);
        return currentDate;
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
                    let index = this.domain.dmResults.findIndex(obj => obj.dmsn === this.domain.dmData.dmRecord.dmsn);
                    if (index >= 0) {
                        this.domain.dmResults[index] = lodash.merge(this.domain.dmResults[index], this.domain.dmData.dmRecord);
                    }
                    let currentGridResult = this.domain.getCurrentGridResults();
                    index = currentGridResult.findIndex(obj => obj.dmsn === this.domain.dmData.dmRecord.dmsn);
                    if (index >= 0) {
                        currentGridResult[index] = lodash.merge(currentGridResult[index], this.domain.dmData.dmRecord);
                        this.domain.currentDmRecordIndex = index;
                        this.domain.selectedListRow = currentGridResult[index];
                    }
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

    getDmReleaseGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let isEditable = ((this.domain.selectedListRow && this.domain.selectedListRow.dmStatus === 'VD') ? false : true);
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
            "allowUpdating": !self.isStatusViewOnly && isEditable,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            // var dataGrid = getGridInstance( self.dmReleaseGridContainer );
            // var keys = dataGrid.getSelectedRowKeys();
            if (this.dmReleaseGridData.length > 0) {
                if (!this.notificationSelectedIndex) {
                    self.selectedRelationIndex = 0;
                    e.component.selectRowsByIndexes( 0 );
                } else {
                    e.component.selectRowsByIndexes(this.notificationSelectedIndex);
                }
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
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.isStatusViewOnly" ng-click="vm.openDmCategoryFormView(${options.rowIndex})"></i>`)(self.dmScope));
                        }
                    };
                    col.editCellTemplate = (cellElement, cellInfo) => {
                        // cellElement.append(self.$compile(`<i style="margin-top:4px;margin-right:5px" class="fa fa-ellipsis-v pull-right" ng-disabled="vm.isStatusViewOnly" ng-click="vm.openDmCategoryFormView(${cellInfo.rowIndex})"></i>`)(self.dmScope));
                        // $("<div class='cell-findform-editbox'>")
                        //     .dxTextBox({
                        //         "value":          cellInfo.data.approvalGroup,
                        //         "onValueChanged": function(e) {
                        //             cellInfo.setValue(e.value);
                        //             self.notificationEdited = true;
                        //         },
                        //     })
                        //     .appendTo(cellElement);

                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          cellInfo.data.approvalGroup,
                                "onValueChanged": function(e) {
                                    cellInfo.setValue(e.value);
                                    self.notificationEdited = true;
                                },
                            });
                        if (cellInfo.data.businessUnit == self.userData.businessUnit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openDmCategoryFormView(${cellInfo.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.dmScope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (self.notificationEdited && self.notificationSelectedData.dmNotificationsPk != e.data.dmNotificationsPk) {
                e.cancel = true;
                e.component.selectRowsByIndexes(self.notificationSelectedIndex);
            }
        };
        gridConfig.onCellClick = (e) => {
            if (self.notificationEdited) {
                e.cancel = true;
                e.component.selectRowsByIndexes(self.notificationSelectedIndex);
            } else {
                e.component.selectRowsByIndexes(e.rowIndex);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (!self.notificationEdited) {
                self.notificationSelectedData = e.selectedRowsData[0];
                self.notificationSelectedIndex = self.dmReleaseGridData.indexOf(self.notificationSelectedData);
            } else {
                e.component.selectRowsByIndexes(self.notificationSelectedIndex);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if (e.parentType == 'dataRow' && e.dataField == "approvalGroup") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.approvalGroup = args.value;
                    self.notificationEdited = true;
                };
            }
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
                    if ((!this.domain.saveDataDisable || this.notificationEdited) && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                                            this.domain.saveDataDisable = true;
                                            this.notificationEdited = false;
                                            this.domain.resetDmData();
                                            this.$state.go(this.goingToStateWithoutSaving, {});
                                        });
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!super.getGoingToState().includes("dmprocess") || super.getGoingToState().includes("dmprocess.dmlist")) {
                    this.unlockDocument();
                }
                this.domain.lockedByOther = false;
                this.notificationService.unsubscribe("DM" + this.domain.dmData.dmRecord.dmsn + this.userData.businessUnit, this);
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }

    /**Used when WD status is disabled and while processing from WPD to WA */
    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    openDmCategoryFormView(index) {
        if (this.domain.selectedListRow.dmStatus != 'VD') {
            let datagrid = getGridInstance( this.dmReleaseGridContainer );
            // let tpsn = datagrid.getKeyByRowIndex(rowIndex);
            this.gridKey = this.dmReleaseGridData[index];
            this.domain.findFormLoaded.tipreassigneefindform = true;
            this.timeout(() => {
                openPersonApprovalGroupModal(this, "DM_RELEASE");
            }, 0);
        }
    }

    approvalGroupClickOk(newResp) {
        if (newResp) {
            this.notificationEdited = true;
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

    dataUpdated() {
        this.domain.saveDataDisable = false;
        //Lock the record
        if (this.domain.lockedDmsn != this.domain.dmData.dmRecord.dmsn) {
            super.lockDm(this.domain.dmData.dmRecord.dmsn);
        }
    }

    saveData() {
        if (this.domain.copyDmData && this.domain.copyDmData.dmRecord && this.domain.copyDmData.dmRecord.dmsn) {
            this.unlockDocument();
        }
        let params = angular.copy(this.domain.dmData.dmRecord);
        params.keywordsUpdated = false;
        if (this.domain.dmData && this.domain.dmData.attachedDocuments && this.domain.dmData.attachedDocuments.length > 0) {
            params.createAttach = this.domain.dmData.attachedDocuments[0];
            params.filename = this.domain.dmData.attachedDocuments[0].filename;
        }
        params.docReviewDate = params.docReviewDate ? this.dateToFrmtDate(params.docReviewDate) : null;
        this.dataService.saveOrUpdateDmDocument(params).then(data => {
            if (data.data.message && data.data.message != "AUTO_PROCESS") {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#warningMessNcDiscrep").modal("show");
            } else if (data.data.dmDocument) {
                if (!this.domain.dmData.dmRecord.dmsn) {
                    this.domain.dmResults.push(data.data.dmDocument);
                    this.domain.getCurrentGridResults().push(data.data.dmDocument);
                    this.domain.currentDmRecordIndex = this.domain.getCurrentGridResults().length - 1;
                    this.domain.selectedListRow = data.data.dmDocument;
                }
                this.domain.dmData.dmRecord = lodash.merge(this.domain.dmData.dmRecord,
                    data.data.dmDocument);
                //Original copy for use
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn && !this.domain.lockedByOther) {
                    this.unlockDocument(this.domain.dmData.dmRecord.dmsn);
                }
                this.domain.makeDmCopy();
                // if (data.data.message && data.data.message === "AUTO_PROCESS") {
                //     this.scope.$emit("PROCESS_DM", "PROCESS_DM");
                // }
                if (this.notificationEdited) {
                    this.saveDmNotifications();
                }
            }
        });
    }

    cancelChanges() {
        if (this.domain.copyDmData && this.domain.copyDmData.dmRecord && this.domain.dmData.dmRecord.dmsn == this.domain.copyDmData.dmRecord.dmsn) {
            this.domain.saveDataDisable = true;
            this.domain.resetDmData();
            this.dmReleaseGridData = angular.copy(this.domain.copyDmData.dmNotoficationsList);

            if (this.dmReleaseGridData && this.dmReleaseGridData.length > 0) {
                this.notificationSelectedIndex = 0;
                this.notificationSelectedData = this.dmReleaseGridData[this.notificationSelectedIndex];
                let dataGrid = getGridInstance(this.dmReleaseGridContainer);
                dataGrid.selectRows(this.notificationSelectedData, false);
            } else {
                this.notificationSelectedIndex = null;
                this.notificationSelectedData = null;
            }
            this.notificationEdited = false;
            this.loadCommentData(this.domain.dmData ? this.domain.dmData.dmRecord : null);
        } else {
            this.domain.saveDataDisable = true;
        }
    }

    addNotification() {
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
        this.notificationSelectedIndex = this.dmReleaseGridData.length - 1;
        this.notificationSelectedData = params;
        let dataGrid = getGridInstance(this.dmReleaseGridContainer);
        dataGrid.selectRows(this.notificationSelectedData, false);
        this.notificationEdited = true;
    }

    saveDmNotifications() {
        let notificationList = [];
        notificationList.push(this.notificationSelectedData);
        let params = {
            "dmsn":                this.domain.dmData.dmRecord.dmsn,
            "businessUnit":        this.userData.businessUnit,
            "dmNotificationsList": notificationList,
        };
        this.dataService.saveOrUpdateDmNotifications(params).then(data => {
            if (data.data.message) {
                //this.warningMessage = data.message;
                let warningMessage = this.vari[0][data.data.message];
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.notificationSelectedData = data.data.dmNotificationst;
                this.dmReleaseGridData[this.notificationSelectedIndex] = this.notificationSelectedData;
                this.domain.dmData.dmNotoficationsList = this.dmReleaseGridData;
                //create domain backup
                this.domain.copyDmData.dmNotoficationsList = angular.copy(this.dmReleaseGridData);
                this.notificationEdited = false;
                let dataGrid = getGridInstance(this.dmReleaseGridContainer);
                dataGrid.selectRows(this.notificationSelectedData, false);
            }
        });
    }

    deleteNotification() {
        let notificationList = [];
        notificationList.push(this.notificationSelectedData);
        let params = {
            "dmsn":                this.domain.dmData.dmRecord.dmsn,
            "businessUnit":        this.userData.businessUnit,
            "dmNotificationsList": notificationList,
            "isDelete":            true
        };
        this.dataService.saveOrUpdateDmNotifications(params).then(data => {
            if (data.data.message) {
                //this.warningMessage = data.message;
                let warningMessage = this.vari[0][data.data.message];
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.dmReleaseGridData.splice(this.notificationSelectedIndex, 1);
                if (this.dmReleaseGridData.length > 0) {
                    if (this.notificationSelectedIndex == 0) {
                        this.notificationSelectedData = this.dmReleaseGridData[this.notificationSelectedIndex];
                    } else {
                        this.notificationSelectedIndex--;
                        this.notificationSelectedData = this.dmReleaseGridData[this.notificationSelectedIndex];
                    }
                    let dataGrid = getGridInstance(this.dmReleaseGridContainer);
                    dataGrid.selectRows(this.notificationSelectedData, false);
                } else {
                    this.notificationSelectedData = null;
                }

                this.domain.dmData.dmNotoficationsList = this.dmReleaseGridData;
                //create domain backup
                this.domain.copyDmData.dmNotoficationsList = angular.copy(this.dmReleaseGridData);
            }
        });
    }

    cancelNotification() {
        this.notificationEdited = false;
        if (this.notificationSelectedData.dmNotificationsPk == 0) {
            this.dmReleaseGridData.splice(this.notificationSelectedIndex, 1);
            if (this.dmReleaseGridData.length > 0) {
                this.notificationSelectedIndex = this.dmReleaseGridData.length - 1;
                this.notificationSelectedData = this.dmReleaseGridData[this.notificationSelectedIndex];
                let dataGrid = getGridInstance(this.dmReleaseGridContainer);
                dataGrid.selectRows(this.notificationSelectedData, false);
            }
        } else {
            this.dmReleaseGridData = angular.copy(this.domain.copyDmData.dmNotoficationsList);
            this.notificationSelectedData = this.dmReleaseGridData[this.notificationSelectedIndex];
            let dataGrid = getGridInstance(this.dmReleaseGridContainer);
            dataGrid.selectRows(this.notificationSelectedData, false);
        }
    }

    allowTaskPlanning() {
        return (this.domain && this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.detailTaskPlanReq === 'T');
    }

    saveCommentAttachments (attachmentGrp) {
        this.domain.dmData.dmRecord.attachGrpRel = attachmentGrp;
        this.domain.saveDataDisable = false;
    }
}

export default dmReleaseController;
