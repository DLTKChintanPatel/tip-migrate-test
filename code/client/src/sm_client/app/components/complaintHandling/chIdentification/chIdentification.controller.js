// LINT_TAG 20119DB0A499052E0D0DDDDE6BF490AED643A72FA88A0602D85A8FEE07CA0ED1
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openTwoPaneForm } from '../../common/twoPaneForm/twoPaneForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import GridController, { getGridInstance, gridDeleteRow, gridGetRowIndexByKey, gridGetSelectedRowsData, gridSaveEditData, gridSelectRows, gridSelectRowsByIndexes } from '../../grid/grid.controller';
import ComplaintHandlingController from '../complaintHandling.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class ChIdentificationController extends ComplaintHandlingController {
    constructor(chIdentificationService, dataService, $state, complainthandlingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, chTypeDomain, messageDialogBoxService, notificationService) {
        super('chIdentification', dataService, complainthandlingdomain, chIdentificationService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService);
        this.stateName = $state.current.name;
        this.$state = $state;
        this.$scope = $scope;
        this.$compile = $compile;
        $log.info(this.$state.includes.params);
        this.stateParams = $stateParams;
        this.location = $location;
        this.messageDialogBoxService = messageDialogBoxService;

        //if redirected from a ca-link
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("chsn")) {
            let chsn = url.searchParams.get("chsn");
            if (chsn) {
                this.chsn = chsn;
            }
        } else {
            this.chsn = $stateParams.chsn;
            this.goToApprovals = $stateParams.goToApprovals;
        }

        this.userData = this.dataService.getUser().getUserData();
        this.chPwAdmin = this.domain.getPwadmin();
        this.chIdentificationService = chIdentificationService;
        this.traceGridContainer = "traceGridContainer";
        this.assignGridContainer = "assignGridContainer";
        this.traceByLotGridContainer = 'traceByLotGridContainer';
        this.traceBySerialGridContainer = 'traceBySerialGridContainer';
        this.supplierListGridContainer = 'supplierListGridContainer';
        this.assigneeListGridContainer = 'assigneeListGridContainer';
        this.assocaitedReceiversGridContainer = 'assocaitedReceiversGridContainer';
        this.selectChLetterContainer = 'selectChLetterContainer';
        this.chLetterListGridData = [];
        this.assocaitedReceiversGridData = [];
        this.associatedWoListGridContainer = 'associatedWoListGridContainer';
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : $stateParams.stateToReturn;
        this.supplierListGridData = [];
        this.continueWithoutSaving = false;
        this.traceGridData = [];
        this.traceGridDataIndexMap = [];
        this.assignGridData = [];
        this.assignGridDataIndexMap = [];
        this.assocaitedReceiversGridCanEdit = false;
        this.parentScope = $scope.$parent.$parent.vm;
        this.chPwAdmin = this.domain.getPwadmin();
        this.traceByLotGridCanEdit = true;
        this.addNewReceiversFlag = false;
        this.isSerialRemoved = false;
        // this.isSaveDisable = false;
        this.isFromChUIConfig = false;
        if (this.$state.current.name.includes('chtypeuiconfig')) {
            this.isFromChUIConfig = true;
            this.domain.clear();
            this.chTypeDomain = chTypeDomain;
            this.domain.setChType(this.chTypeDomain.currentSelectedRecord);
            $scope.$on('CANCEL_CH_TYPE_CHANGES', () => {
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });

            $scope.$on('CH_TYPE_RECORD_CHANGED_CHILD', () => {
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });
            $scope.$on('CH_SHOW_HISTORY_CHANGED', () => {
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });
            this.setLanguageFromUiConfiguration();
        }
        this.isTraceBySerialDisabled = false;
        this.isTraceByLotDateHeatDisabled = false;
        this.isTraceByNoneDisabled = false;
        this.domain.defaultContacts = [];
        this.scope = $scope;
        this.partInfo = {};
        this.currentWorkflow = {};
        this.currentPhysAccountability = {};
        this.savedDataWarningMsgs = [];
        this.userAcceptedAllWarnings = false;
        this.setIsStatusViewOnly(false);
        this.domain.setProcessEnabled(false); // cannot process from the Identifcation tab, discrepancy validations don't run if we do
        this.physicalAccountLoginIdCaller = "";
        this.repaintGrid = false;
        this.dataLoading = false;
        this.canEditWithoutReverse = false;
        this.canEditThisStatus = false;
        this.serialsAlreadyAssigned = false;
        this.hasDependency = true;
        this.workOrder = null;
        this.workOrderSerials = [];

        this.domain.sName = this.lastDotName(this.$state.current.name);
        // if(this.$state.previousState == "app.ipinspect.ipinspectresult" && this.stateParams){
        //     this.domain.setChType(this.stateParams.chType);
        //     this.isFrom
        // }

        $scope.$on('tip:logout', () => {
            $log.info("chIdent tip:logout");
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
        $scope.$on('CH_RECORD_CHANGED', function () {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
            // self.activate();
        });

        $scope.$on('RECORD_CHANGED', function () {
            //Called from UI config tab of CH Type Setup
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        });

        $scope.$on('CH_RECORD_SAVE', function () {
            self.saveData();
        });

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        //        $scope.$on( 'CH_RECORD_REVERSE', ( event, args ) => {
        //            self.reverseRecord( args.newChStatus );
        //        } );

        this.activate();

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('CUSTOM_DATE_TIME_MODIFIED', function () {
            self.dataModified();
        });

        $('#workflowModal').on('shown.bs.modal', function () {
            $('#' + self.focusId).focus();
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CHIdentificationParentId", displayAdminPane);
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "chTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    activate() {
        super.activate();
        this.isWorkflowEnabled = false;
        //physical Accountability checks
        this.paDateCheckedStatus = null;
        this.isPaCommentsUpdating = false;
        this.paUpdatedComments = null;

        if (this.domain.getChType().chType) {
            console.log("chTypeObj: ", this.domain.getChType());
            this.domain.isChCreating = true;
            this.isTraceByNone = true;
            this.isTraceBySerial = false;
            super.emptyHeaderInfo(this.parentScope);
        }
        this.lookUp = {};
        this.chRecord = {};
        this.serialMaster = [];
        this.serialMasterList = [];

        if (this.chsn) {
            setTimeout(function () {
                $("#sfeComplaintHandling").addClass("active");
            }, 20);
            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "chsn":           this.chsn,
                "isChViewOnly":   true,
                "securityGroups": this.userData.securityGroups,
            };
            this.chIdentificationService.getChRecord(request)
                .then(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setChData(data);
                        this.chData = this.domain.getChData();
                        this.chType = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChType();
                        this.chRecord = this.chData.chRecord;
                        this.setHeaderInfo( this.chRecord, this.parentScope );
                        // let row = {
                        //     "chSupplier":    this.chRecord.chSupplier,
                        //     "siteCode":      this.chRecord.siteCode,
                        //     "chNumber":      this.chRecord.chnumber,
                        //     "chType":        this.chRecord.chType,
                        //     "chStatus":      this.chRecord.chStatus,
                        //     "chPartNumber":  this.chRecord.chPn,
                        //     "chDateCreated": this.chRecord.chDateCreat,
                        //     "chDateClosed":  this.chRecord.chDateCls,
                        //     "chSummary":     this.chRecord.chSummary,
                        //     "chPo":          this.chRecord.chPo,
                        //     "chLn":          this.chRecord.chLn,
                        //     "releaseNum":    this.chRecord.releaseNum,
                        //     "isChViewOnly":  true
                        // };

                        // this.domain.setChList( [] );
                        // this.domain.currentGridResults = [];
                        // this.domain.currentChRecordIndex = 0;
                        // this.domain.setSelectedListRow( row );
                        this.updateWithChRecord(self.chRecord); // TESTING THIS
                        if (this.goToApprovals) {
                            this.$state.go("app.complainthandling.chapprovals", {});
                        } else {
                            this.setAccess();
                            this.initUISortingOptions();
                            this.loadChIdentificationData();
                        }
                    }
                });
        } else {
            this.chData = this.domain.getChData();
            this.chsn = this.chData.chsn;
            this.chType = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChType();
            this.initUISortingOptions();
            this.loadChIdentificationData();
            this.serialsAlreadyAssigned = false;
            if (this.domain.isChCreating && this.domain.isShopFloorCh && this.domain.sfeWorkOrder) {
                // Creating new CH from ShopFloor
                this.chRecord.chnumber = '';
                this.chRecord.workOrder = this.domain.sfeWorkOrder.workOrder;
                this.chRecord.chPn = this.domain.sfeWorkOrder.partNumber;
                this.chRecord.chPnRev = this.domain.sfeWorkOrder.partRevision;
                this.chRecord.chPnDesc = this.domain.sfeWorkOrder.partDesc;
                this.chRecord.modLinkFrom = 'SFE';
                this.chRecord.modLinkTransactSn = 0;
                this.chRecord.chLotQty = this.domain.sfeWorkOrder.orderQty;
                this.chRecord.chQtyInsp = this.domain.sfeWorkOrder.orderQty;
                if (this.chRecord.chLotQty == 1) {
                    this.chRecord.chQtyCh = this.chRecord.chLotQty;
                } else {
                    this.chRecord.chQtyCh = null;
                }

                this.chRecord.workCenter = this.domain.sfeOperation.woOperationStepRecord.workCenter;
                this.chRecord.operationCode = this.domain.sfeOperation.woOperationStepRecord.operationCode;
                this.chRecord.stepOrder = this.domain.sfeOperation.woOperationStepRecord.stepOrder;
                this.chRecord.stepOrderSub = this.domain.sfeOperation.woOperationStepRecord.stepOrderSub;
                if (this.isSfeLinkedSerializedCh()) {
                    this.handleLinkedSerializedAssignment();
                }
            }
        }
    }

    isSfeLinkedSerializedCh() {
        return this.domain.isShopFloorCh && this.domain.sfeWorkOrder && this.domain.sfeWorkOrder.traceBySerialNumber == 'T';
    }

    handleLinkedSerializedAssignment() {
        if (this.chType.autoAllocateWoSn == "F") {
            this.openAllocateDeallocateWorkOrderModal(this.chRecord.workOrder, false);
        }
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsCHDrawer = {
            "connectWith": '#CHIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateChType(self);
            },
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#CHIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateChType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateChType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsQuantityView = {
            "connectWith": '#CHIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateChType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.quantityView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateChType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsCustomerIdentificationView = {
            "connectWith": '#CHIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateChType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.customerIdentificationView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateChType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsReportedByView = {
            "connectWith": '#CHIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateChType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.reportedByView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateChType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        if (!this.userData.isWebAdmin || !this.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            this.sortableOptionsCHDrawer = {
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
            this.sortableOptionsQuantityView = {
                "disabled": true,
            };
            this.sortableOptionsCustomerIdentificationView = {
                "disabled": true,
            };
            this.sortableOptionsReportedByView = {
                "disabled": true,
            };
        }
    }

    saveData() {
        if (this.validateRequiredFields()) {
            if (this.domain.isChCreating && !this.serialsAlreadyAssigned) {
                if (this.isSfeLinkedSerializedCh()) {
                    this.handleLinkedSerializedAssignment();
                } else {
                    this.popUpTracebilityModal();
                }
            } else {
                this.saveChDataToDb();
            }
        }
    }

    updateViews() {
        $log.info('updateViews');
        this.formatDate();
        this.populateCodes(this.lookUpUIElementById);
        this.chRecordOrig = angular.copy(this.chRecord);
        this.assignViewDataSources(this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView);
    }

    clickWarningYes() {
        // if (this.addingAssociatedWO) {
        //     this.deleteAssocWOClickYes();
        // } else {
        let index = this.savedDataWarningMsgs.indexOf(this.focusId);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }

        angular.element('#warningMessYesNoChIdent').modal('hide');
        this.showNextWarningMessage();
        // }
    }

    clickWarningNo() {
        angular.element('#warningMessYesNoChIdent').modal('hide');
        this.doFocus();
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0];
            // Have to handle FORCE_MATCHING_PART differently
            if (key == 'chRcvrWoPn') {
                this.warningMessage = this.vari[0].RCVR_WO_PN_WARN;
                this.focusId = 'chRcvrWoPn';
            } else {
                this.focusId = key;
                this.warningMessage = this.vari[0].YES_NO_VARIABLE;
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID]);
            }
            angular.element('#warningMessYesNoChIdent').modal('show');
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveChDataToDb();
            return true;
        }
    }

    IsJsonString(str) {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = message;
            angular.element('#warningMessChIdent').modal('show');
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let str = "";
            let errorMsg = "";

            Object.keys(errors).forEach(key => {
                if (errors[key] == 'V' || errors[key] == 'N') {
                    this.validData = false;
                    // Have to handle FORCE_MATCHING_PART differently
                    if (key == 'chRcvrWoPn') {
                        errorMsg = this.vari[0].RCVR_WO_PN_ERROR;
                        this.focusId = 'workOrder';
                    } else {
                        this.lookUpUIElementById[key].drawRedBorder = true;
                        str = this.vari[0].ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID]) + '\n';
                        if (this.focusId == "") {
                            this.focusId = key;
                        }
                    }
                } else {
                    this.savedDataWarningMsgs.push(key);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#warningMessChIdent').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    saveChDataToDb(cleanup) {
        if (this.domain.isChCreating || this.domain.isChUpdating || cleanup) {
            if (this.chRecord.chPo) {
                this.chRecord.chPo = (this.chRecord.chPo).toUpperCase();
            }
            this.chRecord.businessUnit = this.chRecord.businessUnit ? this.chRecord.businessUnit : this.userData.businessUnit;
            this.chRecord.chType = this.chRecord.chType ? this.chRecord.chType : this.domain.getChType().chType;
            this.chRecord.chTypeRev = this.chRecord.chTypeRev ? this.chRecord.chTypeRev : this.domain.getChType().typeRev;

            let chRecordParams = {};
            chRecordParams.chRecord = angular.copy(this.chRecord);
            if (chRecordParams.chRecord.chDateCreat) {
                chRecordParams.chRecord.chDateCreat = this.dateToFrmtDateDetailed(chRecordParams.chRecord.chDateCreat);
            } else {
                chRecordParams.chRecord.chDateCreat = $('#chDateCreat').val() ? this.dateToFrmtDateDetailed($('#chDateCreat').val()) : null;
            }
            if (chRecordParams.chRecord.chDateAware) {
                chRecordParams.chRecord.chDateAware = this.dateToFrmtDateDetailed(chRecordParams.chRecord.chDateAware);
            } else {
                chRecordParams.chRecord.chDateAware = $('#chDateAware').val() ? this.dateToFrmtDateDetailed($('#chDateAware').val()) : null;
            }
            this.chRecord.processDateWcl =  this.chRecord.processDateWcl ?  this.dateToFrmtDateDetailed( this.chRecord.processDateWcl) : null;

            chRecordParams.loginId = this.userData.loginId;
            chRecordParams.businessUnit = this.userData.businessUnit;
            chRecordParams.isChCreating = this.domain.isChCreating;
            chRecordParams.isChUpdating = this.domain.isChUpdating;
            chRecordParams.paDateCheckedStatus = this.paDateCheckedStatus;
            chRecordParams.isPaCommentsUpdating = this.isPaCommentsUpdating;
            if (chRecordParams.isPaCommentsUpdating) {
                chRecordParams.paComments = this.paUpdatedComments;
            }
            chRecordParams.chsn = this.chRecord.chsn ? this.chRecord.chsn : 0;
            if (this.domain.isChCreating || this.domain.serialsAddedToCh) {
                chRecordParams.isSerialized = false;
                if (this.isTraceBySerial == true || this.isTraceBySerial == 'T') {
                    chRecordParams.isSerialized = true;
                }
                chRecordParams.isLotControlled = false;
                if (this.isTraceByLotDateHeat == true || this.isTraceByLotDateHeat == 'T') {
                    chRecordParams.isLotControlled = true;
                }
                chRecordParams.serialsAddedAfterCreation = this.domain.serialsAddedToCh;
            }
            chRecordParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
            chRecordParams.serialMaster = this.serialMasterList;

            if (cleanup) {
                if (!chRecordParams.isChCreating) {
                    super.saveAndCleanup(chRecordParams, cleanup);
                }
            } else {
                this.chIdentificationService.saveChIdentification(chRecordParams)
                    .then(data => {
                        $log.info('Received: ', data);
                        let message = data.message;
                        if (message) {
                            this.handleValidationErrors(message);
                        } else {
                            this.getChRecordInfo(data).then(() => {
                                //Can not save cutom element data without CHSN
                                this.saveCustomElementsData();
                                super.chDataWasSaved();
                                if (this.domain.isShopFloorCh) {
                                    this.$scope.$emit('UPDATE_STEP_CH_STATUS');
                                }
                            });
                        }
                    });
            }
        }
    }

    getChRecordInfo(data) {
        let reqParams = {
            "chnumber":       data && data.chRecord ? data.chRecord.chnumber : this.chRecord.chnumber,
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "chsn":           data && data.chRecord ? data.chRecord.chsn : this.chRecord.chsn,
            "siteCode":       this.chRecord.siteCode,
            "supplierNumber": this.chRecord.chSupplier,
            "securityGroups": this.userData.securityGroups
        };

        return this.chIdentificationService.getChRecord(reqParams)
            .then(chData => {
                $log.info("getChRecord: ", chData);
                if (chData.message) {
                    this.warningMessage = chData.message;
                    angular.element('#warningMessChIdent').modal('show');
                } else {
                    let self = this;
                    self.dataLoading = true;
                    if (this.chRecord.chsn) {
                        this.domain.setChData(chData);
                        this.chRecord = chData.chRecord;
                        this.updateWithChRecord(this.chRecord);
                        this.formatDate();
                    } else {
                        this.domain.setChData(chData);
                        this.chRecord = chData.chRecord;
                        this.addNewChRecord(this.chRecord);
                        this.formatDate();
                    }
                    this.setAccess();
                    this.enableDisableFields();
                    // this.disableChQtyFldIfSerialized();

                    if (this.domain.isChUpdating) {
                        this.updateViews();
                        this.domain.isChUpdating = false;
                        this.isChUpdating = false;
                        this.domain.isChCreating = false;
                        this.domain.setChType({});
                        this.paDateCheckedStatus = null;
                        this.isPaCommentsUpdating = false;
                        this.paUpdatedComments = null;
                    } else {
                        this.domain.isChCreating = false;
                        this.domain.setChType({});
                        super.navigateToPage('chproductcomplaint');
                    }
                    if (this.userData.restrictSupplier) {
                        this.getDefaultContacts();
                    }
                    this.userAcceptedAllWarnings = false;
                    //Updating datasource may fire on change event
                    setTimeout(function () {
                        self.dataLoading = false;
                    }, 250);
                }
            });
    }

    cancelData() {
        this.chRecord = this.chData.chRecord = angular.copy(this.chRecordOrig);
        this.domain.isChUpdating = false;
        this.domain.isChCreating = false;
        this.updateViews();
        // this.$state.go('app.nonconformance.chlist');
        super.navigateToPage('chlist');
    }

    getDefaultContacts() {
        if (this.chRecord && this.chRecord.chSupplier) {
            let params = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     this.isNullOrEmpty(this.chRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.chRecord.siteCode,
                "businessUnit": this.chRecord.businessUnit
            };

            this.dataService.getSupplierDefaultContacts(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element('#warningMessChIdent').modal('show');
                } else {
                    if (data.data.contactList.length > 0) {
                        this.domain.defaultContacts[0] = data.data.contactList[0];
                        if (data.data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        if (this.chData.message) {
            this.warningMessage = this.chData.message;
            angular.element('#warningMessChIdent').modal('show');
        }
    }

    setIsStatusViewOnly(disabled) {
        this.isStatusViewOnly = disabled;
        if (this.isStatusViewOnly) {
            if (this.chRecord && this.chRecord.chsn > 0) {
                super.unlockCh(this.chRecord.chsn);
            }
        }
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly || super.objectIsEmpty(this.chRecord);
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            if (this.focusId == 'chRcvrWoPn') {
                this.focusId = 'workOrder';
            }

            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    isElementValid(element) {
        $log.info("isElementValid --> " + element);

        if (element.isRequired &&
            ((element.isCustomElement && this.isNullOrEmpty(this.customElementData[element.bindValue])) ||
                (!element.isCustomElement && element.elementType !== 'number' && this.isNullOrEmpty(this.chRecord[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.chRecord[element.bindValue] == undefined || this.chRecord[element.bindValue] <= 0)) ||
                        (typeof element.minimum === 'number' && this.chRecord[element.bindValue] < element.minimum)
                    )))) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID]);
                this.focusId = element.id;
            }
        } else {
            this.lookUpUIElementById[element.id].drawRedBorder = false;
        }
    }

    validateRequiredFields() {
        this.validData = true;
        this.focusId = "";
        let self = this;

        self.criticalView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.quantityView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.reportedByView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.customerIdentificationView.forEach(function (element) {
            self.isElementValid(element);
        });

        if (!this.validData) {
            angular.element('#warningMessChIdent').modal('show');
            return false;
        }

        return true;
    }

    setTraceableByPart(self, partObject) {
        self.isTraceBySerial = partObject.traceBySerialNumber == 'T' ? true : false;
        let traceByLot = partObject.traceByLotCode == 'T' ? true : false;
        let traceByDate = partObject.traceByDateCode == 'T' ? true : false;
        let traceByHeat = partObject.traceByHeatCode == 'T' ? true : false;
        self.isTraceByLotDateHeat = traceByLot || traceByDate || traceByHeat;
        self.isTraceByNone = !(self.isTraceBySerial || self.isTraceByLotDateHeat);
    }

    popUpTracebilityModal() {
        // if (this.chRecord.workOrder) {
        //     let foundSerial = false;
        //     let params = {
        //         workOrder: this.chRecord.workOrder,
        //         businessUnit: this.userData.businessUnit
        //     };
        //     this.workOrderSerials = [];
        //     let self = this;
        //     this.chIdentificationService.getWoSerialNumbers(params).then(data => {
        //         $log.info("getWoSerialNumbers: ", data);
        //         if (data.message) {
        //             self.warningMessage = self.getVariMessage(data.message);
        //             angular.element('#warningMessChIdent').modal('show');
        //         } else {
        //             for (let entry of data.snTransCurrList) {
        //                 let serialNumObj = {
        //                     "serialNumber": entry.serialnum
        //                 };
        //                 self.workOrderSerials.push(serialNumObj);
        //                 foundSerial = true;
        //             }
        //             console.log(`SERIALS: ${JSON.stringify(self.workOrderSerials)}`);
        //             if (foundSerial) {
        //                 self.isTraceBySerial = true;
        //                 self.isTraceByLotDateHeat = false;
        //                 self.isTraceByNone = false;
        //                 //TODO - Rework
        //                 // if (self.chType.promptForTraceability == 'T') {
        //                     angular.element('#tracebility').modal('show');
        //                 // } else {
        //                 //     self.clickOkOnTraceModal();
        //                 // }
        //             } else if (self.chRecord.chPn) {
        //                 // check trace by on item master
        //                 let p1 = {
        //                     "partNumber": self.chRecord.chPn,
        //                     "businessUnit": self.userData.businessUnit
        //                 }
        //                 self.chIdentificationService.getItemMaster(p1).then(data1 => {
        //                     $log.info("getItemMaster: ", data1);
        //                     if (data1.message) {
        //                         self.warningMessage = self.getVariMessage(data1.message);
        //                         angular.element('#warningMessChIdent').modal('show');
        //                     } else {
        //                         let part = data1.itemMaster;
        //                         if (part) {
        //                             self.setTraceableByPart(self, part);
        //                         } else {
        //                             self.isTraceBySerial = false;
        //                             self.isTraceByLotDateHeat = false;
        //                             if (self.isTraceByLotDateHeatDisabled) {
        //                                 self.isTraceByLotDateHeat = true;
        //                                 self.isTraceByNone = false;
        //                             }
        //                             if (self.isTraceBySerialDisabled) {
        //                                 self.isTraceBySerial = true;
        //                                 self.isTraceByNone = false;
        //                             }
        //                         }
        //                         if (self.chType.promptForTraceability == 'T') {
        //                             angular.element('#tracebility').modal('show');
        //                         } else {
        //                             self.clickOkOnTraceModal();
        //                         }
        //                     }
        //                 });
        //             } else {
        //                 self.isTraceBySerial = false;
        //                 self.isTraceByLotDateHeat = false;
        //                 if (self.isTraceByLotDateHeatDisabled) {
        //                     self.isTraceByLotDateHeat = true;
        //                     self.isTraceByNone = false;
        //                 }
        //                 if (self.isTraceBySerialDisabled) {
        //                     self.isTraceBySerial = true;
        //                     self.isTraceByNone = false;
        //                 }
        //                 if (self.chType.promptForTraceability == 'T') {
        //                     angular.element('#tracebility').modal('show');
        //                 } else {
        //                     self.clickOkOnTraceModal();
        //                 }
        //             }

        //         }
        //     });
        // } else {
        this.isTraceBySerial = false;
        // this.isTraceByLotDateHeat = false;
        // if (this.isTraceByLotDateHeatDisabled) {
        //     this.isTraceByLotDateHeat = true;
        //     this.isTraceByNone = false;
        // }
        // if (this.isTraceBySerialDisabled) {
        //     this.isTraceBySerial = true;
        //     this.isTraceByNone = false;
        // }
        // if (this.chType.promptForTraceability == 'T') {
        angular.element('#tracebility').modal('show');
        // } else {
        //     this.clickOkOnTraceModal();
        // }
        // }
    }

    clickOkOnTraceModal() {
        // this.isTraceBySerial = isSerialized? isSerialized : false;
        this.setDomainTracebility();
        if (this.isTraceBySerial) {
            this.createSerial();
        } else {
            this.saveChDataToDb();
        }
    }

    createSerial() {
        //Modal for Serial Number generation
        this.disOkRemoveSerialBtn = true;
        angular.element('#traceBySerial').modal('show');
        this.chPn = this.chRecord.chPn;
        this.loadTraceBySerialGrid();
    }

    getSerialCreate() {
        let params = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.chRecord.businessUnit,
        };

        this.dataService.getChSerialProduct(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                angular.element('#warningMessChIdent').modal('show');
            } else {
                this.chSerialProductList = data.data.chSerialProductList;
                this.chSerialMasterList =  data.data.chSerialMasterList;

                for (let i = 0; i < this.chSerialMasterList.length; i++) {
                    this.chSerialMasterList[i].serialNumber = this.chSerialMasterList[i].sn;
                }
                this.traceBySerialGridData =  this.chSerialMasterList;
                this.createSerial();
            }
        });
    }

    canViewSerial() {
        if (this.chRecord && this.chRecord.chStatus == "NEW" && this.chRecord.chsn > 0) {
            return true;
        }
    }

    setDomainTracebility() {
        this.domain.setIsChSerialized(this.isTraceBySerial);
    }

    traceBySerialOk() {
        // validation
        if (!this.disSerial || this.traceBySerialGridData.length > 0) {
            this.domain.isChUpdating = true;
            this.isChUpdating = true;
            this.isTraceBySerial = true;
            this.domain.serialsAddedToCh = true;
        }
        if (this.isSerialRemoved) {
            if (this.traceBySerialGridData.length == 0) {
                this.disOkRemoveSerialBtn = true;
            } else {
                this.disOkRemoveSerialBtn = false;
            }
        }
        $log.info('traceBySerialOk');
        if (this.validateTraceBySerial()) {
            angular.element('#traceBySerial').modal('hide');
            this.processNextFromSerialModel();
            this.isSerialRemoved = false;
        }
    }

    processNextFromSerialModel() {
        this.chRecord.chQtyCh = this.traceBySerialGridData.length;
        // if (this.isTraceByLotDateHeat) {
        //     angular.element('#traceBySerial').modal('hide');
        //     angular.element('#traceByLot').modal('show');
        //     this.loadTraceByLotGrid();
        // } else {
        this.populateChSerialMaster(this.traceBySerialGridData);
        this.saveChDataToDb();
        // }
    }

    traceBySerialClick() {
        this.isTraceByNone = false;
        if (this.isTraceBySerial == false && this.isTraceByLotDateHeat == false) {
            this.isTraceByNone = true;
        }
    }

    clearTraceBySerialFields() {
        this.serialPattern = "";
        this.startSerialNum = "";
        this.endSerialNum = "";
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        this.getSerialsFromFile().then((serials) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.traceBySerialGridData.map(item => item.serialNumber),
                    "serialPattern":         this.serialPattern,
                    "quantity":              this.chRecord.chLotQty,
                    "moduleType":            'CH',
                    "businessUnit":          this.userData.businessUnit
                };
                this.dataService.validateSerialNumbers(params).then(data => {
                    if (data.data.message) {
                        this.invalidSerialRange = true;
                        this.invalidSerialRangeMessage = this.getVariMessage(data.data.message);
                        if (data.data.message == 'SERIAL_IS_TOO_LONG') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.data.errorSerial);
                        } else if (data.data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.data.errorSerial);
                            this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.data.errorPattern);
                        }
                    } else {
                        for (let serial of data.data.serialNumbers) {
                            this.traceBySerialGridData.push({
                                "serialNumber": serial
                            });
                            this.disOkRemoveSerialBtn = false;
                        }
                        this.numberOfSn = this.traceBySerialGridData.length;
                        this.domain.shouldAutoAllocateSerial = true;
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange = true;
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    generateSerialNums() {
        let serialsList = this.traceBySerialGridData;
        this.numberOfSn = serialsList.length;
        let params = {
            "serialPattern":  this.serialPattern,
            "startingSerial": this.startSerialNum,
            "endingSerial":   this.endSerialNum,
            "quantity":       this.chRecord.chLotQty && this.chRecord.chLotQty > 0 ? this.chRecord.chLotQty - serialsList.length : 0
        };

        this.dataService.getSerialNumberRange(params).then(data => {
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';

            if (data.data.message) {
                this.invalidSerialRange = true;
                switch (data.data.messageCode) {
                    case 1: {
                        let msg = this.vari[0].SN_END_MATCH_EXPECTED;
                        this.invalidSerialRangeMessage = msg.replace("%1%", data.data.messageText);
                        break;
                    }
                    case 2:
                        this.invalidSerialRangeMessage = this.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    case 3:
                        this.invalidSerialRangeMessage = this.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    case 5:
                        this.invalidSerialRangeMessage = data.data.message + " " + data.data.messageText;
                        break;
                    case 6:
                        this.invalidSerialRangeMessage = this.vari[0][data.data.message] + " " + data.data.messageText;
                        break;
                    default:
                        this.invalidSerialRangeMessage = this.getVariMessage(data.data.message);
                }
            } else {
                if (!this.chRecord.chLotQty || data.data.serialNumbers.length + this.numberOfSn <= this.chRecord.chLotQty) {
                    let serialNum = '';
                    for (let i = 0; i < data.data.serialNumbers.length; i++) {
                        serialNum = data.data.serialNumbers[i];
                        let serialNumObj = {
                            "serialNumber": serialNum
                        };
                        serialsList.push(serialNumObj);
                        this.disOkRemoveSerialBtn = false;
                    }

                    this.traceBySerialGridData = serialsList;
                    this.numberOfSn = this.traceBySerialGridData.length;
                    this.domain.shouldAutoAllocateSerial = true;
                } else {
                    this.invalidSerialRange = true;
                    this.invalidSerialRangeMessage = this.getVariMessage('SERIAL_NUMBERS_MUST_BE_LESS_THAN_OR_EQUAL_TO_THE_LOT_QUANTITY');
                }
            }
        });
    }

    removeSerialNum() {
        if (this.traceBySerialGridSelectedData) {
            if (this.chSerialProductList && this.chSerialProductList.length > 0 && this.traceBySerialGridSelectedDataByTransSn && this.traceBySerialGridSelectedDataByTransSn.length > 0) {
                for ( let k = 0; k < this.chSerialProductList.length; k++ ) {
                    if ( this.traceBySerialGridSelectedDataByTransSn.includes(this.chSerialProductList[k].sn)) {
                        this.warningMessage = this.vari[0].TRACEABILITY_ALLOCATED_TO_SERIAL_CH;
                        angular.element('#warningMessChIdent').modal('show');
                        return;
                    }
                }
            }

            let currentSerialList = lodash.cloneDeep(this.traceBySerialGridData);
            for (let i = 0; i < currentSerialList.length; i++) {
                if (this.traceBySerialGridSelectedData.includes(currentSerialList[i].serialNumber)) {
                    let index = this.traceBySerialGridData.findIndex(row => {
                        return row.serialNumber == currentSerialList[i].serialNumber;
                    });
                    if (index >= 0) {
                        this.traceBySerialGridData.splice(index, 1);
                    }
                }
            }

            this.isSerialRemoved = true;
            getGridInstance(this.traceBySerialGridContainer).refresh();
        } else {
            this.warningMessage = this.vari[0].PLEASE_SELECT_THE_SERIAL_NUMBER;
            angular.element('#warningMessChIdent').modal('show');
        }
    }

    validateTraceBySerial() {
        if (this.traceBySerialGridData.length < this.chRecord.chQtyCh) {
            this.warningMessForSerial = this.vari[0].SERIAL_NUMS_LESS_THAN_COMPLAINT;
            angular.element('#traceBySerial').modal('hide');
            angular.element('#warningMessForSerial').modal('show');
            return false;
        } else if (this.traceBySerialGridData.length > this.chRecord.chQtyCh) {
            this.warningMessForSerial = this.vari[0].SERIAL_NUMS_CANNOT_BE_GREATER_THAN_COMPLAINT_QTY;
            angular.element('#traceBySerial').modal('hide');
            angular.element('#warningMessForSerial').modal('show');
            return false;
        }
        return true;
    }

    warningMessForLotClickOk() {
        angular.element('#warningMessForLot').modal('hide');
        angular.element('#traceByLot').modal('show');
    }

    warningMessForSerialClickCancel() {
        angular.element('#warningMessForSerial').modal('hide');
        angular.element('#traceBySerial').modal('show');
    }

    warningMessForSerialClickOk() {
        if (this.traceBySerialGridData.length > this.chRecord.chQtyCh) {
            angular.element('#warningMessForSerial').modal('hide');
            angular.element('#traceBySerial').modal('show');
        } else if (this.traceBySerialGridData.length < this.chRecord.chQtyCh) {
            angular.element('#warningMessForSerial').modal('hide');
            if (this.traceBySerialGridData.length == 0) {
                // this.warningMessForSerialRequired = this.vari[0].SERIAL_REQUIRED;
                // angular.element('#warningMessForSerialRequired').modal('show');
                let msg = this.vari[0].NO_SERIAL_NUMBER_WARN;
                this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response=>{
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.processNextFromSerialModel();
                    }
                });
            } else {
                this.processNextFromSerialModel();
            }
        }
    }

    warningMessForSerialRequiredClickOk() {
        angular.element('#warningMessForSerialRequired').modal('hide');
        angular.element('#traceBySerial').modal('show');
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        let self = this;
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.chType.chType,
                "typeRev":      this.chType.typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.quantityView, uiLayoutObj.customerIdentificationView, uiLayoutObj.reportedByView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.quantityView) {
                            this.quantityView = this.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.customerIdentificationView) {
                            this.customerIdentificationView = this.mergeUiLayout(uiLayoutObj.customerIdentificationView, this.customerIdentificationView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.reportedByView) {
                            this.reportedByView = this.mergeUiLayout(uiLayoutObj.reportedByView, this.reportedByView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.CHDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.CHDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.chType.chType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView);
                let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.setAccess();
                this.enableDisableFields();

                if (!this.canEditThisRecord(this.chRecord)) {
                    this.setScreenViewOnly();
                }

                if (this.chRecord && this.chRecord.chsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.chRecord.chsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessChIdent').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessChIdent').modal('show');
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.chRecord);
                            }
                        }
                    });
                }
                if (this.isFromChUIConfig) {
                    this.uiConfigSetup(); //Only for ChType maintenance
                }
                this.loadCustomElementsData();
                this.updateViews();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.quantityView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.customerIdentificationView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.reportedByView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    setAccess() {
        if (this.isFromChUIConfig) {
            this.setIsStatusViewOnly(true);
        } else {
            let userCanEdit = (this.domain.userHasEditAccess && this.chRecord && this.chRecord.chStatus &&
                    (this.domain.isChCreating || (this.chData && !this.chData.recordAlreadyLocked)) && this.domain.relatedChTypeAllowsEdit &&
                    (this.chRecord.businessUnit && this.chRecord.businessUnit == this.userData.businessUnit));
            this.canEditWithoutReverse = false;
            this.canEditThisStatus = false;
            if (userCanEdit) {
                this.canEditThisStatus = (this.chRecord.chStatus == "NEW" || this.chRecord.chStatus == "WC");
                if (!this.canEditThisStatus) {
                    switch (this.chRecord.chStatus) {
                        case "VD":
                            this.canEditWithoutReverse = false;
                            break;
                        case "CLS":
                            this.canEditWithoutReverse = (this.chPwAdmin.alwEditWoRevCls == 'T') ? true : false;
                            break;
                        default:
                            this.canEditWithoutReverse = (this.chPwAdmin.alwEditWoRev == 'T') ? true : false;
                    }
                }
            }
            if (!userCanEdit || !this.canEditThisStatus || (this.userData.restrictSupplier && this.chRecord.chWhoResp && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.chRecord.chWhoResp, this.enums.MODULE_NAME.CH))) {
                this.setScreenViewOnly();
            }
        }
    }

    /** Set element state based on CH type */
    setElementState(element, readOnlyValue, validateValue, forceRequired, editWoRevValue) {
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !(this.canEditThisStatus || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse));
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isViewOnlyUser = this.domain.userHasViewAccessForChType;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D' && !(element == "fracasIdentifier" && this.chPwAdmin.allowFracasReporting != 'T')) {
            let alreadyHidden = false;
            for (let i = 0; i < this.CHDrawerView.length; i++) {
                let hiddenElement = this.CHDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById[element].isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.criticalView = this.criticalView.filter(function (el) {
                    return el.id != element;
                });
                this.quantityView = this.quantityView.filter(function (el) {
                    return el.id != element;
                });
                this.customerIdentificationView = this.customerIdentificationView.filter(function (el) {
                    return el.id != element;
                });
                this.reportedByView = this.reportedByView.filter(function (el) {
                    return el.id != element;
                });
                this.CHDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        let lotQtyReadonly = (this.chType.lockChLotQty == 'T' && !this.domain.isChCreating) || (this.chType.lockChLotQty == 'T' && this.isFromChUIConfig) ? 'T' : 'F';
        this.setElementState("chSummary", "F", "O", this.chType.forceChSummary);
        this.setElementState("chQtyCh", "F", "O", this.chType.reqComplaintQuantity);
        this.setElementState("customerNumber", this.userData.restrictCustomer ? "T" : "F", this.chType.customerValidate, "F");
        this.setElementState("customerType", this.userData.restrictCustomer ? "T" : "F", this.chType.customerTypeValidate, "F");
        this.setElementState("sourceCode", "F", this.chType.sourceValidate, "F");
        this.setElementState("fracasIdentifier", "F", this.chPwAdmin.allowFracasReporting == 'T' ? this.chType.validateFracasIdentifier : "D", "F", !this.isFromChUIConfig ? "T" : "F");
        this.setElementState("institution", "F", this.chType.institutionValidate, this.chType.reqInstitution);
        // this.disableChQtyFldIfSerialized();
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setScreenViewOnly();
    }

    /**When user click on validation icons for ChType setup, it doesn't update the actual value in ChType object. So we have to manualy update the ChType in domain object */
    updateChType(scope) {
        let self = scope;
        if (self.chTypeDomain && !self.chTypeDomain.isScreenReadOnly) {
            self.updateCustomElementValidations(self);
            self.chType.forceChSummary = self.lookUpUIElementById.chSummary.forceRequired ? "T" : "F";
            self.chType.reqComplaintQuantity = self.lookUpUIElementById.chQtyCh.forceRequired ? "T" : "F";
            self.chType.customerValidate = self.lookUpUIElementById.customerNumber.validationType;
            self.chType.customerTypeValidate = self.lookUpUIElementById.customerType.validationType;
            self.chType.sourceValidate = self.lookUpUIElementById.sourceCode.validationType;
            self.chType.validateFracasIdentifier = self.lookUpUIElementById.fracasIdentifier.validationType;
            self.chType.institutionValidate = self.lookUpUIElementById.institution.validationType;
            self.chType.reqInstitution = self.lookUpUIElementById.institution.forceRequired ? "T" : "F";

            self.chTypeDomain.recordEdited = true;
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the chType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateChType);
    }

    assignViewDataSources(criticalView, quantityView, customerIdentificationView, reportedByView, CHDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(customerIdentificationView);
        this.assignUILayoutDataSources(quantityView);
        this.assignUILayoutDataSources(reportedByView);
        this.assignUILayoutDataSources(CHDrawerView);
    }

    dataModified() {
        if (this.chRecord.chsn && !this.dataLoading) {
            this.domain.isChUpdating = true;
            //Lock the record
            if (this.domain.lockedChsn != this.chRecord.chsn) {
                super.lockCh(this.chRecord.chsn);
            }
        }
    }

    checkChQuantity() {
        // if (this.workOrder && this.workOrder.orderQty > 0) {
        //     if (!this.chRecord.chLotQty) {
        //         // default to WO orderQty if not already filled
        //         this.chRecord.chLotQty = this.workOrder.orderQty;
        //     }
        //     if (this.chRecord.chLotQty == 1) {
        //         this.chRecord.chQtyCh = this.chRecord.chLotQty;
        //     }
        //     if (this.chRecord.chRecNum == 1) {
        //         this.chRecord.chQtyCh = this.chRecord.chRecNum;
        //     }
        //     // keep from being bigger than WO OrderQty
        //     if (this.chRecord.chLotQty && this.chRecord.chLotQty > this.workOrder.orderQty) {
        //         this.chRecord.chLotQty = this.workOrder.orderQty;
        //     }
        //     if (this.chRecord.chQtyInsp && this.chRecord.chQtyInsp > this.workOrder.orderQty) {
        //         this.chRecord.chQtyInsp = this.workOrder.orderQty;
        //     }
        //     if (this.chRecord.chQtyCh && this.chRecord.chQtyCh > this.workOrder.orderQty) {
        //         this.chRecord.chQtyCh = this.workOrder.orderQty;
        //     }
        // }
    }

    nullIfNotPos(num) {
        if (isNaN(num) || num < 0) {
            return null;
        }
        return num;
    }

    positiveValue() {
        this.chRecord.chLotQty = this.nullIfNotPos(this.chRecord.chQtyCh);
        this.chRecord.chQtyCh = this.nullIfNotPos(this.chRecord.chQtyCh);
        // this.checkChQuantity();
    }

    defaultUiFields() {
        this.CHDrawerView = [

        ];

        this.criticalView = [ {
            "id":                      "chSummary",
            "elementType":             "textareaForTextSummary",
            "displayLabelID":          "CH_SUMMARY",
            "isVisible":               true,
            "isReadOnly":              false,
            "isRequired":              true,
            "drawRedBorder":           false,
            "dataSourceName":          "chRecord",
            "maxlength":               255,
            "bindValue":               "chSummary",
            "ngChangeEventName":       "dataModified",
            "zoomMemoEventName":       "openZoomMemoForm",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "isSummaryElement":        true,
            "helpdoc_key":             "SUMMARY"
        },
        {
            "id":                      "chAuthor",
            "elementType":             "input",
            "displayLabelID":          "AUTHOR",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "chRecord",
            "bindValue":               "chAuthor",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownAuthor",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "AUTHOR"
        },
        {
            "id":                      "chDateCreat",
            "elementType":             "date",
            "displayLabelID":          "DATE_CREATED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "chRecord",
            "bindValue":               "chDateCreat",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DATE_CREATED"
        },
        {
            "id":                      "chDateAware",
            "elementType":             "date",
            "displayLabelID":          "DATE_AWARE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "chRecord",
            "bindValue":               "chDateAware",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DATE_AWARE"
        },
        {
            "id":                      "processDateWcl",
            "elementType":             "date",
            "displayLabelID":          "DATE_CLOSED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "chRecord",
            "bindValue":               "processDateWcl",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DATE_CLOSED"
        },
        {
            "id":                      "product",
            "elementType":             "checkbox",
            "displayLabelID":          "PRODUCT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "chRecord",
            "bindValue":               "product",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PRODUCT_CB"
        },
        {
            "id":                      "systemic",
            "elementType":             "checkbox",
            "displayLabelID":          "SYSTEMIC",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "chRecord",
            "bindValue":               "systemic",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SYSTEMIC"
        }
        ];

        this.quantityView = [
            {
                "id":                      "chQtyCh",
                "elementType":             "number",
                "displayLabelID":          "COMPLAINT_QTY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "chQtyCh",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "numMinValue":             0,
                "ngBlurEventName":         "positiveValue",
                "helpdoc_key":             "COMPLAINT_QTY"
            }
        ];

        this.reportedByView = [
            {
                "id":                      "reportedByName",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "NAME",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByName",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "80",
                "helpdoc_key":             "NAME"
            },
            {
                "id":                      "reportedByOccup",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "TITLE_OCCUPATION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByOccup",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "30",
                "helpdoc_key":             "TITLE_OCCUPATION"
            },
            {
                "id":                      "reportedByAddr1",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ADDRESS_1",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByAddr1",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "35",
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "reportedByAddr2",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ADDRESS_2",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByAddr2",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "35",
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "reportedByAddr3",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ADDRESS_3",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByAddr3",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "35",
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "reportedByPhone",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "PHONE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByPhone",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "25",
                "helpdoc_key":             "PHONE"
            },
            {
                "id":                      "reportedByFax",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "FAX",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByFax",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "25",
                "helpdoc_key":             "FAX"
            },
            {
                "id":                      "reportedByEmail",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "EMAIL",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByEmail",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "100",
                "helpdoc_key":             "EMAIL_ADDRESS"
            },
            {
                "id":                      "reportedByCity",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "CITY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByCity",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "25",
                "helpdoc_key":             "CITY"
            },
            {
                "id":                      "reportedByState",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "STATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByState",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "2",
                "helpdoc_key":             "STATE"
            },
            {
                "id":                      "reportedByZip",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ZIP_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "reportedByZip",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "ZIP"
            },
            {
                "id":                      "sourceCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SOURCE_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "sourceCode",
                "ngChangeEventName":       "dataModified",
                "dropdownselection":       "sourceCodeList",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "SOURCE_CODE"
            },
            {
                "id":                      "fracasIdentifier",
                "elementType":             "dropdown",
                "displayLabelID":          "FRACAS_IDENTIFIER",
                "isVisible":               this.chPwAdmin.allowFracasReporting == 'T',
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "fracasIdentifier",
                "dropdownselection":       "fracasIdentifierList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FRACAS_IDENTIFIER"
            }
        ];

        this.customerIdentificationView = [
            {
                "id":                      "customerNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerNumber",
                "ngClickEventName":        "openCustomerFindForm",
                "ngChangeEventName":       "loadCustomerDetails",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CUSTOMER_NUM"
            },
            {
                "id":                      "customerType",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CUSTOMER_TYPE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "dropdownselection":       "customerTypeList",
                "bindValue":               "customerType",
                "codePropertyName":        "customerType",
                "descriptionPropertyName": "customerTypeDesc",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CUSTOMER_TYPE"
            },
            {
                "id":                      "customerName",
                "elementType":             "input",
                "displayLabelID":          "CUSTOMER_NAME",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerName",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "80",
                "helpdoc_key":             "CUSTOMER_NAME"
            },
            {
                "id":                      "customerPhone",
                "elementType":             "input",
                "displayLabelID":          "PHONE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerPhone",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "25",
                "helpdoc_key":             "PHONE"
            },
            {
                "id":                      "customerAddr1",
                "elementType":             "input",
                "displayLabelID":          "ADDRESS_1",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerAddr1",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "35",
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "customerAddr2",
                "elementType":             "input",
                "displayLabelID":          "ADDRESS_2",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerAddr2",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "35",
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "customerAddr3",
                "elementType":             "input",
                "displayLabelID":          "ADDRESS_3",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerAddr3",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "35",
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "customerAddr4",
                "elementType":             "input",
                "displayLabelID":          "ADDRESS_4",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerAddr4",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "35",
                "helpdoc_key":             "ADDRESS"
            },
            {
                "id":                      "customerCity",
                "elementType":             "input",
                "displayLabelID":          "CITY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerCity",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "25",
                "helpdoc_key":             "CITY"
            },
            {
                "id":                      "customerFax",
                "elementType":             "input",
                "displayLabelID":          "FAX",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerFax",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "25",
                "helpdoc_key":             "FAX"
            },
            {
                "id":                      "customerCountry",
                "elementType":             "input",
                "displayLabelID":          "COUNTRY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerCountry",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "30",
                "helpdoc_key":             "COUNTRY"
            },
            {
                "id":                      "customerEmail",
                "elementType":             "input",
                "displayLabelID":          "EMAIL",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerEmail",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "100",
                "helpdoc_key":             "EMAIL_ADDRESS"
            },
            {
                "id":                      "institution",
                "elementType":             "input",
                "displayLabelID":          "INSTITUTION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "institution",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               "40",
                "helpdoc_key":             "INSTITUTION"
            },
            {
                "id":                      "customerContact",
                "elementType":             "input",
                "displayLabelID":          "CONTACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerContact",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "90",
                "helpdoc_key":             "CONTACT"
            },
            {
                "id":                      "customerState",
                "elementType":             "input",
                "displayLabelID":          "STATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerState",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "2",
                "helpdoc_key":             "STATE"
            },
            {
                "id":                      "customerZip",
                "elementType":             "input",
                "displayLabelID":          "ZIP_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerZip",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "ZIP"
            },
            {
                "id":                      "customerHostAddressId",
                "elementType":             "input",
                "displayLabelID":          "HOST_ADDRESS_ID",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chRecord",
                "bindValue":               "customerHostAddressId",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               "20",
                "helpdoc_key":             "HOST_ADDRESS_ID"
            }
        ];
        if (!this.userData.isWebAdmin || !this.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            this.disableValidationIcons(this.CHDrawerView);
            this.disableValidationIcons(this.criticalView);
            this.disableValidationIcons(this.quantityView);
            this.disableValidationIcons(this.reportedByView);
            this.disableValidationIcons(this.customerIdentificationView);
        }

        if (this.isFromChUIConfig && this.chTypeDomain) {
            [ ...this.criticalView,
                ...this.quantityView,
                ...this.reportedByView,
                ...this.customerIdentificationView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "chTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadChIdentificationData() {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the CH information to the UI: Fields, grids and the CH Objective attachment bar. */
    bindDataToScreen() {
        this.chRecord = this.chData.chRecord ? this.chData.chRecord : this.chRecord;
        this.populateCodes();
        this.chRecord.businessUnit = this.chRecord.businessUnit ? this.chRecord.businessUnit : this.userData.businessUnit;
        // getDefaultContacts
        if (this.userData.restrictSupplier) {
            //this.chRecord.businessUnit = this.userData.businessUnit;
            this.getDefaultContacts();
        }
        if (this.domain.isChCreating && !this.isFromChUIConfig) {
            this.chRecord.chAuthor = this.userData.loginId;
            this.chRecord.chWhoResp = this.userData.loginId;
            this.chRecord.chDateCreat = this.getCurrentDate();
            this.chRecord.chDateAware = this.getCurrentDate();
            this.chRecord.customerNumber = this.userData.restrictCustomer;
            this.chRecord.customerType = this.chType.dfltCustomerType;
            this.chRecord.sourceCode = this.chType.dfltSourceCode;
            this.chRecord.chQtyCh = this.chType.dfltChQtyCh;
            //this.chRecord.chLotQty = this.chType.dfltChLotQty;
            this.chRecord.chnumber = this.chType.chType + '-NEW';
            this.chRecord.systemic = "T";
            this.chRecord.chStatus = 'NEW';
            this.chRecord.chRev = 'A';
            this.chRecord.revision = 1;
            this.setHeaderInfo( this.chRecord, this.parentScope );
        }
        this.formatDate();
        this.loadUILayout();
        this.serialTracebility();
    }

    serialTracebility() {
        if (this.domain && this.domain.chData && this.domain.chData.chRecord && this.domain.chData.chRecord.chStatus == "NEW") {
            if (this.domain.chData.chRecord.chSerials == "T") {
                this.disSerial = false;
            } else {
                this.disSerial = true;
            }
        } else {
            this.disSerial = true;
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.chRecord.chDateCreat = this.chRecord.chDateCreat ? this.frmtDateToDate(this.chRecord.chDateCreat) : null;
        this.chRecord.chDateAware = this.chRecord.chDateAware ? this.frmtDateToDate(this.chRecord.chDateAware) : null;
        this.chRecord.processDateWcl =  this.chRecord.processDateWcl ?  this.frmtDateToDate( this.chRecord.processDateWcl) : null;
    }

    populateCodes() {
        let self = this;
        if (this.chData.customerTypes) {
            this.chRecord.customerTypeList = this.chData.customerTypes;
        } else {
            let params = {
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getCustomerTypeList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    self.chRecord.customerTypeList = data.data.customerTypeList;
                }
            });
        }
        if (this.chRecord.customerTypeList) {
            this.chRecord.customerTypeList.sort((a, b) => (a.customerType > b.customerType) ? 1 : -1);
        }

        if (this.chType.validateFracasIdentifier != 'V') {
            this.chRecord.fracasIdentifierList = [ "" ];
        } else {
            this.chRecord.fracasIdentifierList = [];
        }

        if (!super.objectIsEmpty(this.chData) && this.chData.gFracasIdentifierList) {
            this.chData.gFracasIdentifierList.forEach(function (code) {
                self.chRecord.fracasIdentifierList.push(code.fracasIdentifier);
            });
        } else {
            let params = {
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getFracasIdentifierList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    data.data.fracasIdentifierStringList.forEach(function (code) {
                        self.chRecord.fracasIdentifierList.push(code);
                    });
                }
            });
        }

        this.chRecord.fracasIdentifierList.sort();
        this.chRecord.sourceCodeList = [ "" ];

        if (!super.objectIsEmpty(this.chData) && this.chData.sourceCodes) {
            this.chData.sourceCodes.forEach(function (code) {
                self.chRecord.sourceCodeList.push(code.sourceCode);
            });
        } else {
            let params = {
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getSourceCodeList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    self.chData.sourceCodes = data.data.sourceList;
                    data.data.sourceList.forEach(function (code) {
                        self.chRecord.sourceCodeList.push(code.sourceCode);
                    });
                }
            });
        }
        this.chRecord.sourceCodeList.sort();
    }

    getCurrentDate() {
        let currentDate = new Date();
        return currentDate;
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        //First save CH Type then use new revision of CH type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        // this.saveChType().then(success => {
        //     if (success) {
        this.domain.setChType( this.chTypeDomain.currentSelectedRecord );
        this.chType = this.domain.getChType();
        this.updateRecordsToElementsRelation();
        let chType = this.chType.chType;
        let typeRev = this.chType.typeRev;
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let quantityView = this.getViewWithoutDataSources(this.quantityView);
        let customerIdentificationView = this.getViewWithoutDataSources(this.customerIdentificationView);
        let reportedByView = this.getViewWithoutDataSources(this.reportedByView);
        let CHDrawerView = this.getViewWithoutDataSources(this.CHDrawerView);

        let uiLayout = { "criticalView": criticalView, "quantityView": quantityView, "customerIdentificationView": customerIdentificationView, "reportedByView": reportedByView, "adminDrawerView": CHDrawerView };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     chType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element('#warningMessChIdent').modal('show');
            }
        });
        //     }
        // });
    }

    getCurrentDBTime() {
        this.dataService.getCurrentDBTime().then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMessChIdent').modal('show');
            } else {
                if (data.currentDate) {
                    return data.currentDate;
                }
            }
        });
    }

    loadTraceBySerialGrid() {
        this.traceBySerialGridConfig = this.getTraceBySerialGridConfig();
        if (this.workOrder) {
            this.traceBySerialGridData = this.workOrderSerials;
            this.numberOfSn = this.traceBySerialGridData.length;
        // } else if (this.domain.chData.serialMaster) {
        //     this.traceBySerialGridData = this.domain.chData.serialMaster;
        } else {
            this.traceBySerialGridData = this.traceBySerialGridData ? this.traceBySerialGridData : [];
        }
        if (this.traceBySerialGridData.length == 0) {
            this.disOkRemoveSerialBtn = true;
        } else {
            this.disOkRemoveSerialBtn = false;
        }
    }

    getTraceBySerialGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chIdentificationService.getTraceBySerialGridColumns(this.vari[0]);
        // gridConfig.editing = {
        //     "mode": 'cell'
        // };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.height = 350;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let currentRow = gridGetRowIndexByKey(this.traceBySerialGridContainer, e.key);
            if (this.selectedRowIndex !== currentRow) {
                gridSelectRows(this.traceBySerialGridContainer, e.key, false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            //On grid data update this event is getting fired with null selected data
            if (e.selectedRowsData.length > 0) {
                let currentRow = gridGetRowIndexByKey(this.traceBySerialGridContainer, e.selectedRowsData[0]);
                if (this.selectedRowIndex !== currentRow) {
                    gridSaveEditData(this.traceBySerialGridContainer);
                    // this.saveTaskPlans(true);
                    // this.updateMemoText(e.selectedRowsData[0]);
                    // this.capaAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpTaskPlan;
                    // this.followUpAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpFollowup;
                    this.selectedRowIndex = gridGetRowIndexByKey(this.traceBySerialGridContainer, e.selectedRowsData[0]);
                }
                // this.traceBySerialGridSelectedData = e.selectedRowsData[0].serialNumber;
                this.traceBySerialGridSelectedData = e.selectedRowsData ? e.selectedRowsData.map(function(snElement) {
                    return snElement.serialNumber;
                }) : [];
                this.traceBySerialGridSelectedDataByTransSn = e.selectedRowsData ? e.selectedRowsData.map(function(snElement) {
                    return snElement.sn;
                }) : [];
            }
            // if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
            //     e.component.selectRowsByIndexes(this.selectedRowIndex);
            // }
        };
        gridConfig.onRowClick = (e) => {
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
        };
        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        e.editorOptions.onValueChanged = (args) => {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
        };
    }

    populateChSerialMaster(gridData) {
        this.serialMasterList = [];
        for (let i = 0; i < gridData.length; i++) {
            let element = {
                "businessUnit": this.userData.businessUnit,
                "sn":           gridData[i].serialNumber ? gridData[i].serialNumber : null
            };
            this.serialMasterList.push(element);
        }
    }

    warningClickOk() {
        this.doFocus();
    }

    changeState() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.$state.go(this.goingToStateWithoutSaving, {});
            });
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (this.chRecord) {
            switch (eventType) {
                case "stateChange":
                    if (event) {
                        //Need to show warning when user wants to navigate to different screen without creating a CH
                        if (!super.getGoingToState().includes('chidentification') && !this.isFromChUIConfig && (this.domain.isChUpdating || (this.domain.isChCreating && (this.chRecord.chsn === null || this.chRecord.chsn === undefined))) && !this.continueWithoutSaving) {
                            this.goingToStateWithoutSaving = super.getGoingToState();
                            event.preventDefault();
                            doLogout = false;
                            this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                            angular.element('#warnOnUnSavedData').modal('show');
                            break;
                        }
                    }
                    super.cleanup();
                    $log.info("goingtostate=", super.getGoingToState());
                    // this.saveData();
                    if ((!super.getGoingToState().includes("app.complainthandling") || super.getGoingToState().includes("app.complainthandling.chlist")) && this.chRecord && this.chRecord.chsn > 0) {
                        super.unlockCh(this.chRecord.chsn);
                        this.domain.stateToReturn = null;
                    }
                    if (!super.getGoingToState().includes('chidentification') && this.domain.isChCreating) {
                        this.domain.clear();
                        this.domain.isChUpdating = false;
                        this.domain.isChCreating = false;
                        super.emptyHeaderInfo(this.parentScope);
                    }
                    this.domain.lockedByOther = false;
                    if (this.chRecord && this.chRecord.chsn) {
                        this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
                case "tip:download":
                    doLogout = false;
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    $log.info("unloadHandler");
                    super.cleanup();
                    if (this.chRecord && this.chRecord.chsn > 0) {
                        this.saveChDataToDb(true);
                        super.unlockCh(this.chRecord.chsn);
                        this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    openCustomerFindForm() {
        this.domain.findFormLoaded.tipcustomerfindform = true;
        this.timeout(() => {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        this.chRecord.customerNumber = selectedRow[0].customer;
        this.updateCustomerInfo(selectedRow[0], selectedRow[0]);
        this.dataModified();
    }

    drilldownAuthor() {
        this.domain.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            this.viewInfoDrilldown(this.chRecord.chAuthor, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            // this.viewInfoDrilldown(this.chRecord.chInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }
    drilldownSupervisor() {
        this.domain.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            this.viewInfoDrilldown(this.chRecord.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }
    drilldownBuyer() {
        this.domain.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            this.viewInfoDrilldown(this.chRecord.chBuyer, this.vari[0].PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
        }, 0);
    }
    drilldownPlanner() {
        this.domain.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            this.viewInfoDrilldown(this.chRecord.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
        }, 0);
    }

    //for RI modal
    moveTraceToAssign() {
        this.moveGridData(this.moveData, this.traceGridData, this.assignGridData);
    }

    moveAssignToTrace() {
        this.moveGridData(this.moveData, this.assignGridData, this.traceGridData);
    }

    moveGridData(moveData, fromGridData, toGridData) {
        if (moveData) {
            for (let i = 0; i < moveData.length; i++) {
                toGridData.push(moveData[i]);
                fromGridData.splice(moveData[i], 1);
            }
        }
    }
    //for RI modal
    getTraceableGridConfig(tracebilityMode) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        if (tracebilityMode == 'RI') {
            gridConfig.columns = this.chIdentificationService.getTraceGridColumnsRI(this.vari[0]);
        } else {
            gridConfig.columns = this.chIdentificationService.getTraceGridColumnsWO(this.vari[0]);
        }

        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClickForTrace', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setDataToGlobalVar(e);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.setDataToGlobalVar(e);
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    setDataToGlobalVar(e) {
        this.moveData = e.component.getSelectedRowsData();
    }

    getSelectChLetterGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chIdentificationService.getSelectChLetterGridColumns(this.vari[0]);
        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    saveAllocateDeallocateTraceable() {
        if (this.assignGridData && this.assignGridData.length > 0) {
            if (this.chData.chlines && this.chData.chlines.length > 0) {
                angular.element("#selectChLetterModal").modal("show");
                this.selectChLetterGridConfig = this.getSelectChLetterGridConfig();
                this.chLetterListGridData = this.chData.chlines;
            } else {
                this.saveAssociatedTracebility();
            }
        } else {
            this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_SN;
            angular.element("#warningMessChIdent").modal("show");
        }
    }

    saveAssociatedTracebility() {
        if (this.tracebilityMode == 'RI') {
            this.saveReceiverTracebility();
        } else {
            this.saveWorkOrderTracebility();
        }
    }

    changeDatesToDbCompatibleFormat(chRecord) {
        if (chRecord.chDateCreat) {
            chRecord.chDateCreat = this.dateToFrmtDate(chRecord.chDateCreat);
        } else {
            chRecord.chDateCreat = $('#chDateCreat').val() ? $('#chDateCreat').val() : null;
        }
        if (chRecord.chDateAware) {
            chRecord.chDateAware = this.dateToFrmtDate(chRecord.chDateAware);
        } else {
            chRecord.chDateAware = $('#chDateAware').val() ? $('#chDateAware').val() : null;
        }
        this.chRecord.processDateWcl =  this.chRecord.processDateWcl ?  this.dateToFrmtDateDetailed( this.chRecord.processDateWcl) : null;
    }

    addLinkedSerials(serialNumbers) {
        let qty = serialNumbers.length;
        this.chRecord.chQtyCh = qty;
        this.serialsAlreadyAssigned = (qty > 0);
        this.isTraceBySerial = true;
        for (let i = 0; i < serialNumbers.length; i++) {
            let element = {
                "businessUnit":      this.userData.businessUnit,
                "transactSn":        0,
                "serialNumber":      serialNumbers[i],
                "dateCode":          null,
                "heatCode":          null,
                "lotCode":           null,
                "quantity":          1,
                "modLinkTransactSn": null,
                "modLinkFrom":       null
            };
            this.serialMasterList.push(element);
        }
    }

    // disableChQtyFldIfSerialized() {
    //     if (this.chRecord && this.chRecord.chsn > 0 && this.chRecord.chSerials == "T") {
    //         this.lookUpUIElementById.chQtyCh.isReadOnly = true;
    //     }
    // }

    displayErrorMessage(message) {
        this.warningMessage = message;
        angular.element('#warningMessChIdent').modal('show');
    }

    loadCustomerDetails() {
        this.dataModified();
        if (this.chRecord.customerNumber) {
            let params1 = {
                "customerNumber": this.chRecord.customerNumber,
                "businessUnit":   this.userData.businessUnit
            };
            this.chIdentificationService.getCustomerData(params1).then(data1 => {
                if (data1.message) {
                    this.warningMessage = this.vari[0][data1.message] ? this.vari[0][data1.message] : data1.message;
                    angular.element('#warningMessChIdent').modal('show');
                } else {
                    let customer = data1.customer ? data1.customer : {};
                    let customerSite = data1.customerSite ? data1.customerSite : {};
                    this.updateCustomerInfo(customer, customerSite);
                }
            });
        } else {
            let customer = {};
            let customerSite = {};
            this.updateCustomerInfo(customer, customerSite);
        }
    }

    updateCustomerInfo( customer, customerSite ) {
        this.chRecord.customerName = customer.customerName;
        this.chRecord.customerAddr1 = customerSite.address1;
        this.chRecord.customerAddr2 = customerSite.address2;
        this.chRecord.customerAddr3 = customerSite.address3;
        this.chRecord.customerAddr4 = customerSite.address4;
        this.chRecord.customerCity = customerSite.city;
        this.chRecord.customerState = customerSite.state;
        this.chRecord.customerZip = customerSite.postalCode;
        this.chRecord.customerPhone = customerSite.phoneNumber;
        this.chRecord.customerFax = customerSite.faxNumber;
        this.chRecord.customerEmail = customerSite.emailAddress;
        this.chRecord.customerHostAddressId = customerSite.hostAddressId;
        this.chRecord.customerCountry = customerSite.country;
        this.chRecord.institution = customerSite.institution;
    }
}

export default ChIdentificationController;
