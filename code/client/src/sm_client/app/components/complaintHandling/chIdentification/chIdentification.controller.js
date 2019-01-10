// LINT_TAG 83590C7905C169A226B7E01280909C8F6B65081AE8802639FFB9C4F01B2DB9CD
'use strict';
import $log from 'hlog';
import { openAlternatePartFindForm } from '../../common/alternatePartFindForm/alternatePartFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openManufacturerFindForm } from '../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
import { openProductGroupFindForm } from '../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openReceiverFindForm } from '../../common/receiverFindForm/receiverFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openTwoPaneForm } from '../../common/twoPaneForm/twoPaneForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFindForm/workCenterFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import GridController, { getGridInstance, gridDeleteRow, gridGetRowIndexByKey, gridGetSelectedRowsData, gridSaveEditData, gridSelectRows, gridSelectRowsByIndexes } from '../../grid/grid.controller';
import ComplaintHandlingController from '../complaintHandling.controller';

class ChIdentificationController extends ComplaintHandlingController {
    constructor(chIdentificationService, dataService, $state, complainthandlingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, nctypesetupdomain) {
        super('chIdentification', dataService, complainthandlingdomain, chIdentificationService, $state, $stateParams, $q, $scope, $compile, $timeout, $location);
        this.stateName = $state.current.name;
        this.$state = $state;
        this.$scope = $scope;
        this.$compile = $compile;
        $log.info(this.$state.includes.params);
        this.stateParams = $stateParams;
        this.location = $location;
        this.chsn = $stateParams.chsn;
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
        this.supplierListGridData = [];
        this.continueWithoutSaving = false;
        this.traceGridData = [];
        this.traceGridDataIndexMap = [];
        this.assignGridData = [];
        this.assignGridDataIndexMap = [];
        this.assocaitedReceiversGridCanEdit = false;
        this.cleanupAssocWO();
        this.parentScope = $scope.$parent.$parent.vm;
        this.chPwAdmin = this.domain.getPwadmin();
        this.traceByLotGridCanEdit = true;
        this.addNewReceiversFlag = false;
        // this.isSaveDisable = false;
        this.isFromChUIConfig = false;
        if (this.$state.current.name.includes('chtypesetupuiconfig')) {
            this.isFromChUIConfig = true;
            this.domain.clear();
            this.nctypesetupdomain = nctypesetupdomain;
            this.domain.setChType(this.nctypesetupdomain.chType);
        }
        this.isTraceBySerialDisabled = false;
        this.isTraceByLotDateHeatDisabled = false;
        this.isTraceByNoneDisabled = false;
        this.defaultContacts = [];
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

        //        $scope.$on( 'CH_RECORD_REVERSE', ( event, args ) => {
        //            self.reverseRecord( args.newChStatus );
        //        } );

        this.activate();

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $('#workflowModal').on('shown.bs.modal', function () {
            $('#' + self.focusId).focus();
        });

        var displayAdminPane = false
        this.handleAdminUIPaneOpenClose("ChIdentificationParentId", displayAdminPane)
        // this.clicked = false, 
        // this.clickY;
        // $("#ncPageContainer").on({
        //     'mousemove': function(e) {
        //         self.clicked && self.updateScrollPos(e);
        //     },
        //     'mousedown': function(e) {
        //         self.clicked = true;
        //         self.clickY = e.clientY;
        //     },
        //     'mouseup': function() {
        //         self.clicked = false;
        //         // $('html').css('cursor', 'auto');
        //     }
        // });

    }

    // updateScrollPos(e) {
    //     // $('html').css('cursor', 'row-resize');
    //     $(window).scrollTop($(window).scrollTop() + (this.clickY - e.clientY));
    // }

    activate() {
        super.activate();
        this.isWorkflowEnabled = false;
        //physical Accountability checks
        this.paDateCheckedStatus = null;
        this.isPaCommentsUpdating = false;
        this.paUpdatedComments = null;

        if (this.domain.getChType().typeCode) {
            console.log("chTypeObj: ", this.domain.getChType());
            this.domain.isChCreating = true;
            this.isTraceByNone = true;
            this.isTraceByLotDateHeat = false;
            this.isTraceBySerial = false;
            super.emptyHeaderInfo(this.parentScope);
        }
        this.lookUp = {};
        this.chRecord = {};
        this.serialMaster = [];
        this.serialMasterList = [];

        if (this.chsn) {
            setTimeout(function () {
                $("#sfeComplaintHandling").addClass("active")
            }, 20);
            let request = {
                "loginId": this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
                "chsn": this.chsn,
                "isChViewOnly": true,
                "securityGroups": this.userData.securityGroups,
            };
            this.chIdentificationService.getChRecord(request)
                .then(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setChData(data);
                        this.chData = this.domain.getChData();
                        this.chType = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChType();
                        this.chRecord = this.chData.chRecord;
                        //super.setHeaderInfo( this.chRecord, this.parentScope );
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
                        this.setAccess();
                        this.enableDisableFields();
                        this.initUISortingOptions();
                        this.loadChIdentificationData();
                        this.getWorkOrder();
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
                this.getWorkOrder();
                if (this.isSfeLinkedSerializedCh()) {
                    this.handleLinkedSerializedAssignment();
                }
            }
        }
    }

    getWorkOrder() {
        if (this.chRecord.workOrder) {
            let params = {
                workOrder: this.chRecord.workOrder,
                businessUnit: this.userData.businessUnit
            }
            this.chIdentificationService.getWorkOrder(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessChIdent').modal('show');
                } else if (data.workOrder) {
                    this.workOrder = data.workOrder;
                } else {
                    this.workOrder = null;
                }
            });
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
            "helper": 'clone'
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#CHIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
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
                    })
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsQuantityView = {
            "connectWith": '#CHIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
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
                    })
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsCustomerIdentificationView = {
            "connectWith": '#CHIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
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
                    })
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsReportedByView = {
            "connectWith": '#CHIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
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
                    })
                    this.receiving = false;
                }
            }
        };

        if (this.userData.isWebAdmin == false) {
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
            // rjw: this was merged from SQM, not sure why we're doing this on save
            let params = {
                "partNumber": this.chRecord.chPn,
                "businessUnit": this.userData.businessUnit
            };
            this.chIdentificationService.getPartDetail(params).then(data => {
                this.partInfo = data;
            });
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
            this.chRecord.chType = this.chRecord.chType ? this.chRecord.chType : this.domain.getChType().typeCode;
            this.chRecord.chTypeRev = this.chRecord.chTypeRev ? this.chRecord.chTypeRev : this.domain.getChType().typeRev;

            let chRecordParams = {};
            chRecordParams.chRecord = angular.copy(this.chRecord);
            if (chRecordParams.chRecord.chDateCreat) {
                chRecordParams.chRecord.chDateCreat = this.dateToFrmtDate(chRecordParams.chRecord.chDateCreat);
            } else {
                chRecordParams.chRecord.chDateCreat = $('#chDateCreat').val() ? $('#chDateCreat').val() : null;
            }
            if (chRecordParams.chRecord.dueDate) {
                chRecordParams.chRecord.dueDate = this.dateToFrmtDate(chRecordParams.chRecord.dueDate);
            } else {
                chRecordParams.chRecord.dueDate = $('#dueDate').val() ? $('#dueDate').val() : null;
            }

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
            if (this.domain.isChCreating) {
                chRecordParams.isSerialized = false;
                if (this.isTraceBySerial == true || this.isTraceBySerial == 'T') {
                    chRecordParams.isSerialized = true;
                }
                chRecordParams.isLotControlled = false;
                if (this.isTraceByLotDateHeat == true || this.isTraceByLotDateHeat == 'T') {
                    chRecordParams.isLotControlled = true;
                }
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
            "chnumber": data && data.chRecord ? data.chRecord.chnumber : this.chRecord.chnumber,
            "loginId": this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "chsn": data && data.chRecord ? data.chRecord.chsn : this.chRecord.chsn,
            "siteCode": this.chRecord.siteCode,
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
                    this.disableChQtyFldIfSerialized();

                    if (this.isChUpdating) {
                        this.updateViews();
                        this.domain.isChUpdating = false;
                        this.isChUpdating = false;
                        this.isChCreating = false;
                        this.paDateCheckedStatus = null;
                        this.isPaCommentsUpdating = false;
                        this.paUpdatedComments = null;
                    } else {
                        this.domain.setChType({});
                        super.navigateToPage('chdiscrepancy');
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
        let params = {
            "supplier": this.chRecord.chSupplier,
            "siteCode": this.isNullOrEmpty(this.chRecord.siteCode) ? 'N/A' : this.chRecord.siteCode,
            "businessUnit": this.chRecord.businessUnit
        };

        this.dataService.getSupplierDefaultContacts(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                angular.element('#warningMessChIdent').modal('show');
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

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView];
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

        if (this.chRecord.chQtyCh > this.chRecord.chLotQty) {
            this.lookUpUIElementById.chQtyCh.drawRedBorder = true;
            this.lookUpUIElementById.chLotQty.drawRedBorder = true;
            this.warningMessage = this.vari[0].CH_QTY_GREATER_THAN_LOT_QTY;
            this.focusId = 'chQtyCh';
            angular.element('#warningMessChIdent').modal('show');
            return false;
        } else {
            this.lookUpUIElementById.chQtyCh.drawRedBorder = false;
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
        if (this.chRecord.workOrder) {
            let foundSerial = false;
            let params = {
                workOrder: this.chRecord.workOrder,
                businessUnit: this.userData.businessUnit
            };
            this.workOrderSerials = [];
            let self = this;
            this.chIdentificationService.getWoSerialNumbers(params).then(data => {
                $log.info("getWoSerialNumbers: ", data);
                if (data.message) {
                    self.warningMessage = self.getVariMessage(data.message);
                    angular.element('#warningMessChIdent').modal('show');
                } else {
                    for (let entry of data.snTransCurrList) {
                        let serialNumObj = {
                            "serialNumber": entry.serialnum
                        };
                        self.workOrderSerials.push(serialNumObj);
                        foundSerial = true;
                    }
                    console.log(`SERIALS: ${JSON.stringify(self.workOrderSerials)}`);
                    if (foundSerial) {
                        self.isTraceBySerial = true;
                        self.isTraceByLotDateHeat = false;
                        self.isTraceByNone = false;
                        if (self.chType.promptForTraceability == 'T') {
                            angular.element('#tracebility').modal('show');
                        } else {
                            self.clickOkOnTraceModal();
                        }
                    } else if (self.chRecord.chPn) {
                        // check trace by on item master
                        let p1 = {
                            "partNumber": self.chRecord.chPn,
                            "businessUnit": self.userData.businessUnit
                        }
                        self.chIdentificationService.getItemMaster(p1).then(data1 => {
                            $log.info("getItemMaster: ", data1);
                            if (data1.message) {
                                self.warningMessage = self.getVariMessage(data1.message);
                                angular.element('#warningMessChIdent').modal('show');
                            } else {
                                let part = data1.itemMaster;
                                if (part) {
                                    self.setTraceableByPart(self, part);
                                } else {
                                    self.isTraceBySerial = false;
                                    self.isTraceByLotDateHeat = false;
                                    if (self.isTraceByLotDateHeatDisabled) {
                                        self.isTraceByLotDateHeat = true;
                                        self.isTraceByNone = false;
                                    }
                                    if (self.isTraceBySerialDisabled) {
                                        self.isTraceBySerial = true;
                                        self.isTraceByNone = false;
                                    }
                                }
                                if (self.chType.promptForTraceability == 'T') {
                                    angular.element('#tracebility').modal('show');
                                } else {
                                    self.clickOkOnTraceModal();
                                }
                            }
                        });
                    } else {
                        self.isTraceBySerial = false;
                        self.isTraceByLotDateHeat = false;
                        if (self.isTraceByLotDateHeatDisabled) {
                            self.isTraceByLotDateHeat = true;
                            self.isTraceByNone = false;
                        }
                        if (self.isTraceBySerialDisabled) {
                            self.isTraceBySerial = true;
                            self.isTraceByNone = false;
                        }
                        if (self.chType.promptForTraceability == 'T') {
                            angular.element('#tracebility').modal('show');
                        } else {
                            self.clickOkOnTraceModal();
                        }
                    }

                }
            });
        } else {
            this.isTraceBySerial = false;
            this.isTraceByLotDateHeat = false;
            if (this.isTraceByLotDateHeatDisabled) {
                this.isTraceByLotDateHeat = true;
                this.isTraceByNone = false;
            }
            if (this.isTraceBySerialDisabled) {
                this.isTraceBySerial = true;
                this.isTraceByNone = false;
            }
            if (this.chType.promptForTraceability == 'T') {
                angular.element('#tracebility').modal('show');
            } else {
                this.clickOkOnTraceModal();
            }
        }

    }

    assignSerial() {
        this.assigned = [];
        this.unassigned = [];
        for (let i = 0; i < this.workOrderSerials.length; i++) {
            let obj = this.workOrderSerials[i];
            this.unassigned.push(obj.serialNumber);
        }
        let minLeft = 0;
        let minRight = this.chRecord.chQtyCh;
        let lrparams = {
            "title": this.vari[0].Allocated_SN_FROM_WO,
            "itemOneTitle": this.vari[0].PART_NUMBER,
            "itemOne": this.chRecord.chPn,
            "itemTwoTitle": this.vari[0].WORK_ORDER,
            "itemTwo": this.chRecord.workOrder,
            "leftTitle": this.vari[0].UNASSIGNED,
            "leftItems": this.unassigned,
            "rightTitle": this.vari[0].ASSIGNED,
            "rightItems": this.assigned,
            "minLeft": minLeft,
            "minRight": minRight
        };
        openTwoPaneForm(this, lrparams);
        angular.element("#twoPaneForm").modal("show");
    }

    createSerial() {
        //Modal for Serial Number generation
        this.disOkRemoveSerialBtn = true;
        angular.element('#traceBySerial').modal('show');
        this.chPn = this.chRecord.chPn;
        this.loadTraceBySerialGrid();
    }

    clickOkOnTraceModal() {
        this.setDomainTracebility();
        if (this.isTraceBySerial == true && this.isTraceByLotDateHeat == false) {
            if (this.workOrderSerials.length >= this.chRecord.chQtyCh) {
                this.assignSerial();
            } else {
                this.createSerial();
            }
        } else if (this.isTraceBySerial == false && this.isTraceByLotDateHeat == true) {
            //Modal for Heat,Lot and Date Code
            angular.element('#traceByLot').modal('show');
            this.loadTraceByLotGrid();
        } else if (this.isTraceBySerial == true && this.isTraceByLotDateHeat == true) {
            //Modal for both
            this.chPn = this.chRecord.chPn;
            if (this.workOrderSerials.length >= this.chRecord.chQtyCh) {
                this.assignSerial();
            } else {
                this.createSerial();
            }
        } else if (this.isTraceBySerial == false && this.isTraceByLotDateHeat == false) {
            this.saveChDataToDb();
        }
    }

    setDomainTracebility() {
        this.domain.setIsChSerialized(this.isTraceBySerial);
        this.domain.setIsChLotControlled(this.isTraceByLotDateHeat);
        this.domain.setIsChNonTraceble(this.isTraceByNone);
    }

    traceByLotOk() {
        let dataGrid = getGridInstance(this.traceByLotGridContainer);
        let self = this;
        $log.info('traceByLotOk');
        dataGrid.saveEditData().then(function () {
            if (self.validateTraceByLot()) {
                if (self.traceByLotGridData && self.traceByLotGridData.length > 0) {
                    angular.element('#traceByLot').modal('hide');
                    self.populateChSerialMaster(self.traceByLotGridData);
                    self.saveChDataToDb();
                }
            }
        });
    }

    traceBySerialOk() {
        // validation
        $log.info('traceBySerialOk');
        if (this.validateTraceBySerial()) {
            angular.element('#traceBySerial').modal('hide');
            this.processNextFromSerialModel();
        }
    }

    twoPaneDone() {
        $log.info("twoPaneDone");
        if (this.assigned.length > this.chRecord.chLotQty) {
            this.warningMessForSerial = this.vari[0].SERIAL_NUMS_CANNOT_BE_GREATER_THAN_LOT_QTY;
            angular.element('#warningMessForSerial').modal('show');
        } else {
            this.traceBySerialGridData = [];
            for (let i = 0; i < this.assigned.length; i++) {
                let obj = {
                    "serialNumber": this.assigned[i]
                }
                this.traceBySerialGridData.push(obj);
            }
            this.processNextFromSerialModel();
        }
    }

    processNextFromSerialModel() {
        this.chRecord.chQtyCh = this.traceBySerialGridData.length;
        if (this.isTraceByLotDateHeat) {
            angular.element('#traceBySerial').modal('hide');
            angular.element('#traceByLot').modal('show');
            this.loadTraceByLotGrid();
        } else {
            this.populateChSerialMaster(this.traceBySerialGridData);
            this.saveChDataToDb();
        }
    }

    traceBySerialClick() {
        this.isTraceByNone = false;
        if (this.isTraceBySerial == false && this.isTraceByLotDateHeat == false) {
            this.isTraceByNone = true;
        }
    }

    traceByLotClick() {
        this.isTraceByNone = false;
        if (this.isTraceBySerial == false && this.isTraceByLotDateHeat == false) {
            this.isTraceByNone = true;
        }
    }

    noTrace() {
        this.isTraceBySerial = false;
        this.isTraceByLotDateHeat = false;
    }

    generateSerialNums() {
        let serialsList = this.traceBySerialGridData;
        let params = {
            "serialPattern": this.serialPattern,
            "startingSerial": this.startSerialNum,
            "endingSerial": this.endSerialNum,
            "quantity": this.chRecord.chLotQty
        };

        this.dataService.getSerialNumberRange(params).then(data => {
            this.invalidSerialRange = false;
            this.invalidSerialRangeMessage = '';

            if (data.data.message) {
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
                    case 5:
                        this.invalidSerialRangeMessage = data.data.message + " " + data.data.messageText;
                        break;
                    case 6:
                        this.invalidSerialRangeMessage = this.vari[0][data.data.message] + " " + data.data.messageText;
                        break;
                    default:
                        this.invalidSerialRangeMessage = data.data.message;
                }
            } else {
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
            }
        });
    }

    removeSerialNum() {
        if (this.traceBySerialGridSelectedData) {
            for (var i = 0; i< this.traceBySerialGridData.length; i++) {
                if (this.traceBySerialGridData[i].serialNumber === this.traceBySerialGridSelectedData) {
                    this.traceBySerialGridData.splice(i, 1);
                }
            }
            if(this.traceBySerialGridData.length == 0){
                this.disOkRemoveSerialBtn = true;
            }else{
                this.disOkRemoveSerialBtn = false;
            }   
            getGridInstance(this.traceBySerialGridContainer).refresh();
        } else {
            this.warningMessage = this.vari[0].PLEASE_SELECT_THE_SERIAL_NUMBER;
            angular.element('#warningMessChIdent').modal('show');
        }
    }

    validateTraceBySerial() {
        if (this.traceBySerialGridData.length < this.chRecord.chLotQty) {
            this.warningMessForSerial = this.vari[0].SERIAL_NUMS_LESS_THAN_LOT;
            angular.element('#traceBySerial').modal('hide');
            angular.element('#warningMessForSerial').modal('show');
            return false;
        } else if (this.traceBySerialGridData.length > this.chRecord.chLotQty) {
            this.warningMessForSerial = this.vari[0].SERIAL_NUMS_CANNOT_BE_GREATER_THAN_LOT_QTY;
            angular.element('#traceBySerial').modal('hide');
            angular.element('#warningMessForSerial').modal('show');
            return false;
        }
        return true;
    }

    validateTraceByLot() {
        if (this.traceByLotGridData.length > 0) {
            let quantity = 0;
            for (let i = 0; i < this.traceByLotGridData.length; i++) {
                quantity = quantity + this.traceByLotGridData[i].quantity;
            }
            if (quantity > this.chRecord.chQtyCh) {
                this.warningMessForLot = this.vari[0].SUM_OF_QTY_MUST_BE_EQUAL_TO_NCQTYNC;
                angular.element('#traceByLot').modal('hide');
                angular.element('#warningMessForLot').modal('show');
                return false;
            }
            if (this.partInfo.isValid) {
                for (let i = 0; i < this.traceByLotGridData.length; i++) {
                    if (this.partInfo.traceByLotCode == 'T' && !this.traceByLotGridData[i].lotCode) {
                        this.warningMessForLot = this.vari[0].LOT_CODE_BLANK_WARN;
                        angular.element('#traceByLot').modal('hide');
                        angular.element('#warningMessForLot').modal('show');
                        return false;
                    }
                    if (this.partInfo.traceByHeatCode == 'T' && !this.traceByLotGridData[i].heatCode) {
                        this.warningMessForLot = this.vari[0].HEAT_CODE_BLANK_WARN;
                        angular.element('#traceByLot').modal('hide');
                        angular.element('#warningMessForLot').modal('show');
                        return false;
                    }
                    if (this.partInfo.traceByDateCode == 'T' && !this.traceByLotGridData[i].dateCode) {
                        this.warningMessForLot = this.vari[0].DATE_CODE_BLANK_WARN;
                        angular.element('#traceByLot').modal('hide');
                        angular.element('#warningMessForLot').modal('show');
                        return false;
                    }
                }
            }
            return true;
        } else {
            this.warningMessForLot = this.vari[0].REQUIRE_LOT_TRACEABILITY;
            angular.element('#traceByLot').modal('hide');
            angular.element('#warningMessForLot').modal('show');
            return false;
        }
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
        if (this.traceBySerialGridData.length > this.chRecord.chLotQty) {
            angular.element('#warningMessForSerial').modal('hide');
            angular.element('#traceBySerial').modal('show');
        } else if (this.traceBySerialGridData.length < this.chRecord.chLotQty) {
            angular.element('#warningMessForSerial').modal('hide');
            if (this.traceBySerialGridData.length == 0) {
                this.warningMessForSerialRequired = this.vari[0].SERIAL_REQUIRED;
                angular.element('#warningMessForSerialRequired').modal('show');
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
        Promise.all([loadCustomElementPromise]).then(() => {
            let params = {
                "loginId": this.userData.loginId,
                "screenName": this.name,
                "typeCode": this.chType.typeCode,
                "typeRev": this.chType.typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([uiLayoutObj.criticalView, uiLayoutObj.quantityView, uiLayoutObj.customerIdentificationView, uiLayoutObj.reportedByView, uiLayoutObj.adminDrawerView]);
                        let allDefaultElements = super.createAndLoadLookUpMap([this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView]);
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
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.chType.typeCode);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView);
                let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.setAccess();
                this.enableDisableFields();
                if (this.chRecord && this.chRecord.chsn > 0) {
                    if (!this.getIsStatusViewOnly()) {
                        super.lockCh(this.chRecord.chsn);
                    }
                }
                if (this.isFromChUIConfig) {
                    this.uiConfigSetup(); //Only for ChType maintenance
                }
                //TODO - Implement custom element data
                // this.loadCustomElementsData();
                this.updateViews();
            });
        });
    }

    setAccess() {
        if (this.isFromChUIConfig) {
            this.setIsStatusViewOnly(true);
        } else {
            let userCanEdit = (this.domain.userHasEditAccess && this.chRecord && this.chRecord.chStatus && (this.domain.isChCreating || !this.chData.recordAlreadyLocked));
            this.canEditWithoutReverse = false;
            this.canEditThisStatus = false;
            if (userCanEdit) {
                this.canEditThisStatus = (this.chRecord.chStatus == "NEW" || this.chRecord.chStatus == "SPR" || this.chRecord.chStatus == "WPD");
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

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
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
                this.criticalView = this.criticalView.filter(function (el) { return el.id != element; });
                this.quantityView = this.quantityView.filter(function (el) { return el.id != element; });
                this.customerIdentificationView = this.customerIdentificationView.filter(function (el) { return el.id != element; });
                this.reportedByView = this.reportedByView.filter(function (el) { return el.id != element; });
                this.CHDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        let lotQtyReadonly = (this.chType.lockChLotQty == 'T' && !this.domain.isChCreating) || (this.chType.lockChLotQty == 'T' && this.isFromChUIConfig) ? 'T' : 'F';
        //TODO
        // this.setElementState("binLocationCode", "F", this.chType.binLocationValidate, "F");
        // this.setElementState("customerChnumber", "F", this.chType.custChNumberValidate, "F");
        
        this.disableChQtyFldIfSerialized();
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for ChType setup, it doesn't update the actual value in ChType object. So we have to manualy update the ChType in domain object */
    updateChType(scope) {
        let self = scope;
        //TODO
        // self.chType.binLocationValidate = self.lookUpUIElementById.binLocationCode.validationType;
        // self.chType.custChNumberValidate = self.lookUpUIElementById.customerChnumber.validationType;
        
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the chType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.customerIdentificationView, this.reportedByView, this.CHDrawerView];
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
        }
    }

    workOrderModified() {
        if (!this.dataLoading) {
            this.dataModified();
            if (this.chRecord.workOrder) {
                let params = {
                    workOrder: this.chRecord.workOrder,
                    businessUnit: this.userData.businessUnit
                }
                this.chIdentificationService.getWorkOrder(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        angular.element('#warningMessChIdent').modal('show');
                    } else if (data.workOrder) {
                        let workOrder = data.workOrder;
                        this.workOrder = workOrder;
                        this.chRecord.chLotQty = null;
                        this.checkChQuantity();
                        this.dataLoading = true;
                        this.chRecord.chPn = workOrder.partNumber;
                        setTimeout(() => { this.dataLoading = false; }, 600);
                        let params1 = {
                            partNumber: workOrder.partNumber,
                            businessUnit: this.userData.businessUnit,
                            RStatus: 'A'
                        };
                        this.chIdentificationService.getItemMasterList(params1).then(data1 => {
                            if (data1.message) {
                                this.warningMessage = this.vari[0][data1.data.message] ? this.vari[0][data1.data.message] : data1.data.message;
                                angular.element('#warningMessChIdent').modal('show');
                            } else {
                                if (data1.itemMasterList.length > 0) {
                                    let itemMaster = data1.itemMasterList[0];
                                    this.chRecord.chPnDesc = itemMaster.partDesc;
                                    this.chRecord.chPnRev = itemMaster.partRevision;
                                    this.chRecord.chCommodity = itemMaster.commRefNum;
                                    this.chRecord.chModelNumber = itemMaster.modelNumber;
                                    this.chRecord.chPartCriticality = itemMaster.partCriticalityCode;
                                    this.chRecord.partFamily = itemMaster.partFamily;
                                    this.chRecord.mslLevel = itemMaster.mslLevel;
                                    this.chRecord.unitOfMeasure = itemMaster.unitOfMeasure;
                                    this.chRecord.productGroup = itemMaster.prodGroup;
                                    this.chRecord.productSubgroup = itemMaster.productSubgroup;
                                    this.chRecord.chEndItemSn = itemMaster.endingSerialNumber;
                                    // this.chRecord.chBuyer = itemMaster.partBuyer;
                                    // this.chRecord.planner = itemMaster.partPlanner;
                                    // this.chRecord.chDrawNum = itemMaster.drawingNumber;
                                    // this.chRecord.chLocation = itemMaster.primaryLocation;
                                    // this.chRecord.chFactoryCode = itemMaster.factoryCode;
                                }
                            }
                        });
                    }
                });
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

    poModified() {
        if (this.chRecord.chPo == "") {
            this.chRecord.chPn = "";
            this.chRecord.chSummary = "";
            //this.chRecord.chRecNum = "";
            this.chRecord.chSupPn = "";
            this.chRecord.chPnDesc = "";
            this.chRecord.mfgPartNumber = "";
            this.chRecord.chCommodity = "";
            this.chRecord.chPnRev = "";
            this.chRecord.chBuyer = "";
            this.chRecord.customerNumber = "";
            this.chRecord.chDrawNum = "";
            this.chRecord.chDrawRev = "";
            this.chRecord.mslLevel = "";
            this.chRecord.chReferenceDoc = "";
            this.chRecord.chModelNumber = "";
            this.chRecord.chPartCriticality = "";
            this.dataModified();
        }
    }

    defaultUiFields() {
        this.CHDrawerView = [

        ];

        this.criticalView = [{
            "id": "chSummary",
            "elementType": "textarea",
            "displayLabelID": "CH_SUMMARY",
            "isVisible": true,
            "isReadOnly": false,
            "isRequired": true,
            "drawRedBorder": false,
            "dataSourceName": "chRecord",
            "maxlength": 255,
            "bindValue": "chSummary",
            "ngChangeEventName": "dataModified",
            "zoomMemoEventName": "openZoomMemoForm",
            "isLockIconVisible": false,
            "isRequiredIconVisible": true,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "chAuthor",
            "elementType": "input",
            "displayLabelID": "AUTHOR",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true, // never editable
            "dataSourceName": "chRecord",
            "bindValue": "chAuthor",
            "isDrilldown": true,
            "drilldownClickEventName": "drilldownAuthor",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "chDateCreat",
            "elementType": "date",
            "displayLabelID": "DATE_CREATED",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "dataSourceName": "chRecord",
            "bindValue": "chDateCreat",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "chDateAware",
            "elementType": "date",
            "displayLabelID": "DATE_AWARE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "chDateAware",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "processDateWcl",
            "elementType": "date",
            "displayLabelID": "DATE_CLOSED",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "dataSourceName": "chRecord",
            "bindValue": "processDateWcl",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "product",
            "elementType": "checkbox",
            "displayLabelID": "PRODUCT",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "product",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "systemic",
            "elementType": "checkbox",
            "displayLabelID": "SYSTEMIC",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "systemic",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        }
        ];

        this.quantityView = [
        {
            "id": "chQtyCh",
            "elementType": "number",
            "displayLabelID": "COMPLAINT",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "chQtyCh",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false,
            "numMinValue": 0,
            "ngBlurEventName": "positiveValue"
        }
        ];

        this.reportedByView = [
        {
            "id": "reportedByName",
            "elementType": "input",
            "displayLabelID": "NAME",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "reportedByName",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "reportedByOccup",
            "elementType": "input",
            "displayLabelID": "TITLE_OCCUPATION",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "reportedByOccup",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "reportedByAddr1",
            "elementType": "input",
            "displayLabelID": "ADDRESS_1",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "reportedByAddr1",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "reportedByAddr2",
            "elementType": "input",
            "displayLabelID": "ADDRESS_2",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "reportedByAddr2",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "reportedByAddr3",
            "elementType": "input",
            "displayLabelID": "ADDRESS_3",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "reportedByAddr3",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "reportedByPhone",
            "elementType": "input",
            "displayLabelID": "PHONE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "reportedByPhone",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "reportedByFax",
            "elementType": "input",
            "displayLabelID": "FAX",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "reportedByFax",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "reportedByEmail",
            "elementType": "input",
            "displayLabelID": "EMAIL",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "reportedByEmail",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "reportedByCity",
            "elementType": "input",
            "displayLabelID": "CITY",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "reportedByCity",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "reportedByState",
            "elementType": "input",
            "displayLabelID": "STATE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "reportedByState",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "reportedByZip",
            "elementType": "input",
            "displayLabelID": "ZIP_CODE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "reportedByZip",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "sourceCode",
            "elementType": "input",
            "displayLabelID": "SOURCE_CODE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "sourceCode",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "fracasIdentifier",
            "elementType": "dropdown",
            "displayLabelID": "FRACAS_IDENTIFIER",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "ncRecord",
            "bindValue": "fracasIdentifier",
            "dropdownselection": "fracasIdentifierList",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": true,
            "isNullIconVisible": true,
            "isValidationIconVisible": true
        }
        ];

        this.customerIdentificationView = [
        {
            "id": "customerNumber",
            "elementType": "searchableinput",
            "displayLabelID": "CUSTOMER",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerNumber",
            "ngClickEventName": "openCustomerFindForm",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": true,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": true,
            "isNullIconVisible": true,
            "isValidationIconVisible": true
        },    
        {
            "id":                "customerType",
            "elementType":       "codeWithDescription",
            "displayLabelID":    "CUSTOMER_TYPE",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "chRecord",
            "dropdownselection": "customerTypeList",
            "bindValue":         "customerType",
            "codePropertyName":  "customerType",
            "descriptionPropertyName":  "customerTypeDesc",
            "ngChangeEventName": "dataModified",
            "drawRedBorder":     false
        },  
        {
            "id": "customerName",
            "elementType": "input",
            "displayLabelID": "CUSTOMER_NAME",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerName",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerPhone",
            "elementType": "input",
            "displayLabelID": "PHONE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerPhone",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerAddr1",
            "elementType": "input",
            "displayLabelID": "ADDRESS_1",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerAddr1",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerAddr2",
            "elementType": "input",
            "displayLabelID": "ADDRESS_2",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerAddr2",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerAddr3",
            "elementType": "input",
            "displayLabelID": "ADDRESS_3",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerAddr3",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerAddr4",
            "elementType": "input",
            "displayLabelID": "ADDRESS_4",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerAddr4",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerPhone",
            "elementType": "input",
            "displayLabelID": "PHONE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerPhone",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerFax",
            "elementType": "input",
            "displayLabelID": "FAX",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerFax",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerCountry",
            "elementType": "input",
            "displayLabelID": "COUNTRY",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerCountry",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerEmail",
            "elementType": "input",
            "displayLabelID": "EMAIL",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerEmail",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "institution",
            "elementType": "input",
            "displayLabelID": "INSTITUTION",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "institution",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerContact",
            "elementType": "input",
            "displayLabelID": "CONTACT",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerContact",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerState",
            "elementType": "input",
            "displayLabelID": "STATE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerState",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerZip",
            "elementType": "input",
            "displayLabelID": "ZIP_CODE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerZip",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
        {
            "id": "customerHostAddressId",
            "elementType": "input",
            "displayLabelID": "HOST_ADDRESS_ID",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSourceName": "chRecord",
            "bindValue": "customerHostAddressId",
            "ngChangeEventName": "dataModified",
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        }
        ];
    }

    loadChIdentificationData() {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the CH information to the UI: Fields, grids and the CH Objective attachment bar. */
    bindDataToScreen() {
        this.chRecord = this.chData.chRecord ? this.chData.chRecord : this.chRecord;
        this.populateCodes();
        // getDefaultContacts
        if (this.userData.restrictSupplier) {
            this.chRecord.businessUnit = this.userData.businessUnit;
            this.getDefaultContacts();
        }
        if (this.domain.isChCreating) {
            this.chRecord.chInspector = this.userData.loginId;
            this.chRecord.chDateCreat = this.getCurrentDate();
            this.chRecord.customerNumber = this.userData.restrictCustomer;
            this.chRecord.chStatus = 'NEW';
        }
        this.formatDate();
        this.loadUILayout();
        if (this.chType.lockPoFld == 'F' && this.domain.isChCreating == true) {
            this.chRecord.releaseNum = 0;
        }
        this.isWorkflowEnabled = (this.chType.enableChHold == "T" || this.chType.activateOutboundWorkflow == "T") ? true : false;
        this.isWorkflowReadOnly = !(this.isWorkflowEnabled && this.chRecord.chStatus == "WD" && this.domain.userHasEditAccess);
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.chRecord.chDateCreat = this.chRecord.chDateCreat ? this.frmtDateToDate(this.chRecord.chDateCreat) : null;
        this.chRecord.dueDate = this.chRecord.dueDate ? this.frmtDateToDate(this.chRecord.dueDate) : null;
    }

    populateCodes(lookUpArrayIsReady) {

        this.chRecord.customerTypeList = this.chData.customerTypes;

        this.chRecord.supplierList = [];
        if (this.userData.suppliers) {
            for (var i = 0; i < this.userData.suppliers.length; i++) {
                this.chRecord.supplierList.push(this.userData.suppliers[i]);
            }
            if (lookUpArrayIsReady) {
                //Auto select the supplier if there is only one to select and then lock the field
                if (this.chRecord.supplierList.length == 1 && !this.chRecord.chSupplier) {
                    this.chRecord.chSupplier = this.chRecord.supplierList[0];
                    this.lookUpUIElementById.chSupplier.isReadOnly = true;
                } else if (!this.chRecord.chSupplier) {
                    //Auto select default supplier if there is multiple available in list
                    if (this.chRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1) {
                        this.chRecord.chSupplier = this.userData.restrictSupplier;
                    }
                }
            }
        }

        this.chRecord.docPriorityList = ["", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

        let self = this;
        this.chRecord.fracasIdentifierList = [""];
        this.chRecord.partCriticalityList = [""];

        if (!super.objectIsEmpty(this.chData)) {
            if (this.chData.gFracasIdentifierList) {
                this.chData.gFracasIdentifierList.forEach(function (code) {
                    self.chRecord.gFracasIdentifierList.push(code.fracasIdentifier);
                });
            }

            if (this.chData.gpartCriticalityList) {
                this.chData.gpartCriticalityList.forEach(function (code) {
                    self.chRecord.partCriticalityList.push(code.partCriticalityCode);
                });
            }
        }
        this.updateSiteCode(lookUpArrayIsReady);
    }

    getCurrentDate() {
        let currentDate = new Date();
        return currentDate;
    }

    lookUpPO() {
        console.log('ngblur');

        if ((!this.domain.isChCreating && !this.domain.isChUpdating) || event.relatedTarget == null || (["chPo", "chLn", "releaseNum", "cancel"].indexOf(event.relatedTarget.id) != -1)) {
            return;
        }

        if (this.chRecord && this.chRecord.chPo && this.chRecord.chLn && (this.chRecord.releaseNum || this.chRecord.releaseNum == 0) && (this.chType.poNumberValidate == "V" || this.chType.poNumberValidate == "N")) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "poNumber": (this.chRecord.chPo).toUpperCase(),
                "poLine": this.chRecord.chLn,
                "releaseNum": this.chRecord.releaseNum
            };

            this.chIdentificationService.validatePO(params)
                .then(data => {
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message] + " " + this.vari[0].PLEASE_ENTER_CORRECT_INFO;
                        }
                        // this.isSaveDisable = true
                        this.chRecord.chPn = "";
                        this.chRecord.chPnDesc = "";
                        this.chRecord.mfgPartNumber = "";
                        this.chRecord.chCommodity = "";
                        this.chRecord.chPnRev = "";
                        this.chRecord.mslLevel = "";
                        this.chRecord.chBuyer = "";
                        this.chRecord.chModelNumber = "";
                        this.chRecord.chPartCriticality = "";
                        this.focusId = "chPo";

                        angular.element('#warningMessChIdent').modal('show');
                        this.isTraceByNoneDisabled = false;
                        this.isTraceByLotDateHeatDisabled = false;
                        this.isTraceBySerialDisabled = false;
                        this.isTraceByNone = true;
                        this.isTraceByLotDateHeat = false;
                        this.isTraceBySerial = false;
                        // $("#releaseNum").focus();
                        this.chRecord.chSupplier = "";
                        this.chRecord.siteCode = "";
                        this.lookUpUIElementById.chSupplier.isReadOnly = this.chType.lockSupplierFld === 'T' ? true : false;
                        this.lookUpUIElementById.siteCode.isReadOnly = this.lookUpUIElementById.chSupplier.isReadOnly == true ? true : false;
                    } else {
                        // this.isSaveDisable = false;
                        this.chRecord.chPn = data.partNumber;
                        this.chRecord.chPnDesc = data.partDesc;
                        this.chRecord.mfgPartNumber = data.mfgPartNumber;
                        this.chRecord.chCommodity = data.commRefNum;
                        this.chRecord.chPnRev = data.partRevision;
                        this.chRecord.mslLevel = data.mslLevel;
                        this.chRecord.chBuyer = data.partBuyer;
                        this.chRecord.chModelNumber = data.modelNumber;
                        this.chRecord.chPartCriticality = data.partCriticalityCode;

                        this.isTraceByLotDateHeatDisabled = (data.traceByLotCode == "T" || data.traceByHeatCode == "T" || data.traceByDateCode == "T") ? true : false;
                        this.isTraceBySerialDisabled = (data.traceBySerialNumber == "T") ? true : false;
                        if (this.isTraceByLotDateHeatDisabled || this.isTraceBySerialDisabled) {
                            this.isTraceByNoneDisabled = true;
                        }

                        this.chRecord.chSupplier = data.supplier;
                        this.chRecord.siteCode = data.siteCode;
                        this.updateSiteCode();
                        this.lookUpUIElementById.chSupplier.isReadOnly = this.lookUpUIElementById.chSupplier.isVisible == true ? true : this.lookUpUIElementById.chSupplier.isReadOnly;
                        this.lookUpUIElementById.siteCode.isReadOnly = this.lookUpUIElementById.siteCode.isVisible == true ? true : this.lookUpUIElementById.siteCode.isReadOnly;
                    }
                });
        }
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
        this.saveChType().then(success => {
            if (success) {
                this.updateRecordsToElementsRelation();
                let chType = this.chType.typeCode;
                let typeRev = this.chType.typeRev;
                let criticalView = this.getViewWithoutDataSources(this.criticalView);
                let quantityView = this.getViewWithoutDataSources(this.quantityView);
                let customerIdentificationView = this.getViewWithoutDataSources(this.customerIdentificationView);
                let reportedByView = this.getViewWithoutDataSources(this.reportedByView);
                let CHDrawerView = this.getViewWithoutDataSources(this.CHDrawerView);

                let uiLayout = { "criticalView": criticalView, "quantityView": quantityView, "customerIdentificationView": customerIdentificationView, "reportedByView": reportedByView, "adminDrawerView": CHDrawerView };
                let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

                let params = {
                    "loginId": this.userData.loginId,
                    "screenName": this.name,
                    "typeCode": chType,
                    "typeRev": typeRev,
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
            }
        });
    }

    loadTraceByLotGrid() {
        this.traceByLotGridConfig = this.getTraceByLotGridConfig();
        this.traceByLotGridData = [];
        if (this.isTraceBySerial) {
            for (let i = 0; i < this.traceBySerialGridData.length; i++) {
                let element = {
                    "serialNumber": this.traceBySerialGridData[i].serialNumber,
                    "lotCode": null,
                    "dateCode": null,
                    "heatCode": null,
                    "quantity": 1
                };
                this.traceByLotGridData.push(element);
            }
        }
    }

    lotTraceAdd() {
        let dataGrid = getGridInstance(this.traceByLotGridContainer);
        dataGrid.addRow();
    }

    lotTraceDelete() {
        let dataGrid = getGridInstance(this.traceByLotGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach(rowKeys, (row) => {
                $log.info('lotTraceDelete row', row);
                let rIndex = gridGetRowIndexByKey(self.traceByLotGridContainer, row);
                gridDeleteRow(self.traceByLotGridContainer, rIndex);
            });
        }
    }

    openWorkflowModal() {
        this.focusId = "";
        //set temp values for CH data for binding
        this.currentWorkflow.operationCode = this.chRecord.operationCode;
        this.currentWorkflow.stepOrder = this.chRecord.stepOrder;
        this.currentWorkflow.stepOrderSub = this.chRecord.stepOrderSub;
        this.currentWorkflow.holdOperationCode = this.chRecord.holdOperationCode;
        this.currentWorkflow.holdStepOrder = this.chRecord.holdStepOrder;
        this.currentWorkflow.holdStepOrderSub = this.chRecord.holdStepOrderSub;
        this.currentWorkflow.reworkOperationCode = this.chRecord.reworkOperationCode;
        this.currentWorkflow.reworkStepOrder = this.chRecord.reworkStepOrder;
        this.currentWorkflow.reworkStepOrderSub = this.chRecord.reworkStepOrderSub;
        angular.element('#workflowModal').modal('show');
    }

    cancelWorkflow() {
        angular.element('#workflowModal').modal('hide');
    }

    workflowWarningClickOk() {
        angular.element('#workflowModal').modal('show');
    }

    saveWorkflow() {
        let params = {
            "businessUnit": this.chRecord.businessUnit,
            "workOrder": this.chRecord.workOrder,
            "holdOperationCode": this.currentWorkflow.holdOperationCode,
            "holdStepOrder": this.currentWorkflow.holdStepOrder,
            "holdStepOrderSub": this.currentWorkflow.holdStepOrderSub,
            "reworkOperationCode": this.currentWorkflow.reworkOperationCode,
            "reworkStepOrder": this.currentWorkflow.reworkStepOrder,
            "reworkStepOrderSub": this.currentWorkflow.reworkStepOrderSub,
        };

        this.dataService.validateChWorkFlow(params).then(data => {
            if (data.data.message) {
                this.focusId = data.data.message;
                let field = (this.focusId == "reworkOperationCode") ? "REWORK" : "HOLD";
                this.warningMessage = this.vari[0].OP_DOES_NOT_EXIST_ROUTING;
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][field]);
                angular.element('#workflowModal').modal('hide');
                angular.element('#workflowWarningMess').modal('show');
            } else {
                angular.element('#workflowModal').modal('hide');
                if (this.chRecord.operationCode != this.currentWorkflow.operationCode ||
                    this.chRecord.stepOrder != this.currentWorkflow.stepOrder ||
                    this.chRecord.holdOperationCode != this.currentWorkflow.holdOperationCode ||
                    this.chRecord.reworkOperationCode != this.currentWorkflow.reworkOperationCode ||
                    this.chRecord.reworkStepOrder != this.currentWorkflow.reworkStepOrder ||
                    this.chRecord.reworkStepOrderSub != this.currentWorkflow.reworkStepOrderSub) {
                    this.chRecord.operationCode = this.currentWorkflow.operationCode;
                    this.chRecord.stepOrder = this.currentWorkflow.stepOrder;
                    this.chRecord.holdOperationCode = this.currentWorkflow.holdOperationCode;
                    this.chRecord.holdStepOrder = this.currentWorkflow.holdStepOrder;
                    this.chRecord.holdStepOrderSub = this.currentWorkflow.holdStepOrderSub;
                    this.chRecord.reworkOperationCode = this.currentWorkflow.reworkOperationCode;
                    this.chRecord.reworkStepOrder = this.currentWorkflow.reworkStepOrder;
                    this.chRecord.reworkStepOrderSub = this.currentWorkflow.reworkStepOrderSub;
                    this.domain.isChUpdating = true;
                    this.saveChDataToDb();
                }
            }
        });
    }

    openPhysicalAccountability() {
        this.currentPhysUpdate = false;
        this.currentDateCheckedStatus = null;
        this.originalPaComments = null;
        if (this.chRecord.physAccountMtsn) {
            let chParams = {
                "businessUnit": this.chRecord.businessUnit,
                "moduleType": 'CH',
                "rStatus": 'A',
                "mtsn": this.chRecord.physAccountMtsn
            };
            this.dataService.getMemoText(chParams).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message; //may need to change later
                    angular.element('#warningMessChIdent').modal('show');
                } else {
                    if (data.data) {
                        this.currentPhysAccountability.paComments = data.data.text;
                        this.originalPaComments = this.currentPhysAccountability.paComments;
                    }
                }
            });
        }

        this.currentPhysAccountability.dateCheckedOut = (this.chRecord.dateCheckedOut) ? this.dateToFrmtDateDetailed(this.chRecord.dateCheckedOut) : null;
        this.currentPhysAccountability.checkedOutBy = this.chRecord.checkedOutBy;

        this.currentPhysAccountability.dateCheckedIn = (this.chRecord.dateCheckedIn) ? this.dateToFrmtDateDetailed(this.chRecord.dateCheckedIn) : null;
        this.currentPhysAccountability.checkedInBy = this.chRecord.checkedInBy;
        this.currentPhysAccountability.dateReleased = (this.chRecord.dateReleased) ? this.dateToFrmtDateDetailed(this.chRecord.dateReleased) : null;
        this.currentPhysAccountability.releasedBy = this.chRecord.releasedBy;
        this.currentPhysAccountability.chLocation = this.chRecord.chLocation;
        this.currentPhysAccountability.checkedStatus = this.chRecord.checkedStatus ? ((this.chRecord.checkedStatus == "o") ? "O" : this.chRecord.checkedStatus) : "O";

        //frmtDateToDate(strDate);  //convert string date into javascript object
        //dateToFrmtDate(dateObj);  //convert date object into mmm/dd/yyyy format
        angular.element('#physicalAccountabilityModal').modal('show');
    }

    setCheckedOutStatus() {
        this.currentPhysAccountability.checkedStatus = "O";
        this.dataService.getCurrentDBTime().then(result => {
            this.currentPhysAccountability.dateCheckedOut = this.dateToFrmtDate(result.data.currentDate);
        });
        this.currentPhysAccountability.checkedOutBy = this.userData.loginId;
        this.currentPhysAccountability.dateCheckedIn = null;
        this.currentPhysAccountability.checkedInBy = null;

        this.paDateCheckedStatus = "O";
        this.currentPhysAccountability.checkedInBy = null;
        this.currentPhysUpdate = true;
    }

    setCheckedInStatus() {
        this.currentPhysAccountability.checkedStatus = "I";
        this.dataService.getCurrentDBTime().then(result => {
            this.currentPhysAccountability.dateCheckedIn = this.dateToFrmtDate(result.data.currentDate);
        });
        this.currentPhysAccountability.checkedInBy = this.userData.loginId;
        this.currentPhysAccountability.dateCheckedOut = null;
        this.currentPhysAccountability.checkedOutBy = null;
        this.paDateCheckedStatus = "I";
        this.currentPhysUpdate = true;
    }
    setReleasedStatus() {
        this.currentPhysAccountability.checkedStatus = "R";
        this.dataService.getCurrentDBTime().then(result => {
            this.currentPhysAccountability.dateReleased = this.dateToFrmtDate(result.data.currentDate);
        });
        this.currentPhysAccountability.releasedBy = this.userData.loginId;
        this.currentPhysAccountability.dateCheckedOut = null;
        this.currentPhysAccountability.checkedOutBy = null;
        this.currentPhysAccountability.dateCheckedIn = null;

        this.currentPhysAccountability.checkedInBy = null;

        this.paDateCheckedStatus = "R";
        this.currentPhysUpdate = true;
    }
    setUnRelease() {
        this.currentPhysAccountability.dateReleased = null;
        this.currentPhysAccountability.releasedBy = null;
        this.physUnReleaseButton = false;
        this.setCheckedOutStatus();
    }

    closePhysicalAccountability() {
        if (this.currentPhysAccountability.chLocation != this.chRecord.chLocation) {
            this.currentPhysUpdate = true;
        }
        if (this.currentPhysAccountability.paComments != this.originalPaComments) {
            this.paUpdatedComments = this.currentPhysAccountability.paComments;
            this.isPaCommentsUpdating = true;
            this.currentPhysUpdate = true;
        }
        this.originalPaComments = null;

        this.chRecord.dateCheckedOut = this.currentPhysAccountability.dateCheckedOut ? this.frmtDateDetailedToDate(this.currentPhysAccountability.dateCheckedOut) : null;
        this.chRecord.checkedOutBy = this.currentPhysAccountability.checkedOutBy;
        this.chRecord.dateCheckedIn = this.currentPhysAccountability.dateCheckedIn ? this.frmtDateDetailedToDate(this.currentPhysAccountability.dateCheckedIn) : null;
        this.chRecord.checkedInBy = this.currentPhysAccountability.checkedInBy;
        this.chRecord.dateReleased = this.currentPhysAccountability.dateReleased ? this.frmtDateDetailedToDate(this.currentPhysAccountability.dateReleased) : null;
        this.chRecord.chLocation = this.currentPhysAccountability.chLocation;
        this.chRecord.checkedStatus = this.currentPhysAccountability.checkedStatus;
        this.currentPhysAccountability = {};
        angular.element('#physicalAccountabilityModal').modal('hide');
        if (this.currentPhysUpdate == true) {
            this.domain.isChUpdating = true;
        }

        this.saveData();
    }

    cancelPhysicalAccountability() {
        this.currentPhysAccountability = {};
        this.currentPhysUpdate == false;
        this.isPaCommentsUpdating == false;
        this.paDateCheckedStatus = null;
        this.originalPaComments = null;
        this.paUpdatedComments = null;
        angular.element('#physicalAccountabilityModal').modal('hide');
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
    getTraceByLotGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chIdentificationService.getTraceByLotGridColumns(this.vari[0], this.isTraceBySerial);
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            //'editing.allowDeleting': 'vm.gridcanedit',
            //'editing.allowAdding':   'vm.gridcanedit',
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let currentRow = gridGetRowIndexByKey(this.traceByLotGridContainer, e.key);
            if (this.selectedRowIndex !== currentRow) {
                gridSelectRows(this.traceByLotGridContainer, e.key, false);
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (e.dataField === 'lotCode') {
                    e.editorElement.addClass('uppercase');
                    this.columnValueChanged(e, 'lotCode');
                } else if (e.dataField === 'heatCode') {
                    e.editorElement.addClass('uppercase');
                    this.columnValueChanged(e, 'heatCode');
                } else if (e.dataField === 'dateCode') {
                    e.editorElement.addClass('uppercase');
                    this.columnValueChanged(e, 'dateCode');
                }
            }
        }
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            //On grid data update this event is getting fired with null selected data
            if (e.selectedRowsData.length > 0) {
                let currentRow = gridGetRowIndexByKey(this.traceByLotGridContainer, e.selectedRowsData[0]);
                if (this.selectedRowIndex !== currentRow) {
                    gridSaveEditData(this.traceByLotGridContainer);
                    // this.saveTaskPlans(true);
                    // this.updateMemoText(e.selectedRowsData[0]);
                    // this.capaAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpTaskPlan;
                    // this.followUpAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpFollowup;
                    this.selectedRowIndex = gridGetRowIndexByKey(this.traceByLotGridContainer, e.selectedRowsData[0]);
                }
            }
            if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
                e.component.selectRowsByIndexes(this.selectedRowIndex);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.onRowRemoving = (e) => {
            $log.info('onRowRemoving', e);
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
        };
        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
        };

        return gridConfig;
    }

    loadTraceBySerialGrid() {
        this.traceBySerialGridConfig = this.getTraceBySerialGridConfig();
        if (this.workOrder) {
            this.traceBySerialGridData = this.workOrderSerials;
            this.numberOfSn = this.traceBySerialGridData.length;
        } else {
            this.traceBySerialGridData = [];
        }
    }

    getTraceBySerialGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chIdentificationService.getTraceBySerialGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.height = 350;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding': 'vm.gridcanedit',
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
                this.traceBySerialGridSelectedData = e.selectedRowsData[0].serialNumber;
            }
            if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
                e.component.selectRowsByIndexes(this.selectedRowIndex);
            }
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

    getAssociatedWoGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.chIdentificationService.getAssociatedWoGridColumns(this.vari[0], this.$scope, this.$compile);
        // gridConfig['selection'] =  {
        //     mode: 'single'
        // }
        // gridConfig['paging'] = {
        //     enabled: false
        // }
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 400;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.repaintGrid) { // grid isn't always loading showing all data
                self.repaintGrid = false;
                var dataGrid = getGridInstance(self.associatedWoListGridContainer);
                dataGrid.refresh();
            }
            this.selectWOGridRow(this.assocWoIndex);
        };
        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                this.assocWoIndex = gridGetRowIndexByKey(this.associatedWoListGridContainer, e.selectedRowsData[0]);
                this.currentAssocWo = e.selectedRowsData[0];
            }
        };
        gridConfig.onRowRemoved = (e) => {
            $log.info('onRowRemoved', e);
            this.assocWo = e.data;
            this.updateAssociatedWO(null, null);
        };

        return gridConfig;
    }

    populateChSerialMaster(gridData) {
        for (let i = 0; i < gridData.length; i++) {
            let element = {
                "businessUnit": this.userData.businessUnit,
                "transactSn": 0,
                "serialNumber": gridData[i].serialNumber ? gridData[i].serialNumber : null,
                "dateCode": gridData[i].dateCode ? gridData[i].dateCode : null,
                "heatCode": gridData[i].heatCode ? gridData[i].heatCode : null,
                "lotCode": gridData[i].lotCode ? gridData[i].lotCode : null,
                "quantity": gridData[i].quantity ? gridData[i].quantity : 1,
                "modLinkTransactSn": null,
                "modLinkFrom": null
            };
            this.serialMasterList.push(element);
        }
    }

    defaultAll() {
        if (this.traceByLotGridData && this.traceByLotGridData.length > 0) {
            for (let i = 0; i < this.traceByLotGridData.length; i++) {
                this.traceByLotGridData[i].dateCode = this.defaultDateCode;
                this.traceByLotGridData[i].heatCode = this.defaultHeatCode;
                this.traceByLotGridData[i].lotCode = this.defaultLotCode;
            }
        }
    }

    warningClickOk() {
        this.doFocus();
    }

    supplierEditUpdated() {
        this.updateSiteCode();
        this.dataModified();
    }

    updateSiteCode(lookUpArrayIsReady) {
        if (this.userData.restrictSupplier) {
            this.chRecord.siteCodeList = [];
            let chSupplier = this.chRecord.chSupplier;
            for (var i in this.userData.supplierSiteCodeMap[chSupplier]) {
                this.chRecord.siteCodeList.push(this.userData.supplierSiteCodeMap[chSupplier][i]);
            }
            if (lookUpArrayIsReady) {
                //Auto select the supplier if there is only one to select and then lock the field
                if (this.chRecord.supplierList.length == 1 && this.chRecord.siteCodeList.length == 1) {
                    this.chRecord.siteCode = this.chRecord.siteCodeList[0];
                    this.lookUpUIElementById.siteCode.isReadOnly = true;
                } else {
                    //Auto select default site code if there is multiple available in list
                    if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && this.chRecord.siteCodeList.indexOf(this.userData.restrictSupplierSite) > -1) {
                        this.chRecord.siteCode = this.userData.restrictSupplierSite;
                    }
                }
            }
            //Clear the sitecode on supplier number change
            if (this.chRecord.siteCodeList && this.chRecord.siteCode && this.chRecord.siteCodeList.indexOf(this.chRecord.siteCode) < 0) {
                this.chRecord.siteCode = "";
            }
        } else {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.chRecord && this.chRecord.chSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier": this.chRecord.chSupplier
            };
            this.chIdentificationService.validateSupplier(params).then(data => {
                this.chRecord.siteCodeList = data.siteCodeList;
                if (this.chRecord.siteCodeList && this.chRecord.siteCode && this.chRecord.siteCodeList.indexOf(this.chRecord.siteCode) < 0) {
                    this.chRecord.siteCode = "";
                }
            });
        }
    }

    openChSupplierFindForm() {
        if (!this.getIsStatusViewOnly()) {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }
    }

    supplierFindFormGridClickOK(supplierRowData) {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        this.chRecord.chSupplier = supplierRowData.supplierNumber;
    }

    changeState() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            this.$state.go(this.goingToStateWithoutSaving, {});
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
                        if (!this.isFromChUIConfig && !this.chRecord.chsn && !this.continueWithoutSaving) {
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
                    if (this.chRecord && this.chRecord.chsn > 0) {
                        this.saveChDataToDb(true);
                        super.unlockCh(this.chRecord.chsn);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    insertPartNumber() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        this.chRecord.chPn = selectedRow[0].partNumber;
        this.dataModified();
    }

    insertPoNumber() {
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this, true);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        this.chRecord.chPo = selectedRow[0].poNumber;
        this.chRecord.chLn = selectedRow[0].poLine;
        this.chRecord.releaseNum = selectedRow[0].releaseNum;
        this.dataModified();
    }

    openCustomerFindForm() {
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        this.chRecord.customerNumber = selectedRow[0].customer;
        this.dataModified();
    }

    openChReceiverFindForm() {
        angular.element('#receiverQuery').modal('show');
        openReceiverFindForm(this);
    }

    receiverFindFormGridClickOK(selectedRow) {
        angular.element('#receiverQuery').modal('hide');
        if (!this.addNewReceiversFlag) {
            this.chRecord.chRecNum = selectedRow.receiverNum;
            this.dataModified();
        } else {
            this.addNewAssociatedReceivers(selectedRow);
        }
    }
    //loginId find form
    //3 separate buttons open the same find form.
    //setting a value to determine which button is pressed
    openCheckedOutLoginFindForm() {
        this.physicalAccountLoginIdCaller = "checkedOutBy";
        this.openPhysicalAccountabilityLoginFindForm();
    }
    openCheckedInLoginFindForm() {
        this.physicalAccountLoginIdCaller = "checkedInBy";
        this.openPhysicalAccountabilityLoginFindForm();
    }
    openReleasedByLoginFindForm() {
        this.physicalAccountLoginIdCaller = "releasedBy";
        this.openPhysicalAccountabilityLoginFindForm();
    }

    openLocationForm() {
        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this, enums.MODULE_NAME_CH);
    }

    locationFindFormGridClickOK(selectedRow) {
        this.currentPhysAccountability.chLocation = selectedRow[0].locateCode;
        angular.element('#locationQuery').modal('hide');
    }

    openWorkOrderFindForm() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(selectedRow) {
        angular.element('#WorkOrderFind').modal('hide');
        if (this.addingAssociatedWO) {
            this.addNewAssociatedWO(selectedRow);
        } else {
            this.chRecord.workOrder = selectedRow.workOrder;
            this.chRecord.chPn = selectedRow.partNumber;
            this.chRecord.chProject = selectedRow.project;
            this.chRecord.chPnRev = selectedRow.partRevision;
            this.chRecord.planner = selectedRow.planner;
            this.chRecord.chPnDesc = selectedRow.partDesc;
            this.chRecord.chPartCriticality = selectedRow.partCriticalityCode;
            this.chRecord.mslLevel = selectedRow.moistureSensitivityLevel;
            this.chRecord.unitOfMeasure = selectedRow.unitOfMeasure;
            this.chRecord.productGroup = selectedRow.productGroup;
            this.chRecord.productSubgroup = selectedRow.productSubgroup;
            this.chRecord.fracasIdentifier = selectedRow.fracasIdentifier;
            this.chRecord.warehouse = selectedRow.warehouse;
            this.chRecord.chFactoryCode = selectedRow.factoryCode;
            this.chRecord.chModelNumber = selectedRow.modelNumber;
            this.chRecord.chCommodity = selectedRow.commodityCode;
            this.chRecord.chBuyer = selectedRow.partBuyer;
            this.chRecord.partFamily = selectedRow.partFamily;
            this.chRecord.chPriority = selectedRow.priorityRating;
            this.chRecord.chContract = selectedRow.contract;
            this.chRecord.chDrawNum = selectedRow.drawingNumber;
            /**
             * TODO - Discuss with Niraj why these values are not showing up on the screen
             * even though the bindValue matches and dataModified is triggered.
            this.chRecord.chModelNumber = "MODEL NUM";
            this.chRecord.chPartCriticality = 'PART CRIT'; //drop down
            this.chRecord.partFamily = "partFamily";
            this.chRecord.productGroup = "PRD GRP";
            this.chRecord.productSubgroup = "PRD SUB GRP";
            this.chRecord.fracasIdentifier = "FRACAS"; //DROPDOWN
             */
            this.workOrderModified();
        }
    }

    openLocationFindForm() {
        let findFormParams = {};
        findFormParams.moduleType = "CH";
        findFormParams.useContractToLocation = this.chType.useContractToLocation;
        findFormParams.contract = this.chRecord.chContract;

        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this, findFormParams);
    }

    locationFindFormGridClickOK(selectedRow) {
        angular.element('#locationQuery').modal('hide');
        this.chRecord.chLocation = selectedRow[0].locateCode;
        this.dataModified();
    }

    openProcessCodeFindForm() {
        angular.element('#processCodeQuery').modal('show');
        openProcessCodeFindForm(this);
    }

    processCodeFindFormGridClickOK(selectedRow) {
        angular.element('#processCodeQuery').modal('hide');
        this.chRecord.processCode = selectedRow[0].processCode;
        this.dataModified();
    }

    openProgramFindForm() {
        let findFormParams = {};
        findFormParams.moduleType = "CH";
        findFormParams.useContractToProgram = this.chType.useContractToProgram;
        findFormParams.contract = this.chRecord.chContract;
        findFormParams.useProjectToProgram = this.chType.useProjectToProgram;
        findFormParams.project = this.chRecord.chProject;

        angular.element('#programQuery').modal('show');
        openProgramFindForm(this, findFormParams);
    }

    programFindFormGridClickOK(selectedRow) {
        angular.element('#programQuery').modal('hide');
        this.chRecord.chProgramcode = selectedRow[0].programCode;
        this.dataModified();
    }

    openOperationFindForm() {
        let findFormParams = {};
        findFormParams.appliesTo = ["APPLIES_TO_CH"];
        findFormParams.useFactoryToOperation = this.chType.useFactoryToOperation;
        findFormParams.factory = this.chRecord.chFactoryCode;
        findFormParams.workOrder = this.chRecord.workOrder;
        findFormParams.filterOpcodeFindForm = this.chType.filterOpcodeFindForm;

        angular.element('#OperationFind').modal('show');
        openOperationFindForm(this, findFormParams);
    }

    selectOperationFind(selectedRow) {
        angular.element('#OperationFind').modal('hide');
        this.chRecord.operationCode = selectedRow[0].operationCode;
        this.dataModified();
    }

    openSupPartFindForm() {
        this.focusId = 'chSupPn';
        angular.element('#alternatePartQuery').modal('show');
        openAlternatePartFindForm(this, this.chRecord.chPn);
    }

    openMfgPartFindForm() {
        this.focusId = 'mfgPartNumber';
        angular.element('#alternatePartQuery').modal('show');
        openAlternatePartFindForm(this, this.chRecord.chPn);
    }

    alternatePartGridClickOK(selectedRow) {
        angular.element('#alternatePartQuery').modal('hide');
        if (this.focusId == 'chSupPn') {
            this.chRecord.chSupPn = selectedRow.supplierPartNumber;
            this.dataModified();
        } else if (this.focusId == 'mfgPartNumber') {
            this.chRecord.mfgPartNumber = selectedRow.mfgPartNumber;
            this.dataModified();
        }
    }

    openFactoryFindForm() {
        angular.element('#factoryQuery').modal('show');
        openFactoryFindForm(this, "CH");
    }

    factoryFindFormGridClickOK(selectedRow) {
        angular.element('#factoryQuery').modal('hide');
        this.chRecord.chFactoryCode = selectedRow[0].factoryCode;
        this.dataModified();
    }

    openProductGroupFindForm() {
        angular.element('#productGroupQuery').modal('show');
        openProductGroupFindForm(this);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        this.chRecord.productGroup = selectedRow[0].productGroup;
        this.dataModified();
    }

    openProductSubGroupFindForm() {
        angular.element('#productSubGroupQuery').modal('show');
        openProductSubGroupFindForm(this);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        this.chRecord.productSubgroup = selectedRow[0].productSubgroup;
        this.dataModified();
    }

    openWorkCenterFindForm() {
        angular.element('#workCenterQuery').modal('show');
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(selectedRow) {
        angular.element('#workCenterQuery').modal('hide');
        this.chRecord.workCenter = selectedRow.workCenter;
        this.dataModified();
    }

    openProjectFindForm() {
        let findFormParams = {};
        findFormParams.useProgramToProject = this.chType.useProgramToProject;
        findFormParams.programCode = this.chRecord.chProgramcode;

        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this, findFormParams);
    }

    projectFindFormGridClickOK(selectedRow) {
        angular.element('#projectQuery').modal('hide');
        this.chRecord.chProject = selectedRow[0].project;
    }

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }

    clickContractOkFunction(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        this.chRecord.chContract = selectedRow[0].contract;
    }

    drilldownAuthor() {
        this.viewInfoDrilldown(this.chRecord.chInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }
    drilldownSupervisor() {
        this.viewInfoDrilldown(this.chRecord.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }
    drilldownBuyer() {
        this.viewInfoDrilldown(this.chRecord.chBuyer, this.vari[0].PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }
    drilldownPlanner() {
        this.viewInfoDrilldown(this.chRecord.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    openAssociatedReceiverModal() {
        if (this.lookUpUIElementById.chRecNum.isAddButtonEnable) {
            if (this.chRecord && this.chRecord.chsn > 0 && this.chRecord.businessUnit && this.chRecord.chRecNum) {
                this.currentAssocReceiver = {};
                angular.element("#associatedReceiverModal").modal("show");
                this.assocaitedReceiversGridConfig = this.getAssociatedReceiversGridConfig();
                let params = {
                    "chsn": this.chRecord.chsn,
                    "businessUnit": this.chRecord.businessUnit
                };
                this.chIdentificationService.getChMutipleReceivers(params).then(data => {
                    if (data.message) {
                        angular.element("#associatedReceiverModal").modal("hide");
                        this.warningMessage = data.message;
                        angular.element("#warningMessChIdent").modal("show");
                    } else {
                        if (data.chMutipleReceiversList) {
                            this.assocaitedReceiversGridData = data.chMutipleReceiversList;
                        } else {
                            this.assocaitedReceiversGridData = [];
                        }
                    }
                });
            }
        }
    }

    getAssociatedReceiversGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chIdentificationService.getAssociatedReceiversGridColumns(this.vari[0], this.$scope, this.$compile);
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'virtual',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            this.selectReceiverRowFromList(e);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            //On grid data update this event is getting fired with null selected data
        };
        gridConfig.onRowRemoved = (e) => {
            $log.info('onRowRemoved', e);
            this.saveReceiversData();
            this.selectReceiverRowFromList(e);
            //On grid data update this event is getting fired with null selected data
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.currentAssocReceiver = e.data;
        };
        // gridConfig['onRowRemoving'] = (e) => {
        //     $log.info('onRowRemoving', e);
        // }
        // gridConfig['onInitNewRow'] = (e) => {
        //     $log.info('onInitNewRow', e);
        // }
        // gridConfig['onRowUpdating'] =(e) => {
        //     $log.info('onRowUpdating');
        // }

        return gridConfig;
    }

    selectReceiverRowFromList(e) {
        let dataGrid = getGridInstance(this.assocaitedReceiversGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length == 0) {
            e.component.selectRowsByIndexes(0);
            this.currentAssocReceiver = e.component.getSelectedRowsData(0)[0];
        }
    }

    addNewReceivers() {
        this.addNewReceiversFlag = true;
        angular.element("#associatedReceiverModal").modal("hide");
        angular.element('#receiverQuery').modal('show');
        openReceiverFindForm(this);
    }

    addNewAssociatedReceivers(selectedRowReceiver) {
        if (selectedRowReceiver) {
            if (!this.checkForDuplicateReceiverData(selectedRowReceiver)) {
                this.addNewReceiversFlag = false;
                angular.element('#receiverQuery').modal('hide');
                angular.element("#associatedReceiverModal").modal("show");
                let associatedGridRow = {};
                associatedGridRow.chMultipleReceiversPk = 0;
                associatedGridRow.chsn = this.chRecord.chsn;
                associatedGridRow.addedReceiverQty = null;
                associatedGridRow.receiverNum = selectedRowReceiver.receiverNum;
                associatedGridRow.partNumber = selectedRowReceiver.partNumber;
                associatedGridRow.poNumber = selectedRowReceiver.poNumber;
                associatedGridRow.lineNumber = selectedRowReceiver.lineNumber;
                associatedGridRow.businessUnit = selectedRowReceiver.businessUnit;
                associatedGridRow.releaseNum = selectedRowReceiver.releaseNum;
                associatedGridRow.wdsProject = selectedRowReceiver.wdsProject;
                associatedGridRow.supplier = selectedRowReceiver.supplier;
                associatedGridRow.inspBy = selectedRowReceiver.inspBy;
                associatedGridRow.dateRec = selectedRowReceiver.dateRec;
                associatedGridRow.dateInsp = selectedRowReceiver.dateInsp;
                associatedGridRow.dueDate = selectedRowReceiver.dueDate;
                associatedGridRow.dateCompleted = selectedRowReceiver.dateCompleted;
                associatedGridRow.lotQty = selectedRowReceiver.lotQty;
                associatedGridRow.isSerialized = selectedRowReceiver.isSerialized == "T" ? true : false;
                associatedGridRow.isLotControlled = selectedRowReceiver.isLotControlled == "T" ? true : false;
                associatedGridRow.isLotAndSerialized = selectedRowReceiver.isLotSerial == "T" ? true : false;

                this.newlyAddedReceiverRow = associatedGridRow;
                this.assocaitedReceiversGridData.push(associatedGridRow);

                if (this.chRecord.chSerials == "F" && this.chRecord.chLotControlled == "F") {
                    if (this.chType.adjustChQtyToRiQty == "F") {
                        this.addRecQtyToChMessage = this.vari[0].ADD_QTY_TO_CH;
                        this.recQty = 0;
                        angular.element("#addRecQtyModal").modal("show");
                    } else {
                        associatedGridRow.addedReceiverQty = associatedGridRow.lotQty;
                    }
                } else {
                    if (this.chType.autoAllocateRiSnTrace == "F") {
                        this.openAllocateDeallocateReceiverModal();
                    } else {
                        this.autoAllocateReceiverTracebility();
                    }
                }
            } else {
                angular.element("#associatedReceiverModal").modal("show");
            }
        }
    }

    checkForDuplicateReceiverData(selectedRowReceiver) {
        let duplicateReceiverExist = false;
        for (let i = 0; i < this.assocaitedReceiversGridData.length; i++) {
            if (this.assocaitedReceiversGridData[i].receiverNum == selectedRowReceiver.receiverNum) {
                duplicateReceiverExist = true;
                break;
            }
        }
        return duplicateReceiverExist;
    }

    deleteReceiver() {
        let dataGrid = getGridInstance(this.assocaitedReceiversGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach(rowKeys, (row) => {
                $log.info('clickDelete row', row);
                let rIndex = gridGetRowIndexByKey(self.assocaitedReceiversGridContainer, row);
                gridDeleteRow(self.assocaitedReceiversGridContainer, rIndex);
            });
        }
    }

    saveReceiversData() {
        let nonconform = angular.copy(this.chRecord);
        this.changeDatesToDbCompatibleFormat(nonconform);
        let chMultipleReceiverList = [];
        for (let i = 0; i < this.assocaitedReceiversGridData.length; i++) {
            let chMutipleReceivers = {
                "chMultipleReceiversPk": this.assocaitedReceiversGridData[i].chMultipleReceiversPk,
                "chsn": this.assocaitedReceiversGridData[i].chsn,
                "receiverNum": this.assocaitedReceiversGridData[i].receiverNum,
                "poNumber": this.assocaitedReceiversGridData[i].poNumber,
                "lineNumber": this.assocaitedReceiversGridData[i].lineNumber,
                "businessUnit": this.assocaitedReceiversGridData[i].businessUnit,
                "addedReceiverQty": this.assocaitedReceiversGridData[i].addedReceiverQty,
                "releaseNum": this.assocaitedReceiversGridData[i].releaseNum,
                "lotQty": this.assocaitedReceiversGridData[i].lotQty
            };
            chMultipleReceiverList.push(chMutipleReceivers);
        }
        let params = {
            "chMultipleReceiverList": chMultipleReceiverList,
            "chsn": this.chRecord.chsn,
            "businessUnit": this.chRecord.businessUnit,
            "chRecord": nonconform
        };
        this.chIdentificationService.saveChMutipleReceivers(params).then(data => {
            this.refreshAssociatedReceiverGridData(data);
        });
    }

    addReceiverQtyToChClickOk() {
        this.recQtyWarningShow = false;
        let dataGrid = getGridInstance(this.assocaitedReceiversGridContainer);
        dataGrid.selectRows(this.newlyAddedReceiverRow, false);
        let selectedRowData = dataGrid.getSelectedRowsData()[0];
        if (this.recQty > 0 && selectedRowData.lotQty >= this.recQty) {
            selectedRowData.addedReceiverQty = this.recQty;
            angular.element("#addRecQtyModal").modal("hide");
            this.saveReceiversData();
            // this.chRecord.chQtyCh = (this.chRecord.chQtyCh !=0 && this.chRecord.chQtyCh)? this.chRecord.chQtyCh + this.recQty: this.recQty;
            // this.chRecord.chLotQty = (this.chRecord.chLotQty !=0 && this.chRecord.chLotQty)? this.chRecord.chLotQty + this.recQty: this.recQty;
            // this.chRecord.chQtyInsp = (this.chRecord.chQtyInsp !=0 && this.chRecord.chQtyInsp)? this.chRecord.chQtyInsp + this.recQty: this.recQty;
        } else {
            this.recQtyWarningShow = true;
        }
    }

    openAllocateDeallocateReceiverModal() {
        if (this.newlyAddedReceiverRow.isLotControlled || this.newlyAddedReceiverRow.isSerialized || this.newlyAddedReceiverRow.isLotAndSerialized) {
            this.tracebilityMode = 'RI';
            let params = {
                "businessUnit": this.newlyAddedReceiverRow.businessUnit,
                "receiverNum": this.newlyAddedReceiverRow.receiverNum,
                "isLotControlled": this.newlyAddedReceiverRow.isLotControlled,
                "isSerialized": this.newlyAddedReceiverRow.isSerialized,
                "isLotAndSerialized": this.newlyAddedReceiverRow.isLotAndSerialized
            };
            this.chIdentificationService.getReceiverTracebility(params).then(data => {
                if (data.message) {

                } else {
                    if (data.receiverTraceabilityList && data.receiverTraceabilityList.length > 0) {
                        angular.element("#allocateDeallocateTraceableGridModal").modal("show");
                        this.traceGridConfig = this.getTraceableGridConfig(this.tracebilityMode);
                        this.assignGridConfig = this.getTraceableGridConfig(this.tracebilityMode);
                        this.assignGridData = data.receiverTraceabilityList;
                        this.traceGridData = [];
                    } else {
                        this.assignGridData = [];
                        this.traceGridData = [];
                    }
                }
            });
        }
    }
    // for WO serial number modal
    inputSerial() {
        var found = false;
        var selectedOpts = $('#assignedSerial option');
        let foundOpts = [];
        for (var i = 0; i < selectedOpts.length; i++) {
            if (selectedOpts[i].value == $('#inputAssignedSerial').val()) {
                found = true;
                foundOpts.push(selectedOpts[i]);
                this.manageAssignedUnassignedSerials(this.assignGridData, this.assignGridDataIndexMap, this.traceGridData, this.traceGridDataIndexMap, foundOpts);
                $('#inputAssignedSerial').val("");
                break;
            }
        }
        if (found == false) {
            selectedOpts = $('#unassignedSerial option');
            // console.log($('#inputAssignedSerial').val());
            for (i = 0; i < selectedOpts.length; i++) {
                if (selectedOpts[i].value == $('#inputAssignedSerial').val()) {
                    found = true;
                    foundOpts.push(selectedOpts[i]);
                    this.manageAssignedUnassignedSerials(this.traceGridData, this.traceGridDataIndexMap, this.assignGridData, this.assignGridDataIndexMap, foundOpts);
                    $('#inputAssignedSerial').val("");
                    break;
                }
            }
        }
    }

    manageAssignedUnassignedSerials(arrayFrom, arrayFromIndexMap, arrayTo, arrayToIndexMap, selectedOpts) {
        //var x = "STAHP HERE";
        if (selectedOpts) {
            for (let i = 0; i < selectedOpts.length; i++) {
                let elementIndex = arrayFromIndexMap.indexOf(selectedOpts[i].value);
                if (elementIndex > -1) {
                    arrayTo.push(arrayFrom[elementIndex]);
                    arrayFrom.splice(elementIndex, 1);
                    arrayToIndexMap.push(arrayFromIndexMap[elementIndex]);
                    arrayFromIndexMap.splice(elementIndex, 1);
                }
            }
        }
    }

    snTraceMoveRight() {
        var selectedOpts = $('#unassignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.traceGridData, this.traceGridDataIndexMap, this.assignGridData, this.assignGridDataIndexMap, selectedOpts);
    }

    snTraceMoveRightAll() {
        var selectedOpts = $('#unassignedSerial option');
        this.manageAssignedUnassignedSerials(this.traceGridData, this.traceGridDataIndexMap, this.assignGridData, this.assignGridDataIndexMap, selectedOpts);
    }

    snTraceMoveLeft() {
        var selectedOpts = $('#assignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.assignGridData, this.assignGridDataIndexMap, this.traceGridData, this.traceGridDataIndexMap, selectedOpts);
    }

    snTraceMoveLeftAll() {
        var selectedOpts = $('#assignedSerial option');
        this.manageAssignedUnassignedSerials(this.assignGridData, this.assignGridDataIndexMap, this.traceGridData, this.traceGridDataIndexMap, selectedOpts);
    }
    //for WO serial modal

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
            "mode": 'infinte'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClickForTrace', e);
            this.setDataToGlobalVar(e);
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
            "mode": 'infinte'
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

    saveReceiverTracebility() {
        let nonconform = angular.copy(this.chRecord);
        this.changeDatesToDbCompatibleFormat(nonconform);
        let selectedChLetterLines = [];
        let dataGrid = getGridInstance(this.selectChLetterContainer);
        let selectedChLineRows = dataGrid.getSelectedRowsData();
        if (selectedChLineRows && selectedChLineRows.length > 0) {
            for (let i = 0; i < selectedChLineRows.length; i++) {
                selectedChLetterLines.push(selectedChLineRows[i].chLetter);
            }
        }
        let chMultipleReceiverList = [];
        for (let i = 0; i < this.assocaitedReceiversGridData.length; i++) {
            let chMutipleReceivers = {
                "chMultipleReceiversPk": this.assocaitedReceiversGridData[i].chMultipleReceiversPk,
                "chsn": this.assocaitedReceiversGridData[i].chsn,
                "receiverNum": this.assocaitedReceiversGridData[i].receiverNum,
                "poNumber": this.assocaitedReceiversGridData[i].poNumber,
                "lineNumber": this.assocaitedReceiversGridData[i].lineNumber,
                "businessUnit": this.assocaitedReceiversGridData[i].businessUnit,
                "addedReceiverQty": this.assocaitedReceiversGridData[i].addedReceiverQty,
                "releaseNum": this.assocaitedReceiversGridData[i].releaseNum,
                "lotQty": this.assocaitedReceiversGridData[i].lotQty
            };
            chMultipleReceiverList.push(chMutipleReceivers);
        }
        let params = {
            "isAutoAllocate": false,
            "chsn": this.chRecord.chsn,
            "modLinkFrom": this.chRecord.modLinkFrom,
            "businessUnit": this.chRecord.businessUnit,
            "chMultipleReceiverList": chMultipleReceiverList,
            "receiverTraceabilityList": this.assignGridData,
            "selectedChLetterLines": selectedChLetterLines,
            "chRecord": nonconform
        };
        this.chIdentificationService.saveReceiverTracebilityToChSerialMasterAndChSerialCreate(params).then(data => {
            this.refreshAssociatedReceiverGridData(data);
        });
    }

    autoAllocateReceiverTracebility() {
        if (this.newlyAddedReceiverRow.isLotControlled || this.newlyAddedReceiverRow.isSerialized || this.newlyAddedReceiverRow.isLotAndSerialized) {
            let nonconform = angular.copy(this.chRecord);
            this.changeDatesToDbCompatibleFormat(nonconform);
            let chMultipleReceiverList = [];
            for (let i = 0; i < this.assocaitedReceiversGridData.length; i++) {
                let chMutipleReceivers = {
                    "chMultipleReceiversPk": this.assocaitedReceiversGridData[i].chMultipleReceiversPk,
                    "chsn": this.assocaitedReceiversGridData[i].chsn,
                    "receiverNum": this.assocaitedReceiversGridData[i].receiverNum,
                    "poNumber": this.assocaitedReceiversGridData[i].poNumber,
                    "lineNumber": this.assocaitedReceiversGridData[i].lineNumber,
                    "businessUnit": this.assocaitedReceiversGridData[i].businessUnit,
                    "addedReceiverQty": this.assocaitedReceiversGridData[i].addedReceiverQty,
                    "releaseNum": this.assocaitedReceiversGridData[i].releaseNum,
                    "lotQty": this.assocaitedReceiversGridData[i].lotQty
                };
                chMultipleReceiverList.push(chMutipleReceivers);
            }
            let params = {
                "businessUnit": this.newlyAddedReceiverRow.businessUnit,
                "receiverNum": this.newlyAddedReceiverRow.receiverNum,
                "isLotControlled": this.newlyAddedReceiverRow.isLotControlled,
                "isSerialized": this.newlyAddedReceiverRow.isSerialized,
                "isLotAndSerialized": this.newlyAddedReceiverRow.isLotAndSerialized,
                "chsn": this.chRecord.chsn,
                "modLinkFrom": this.chRecord.modLinkFrom,
                "chMultipleReceiverList": chMultipleReceiverList,
                "chRecord": nonconform
            };
            this.chIdentificationService.autoAllocateReceiverTracebility(params).then(data => {
                this.refreshAssociatedReceiverGridData(data);
            });
        }
    }

    refreshAssociatedReceiverGridData(data) {
        if (data.message) {
            // angular.element("#associatedReceiverModal").modal("hide")
            this.warningMessage = data.message;
            angular.element("#warningMessChIdent").modal("show");
        } else {
            if (data.chMutipleReceiversList) {
                this.assocaitedReceiversGridData = data.chMutipleReceiversList;
            } else {
                this.assocaitedReceiversGridData = [];
            }
            this.isChUpdating = true;
            this.getChRecordInfo();
        }
    }

    // Multiple WorkOrders
    openAssociatedWorkOrdersForm() {
        let self = this;
        if (!this.isNullOrEmpty(this.chRecord.workOrder) && !this.domain.isChCreating) {
            this.cleanupAssocWO();
            angular.element('#associatedWorkOrders').modal('show');
            let params = {
                "chsn": this.chRecord.chsn,
                "businessUnit": this.chRecord.businessUnit
            };

            this.dataService.getAssociatedWorkOrders(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessChIdent').modal('show');
                } else {
                    var statusArr = ['NEW', 'SPR', 'WPD', 'WD', 'WCA'];
                    this.associatedWoListGridConfig = this.getAssociatedWoGridConfig();
                    this.assocWoReadOnly = (!statusArr.includes(this.chRecord.chStatus));
                    this.addingAssociatedWO = true;
                    this.associatedWoListGridData = data.data.workOrderList;
                    this.assocWoCount = this.associatedWoListGridData.length;
                    this.assocWoIndex = 0;
                    self.repaintGrid = true;
                }
            });
        }
    }

    navigateAssocWo(indexMove) {
        if (indexMove == 0) {
            this.selectWOGridRow(0);
        } else if (indexMove >= this.assocWoCount - 1) {
            this.selectWOGridRow(this.assocWoCount - 1);
        } else {
            this.assocWoIndex = this.assocWoIndex + indexMove;
            this.selectWOGridRow(this.assocWoIndex);
        }
    }

    selectWOGridRow(index) {
        if (index > -1) {
            this.assocWoIndex = index;
            gridSelectRowsByIndexes(this.associatedWoListGridContainer, [this.assocWoIndex]);
            this.currentAssocWo = gridGetSelectedRowsData(this.associatedWoListGridContainer);
        }
    }

    allowPrevAssocWO() {
        return (this.assocWoCount > 0 && this.assocWoIndex > 0);
    }
    allowNextAssocWO() {
        return (this.assocWoCount > 0 && this.assocWoIndex < (this.assocWoCount - 1));
    }

    addAssocWO() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this, this.chRecord.chSerials == 'T' ? "S" : "", this.chRecord.chPn);
    }

    addNewAssociatedWO(workOrder) {
        let self = this;
        let alreadyExists = (workOrder.workOrder == self.chRecord.workOrder);
        self.associatedWoListGridData.forEach(function (element) {
            $log.info(element.workOrder);
            if (element.workOrder == workOrder.workOrder) {
                alreadyExists = true;
            }
        });

        if (!alreadyExists) {
            self.assocWo = workOrder;
            self.woQtyToAdd = workOrder.orderQty;

            if (this.chRecord.chSerials == "F") {
                if (self.chType.adjustChQtyToWoQty == "T") {
                    self.appendAssocWO(self.assocWo);
                    this.updateAssociatedWO(null, null);
                } else {
                    self.woQtyMax = workOrder.orderQty;
                    angular.element('#assocWoQty').modal('show');
                }
            } else {
                if (this.chType.autoAllocateWoSn == "F") {
                    this.openAllocateDeallocateWorkOrderModal(self.assocWo, true);
                } else {
                    this.autoAllocateWorkOrderTracebility(this.assocWo.workOrder);
                }
            }
        }
    }

    assocWoQtyAccept() {
        angular.element('#asssocWoQty').modal('hide');
        this.appendAssocWO(this.assocWo);
        this.updateAssociatedWO(null, null);
    }

    appendAssocWO(workOrder) {
        let element = {
            "workOrder": workOrder.workOrder,
            "partNumber": workOrder.partNumber,
            "partRevision": workOrder.partRevision,
            "orderQty": workOrder.orderQty,
            "project": workOrder.project,
            "planner": workOrder.planner,
            "subjobNum": workOrder.subjobNum,
            "customerId": workOrder.customerId,
            "acctClassCode": workOrder.acctClassCode,
            "workOrderType": workOrder.workOrderType,
            "woOffset": workOrder.woOffset,
            "woPriority": workOrder.woPriority,
            "workSupervisor": workOrder.workSupervisor,
            "businessUnit": workOrder.businessUnit,
            "addedWoQty": this.woQtyToAdd,
        };

        if (workOrder.adddate) {
            element.adddate = this.frmtDateDetailedToDate(workOrder.adddate);
        } else {
            element.adddate = null;
        }
        if (workOrder.jobdate) {
            element.jobdate = this.frmtDateDetailedToDate(workOrder.jobdate);
        } else {
            element.jobdate = null;
        }
        if (workOrder.schCompleteDate) {
            element.schCompleteDate = this.frmtDateDetailedToDate(workOrder.schCompleteDate);
        } else {
            element.schCompleteDate = null;
        }

        this.associatedWoListGridData.push(element);
        this.assocWoCount = this.associatedWoListGridData.length;
        this.navigateAssocWo(this.assocWoCount);
    }

    deleteAssocWO() {
        let dataGrid = getGridInstance(this.associatedWoListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach(rowKeys, (row) => {
                $log.info('clickDelete row', row);
                let rIndex = gridGetRowIndexByKey(self.associatedWoListGridContainer, row);
                gridDeleteRow(self.associatedWoListGridContainer, rIndex);
            });
        }
    }

    cleanupAssocWO() {
        this.associatedWoListGridData = [];
        this.addingAssociatedWO = false;
        this.focusId = "";
        this.assocWoIndex = -1;
        this.assocWoCount = 0;
        this.currentAssocWo = [];
        this.assocWoReadOnly = true;
    }

    changeDatesToDbCompatibleFormat(chRecord) {
        if (chRecord.chDateCreat) {
            chRecord.chDateCreat = this.dateToFrmtDate(chRecord.chDateCreat);
        } else {
            chRecord.chDateCreat = $('#chDateCreat').val() ? $('#chDateCreat').val() : null;
        }
        if (chRecord.dueDate) {
            chRecord.dueDate = this.dateToFrmtDate(chRecord.dueDate);
        } else {
            chRecord.dueDate = $('#dueDate').val() ? $('#dueDate').val() : null;
        }
    }

    openAllocateDeallocateWorkOrderModal(workOrder, defaultAssigned) {
        this.tracebilityMode = 'WO';
        angular.element("#allocateDeallocateTraceableModal").modal("show");

        let params = {
            "partNumber": this.chRecord.chPn,
            "workOrder": workOrder,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.findSerialAssignList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                angular.element('#warningMessChIdent').modal('show');
            } else {
                this.traceGridConfig = this.getTraceableGridConfig(this.tracebilityMode);
                this.assignGridConfig = this.getTraceableGridConfig(this.tracebilityMode);

                if (defaultAssigned) {
                    this.traceGridData = [];
                    this.assignGridData = data.data.serialAssignList;
                    this.assignGridDataIndexMap = this.assignGridData.map(function (x) { return x.serialnum; });
                } else {
                    this.traceGridData = data.data.serialAssignList;
                    this.traceGridDataIndexMap = this.traceGridData.map(function (x) { return x.serialnum; });
                    this.assignGridData = [];
                }
            }
        });
    }

    saveWorkOrderTracebility() {
        $log.info("saveWorkOrderTracebility");
        let selectedChLetterLines = [];
        let dataGrid = getGridInstance(this.selectChLetterContainer);
        let selectedChLineRows = dataGrid.getSelectedRowsData();
        if (selectedChLineRows && selectedChLineRows.length > 0) {
            for (let i = 0; i < selectedChLineRows.length; i++) {
                selectedChLetterLines.push(selectedChLineRows[i].chLetter);
            }
        }

        let serialNumbers = [];
        if (this.assignGridData && this.assignGridData.length > 0) {
            for (let i = 0; i < this.assignGridData.length; i++) {
                serialNumbers.push(this.assignGridData[i].serialnum);
            }
        }

        if (this.domain.isChCreating && this.isSfeLinkedSerializedCh()) {
            this.addLinkedSerials(serialNumbers);
        } else {
            this.woQtyToAdd = this.assignGridData.length;
            this.assocWo.addedWoQty = this.woQtyToAdd;
            this.appendAssocWO(this.assocWo);
            this.updateAssociatedWO(selectedChLetterLines, serialNumbers);
        }
    }

    autoAllocateWorkOrderTracebility(workOrder) {
        $log.info("autoAllocateWorkOrderTracebility");
        let params = {
            "partNumber": this.chRecord.chPn,
            "workOrder": workOrder,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.findSerialAssignList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessChIdent').modal('show');
            } else {
                let serials = data.data.serialAssignList;
                let serialNumbers = [];
                for (let i = 0; i < serials.length; i++) {
                    serialNumbers.push(serials[i].serialnum);
                }
                if (this.isSfeLinkedSerializedCh()) {
                    this.addLinkedSerials(serialNumbers);
                } else {
                    let selectedChLetterLines = [];
                    if (this.chData.chlines && this.chData.chlines.length > 0) {
                        selectedChLetterLines.push(this.chData.chlines[0].chLetter);
                    }
                    this.appendAssocWO(this.assocWo);
                    this.updateAssociatedWO(selectedChLetterLines, serialNumbers);
                }
            }
        });
    }

    addLinkedSerials(serialNumbers) {
        let qty = serialNumbers.length;
        this.chRecord.chQtyCh = qty;
        this.serialsAlreadyAssigned = (qty > 0);
        this.isTraceBySerial = true;
        for (let i = 0; i < serialNumbers.length; i++) {
            let element = {
                "businessUnit": this.userData.businessUnit,
                "transactSn": 0,
                "serialNumber": serialNumbers[i],
                "dateCode": null,
                "heatCode": null,
                "lotCode": null,
                "quantity": 1,
                "modLinkTransactSn": null,
                "modLinkFrom": null
            };
            this.serialMasterList.push(element);
        }
    }

    updateAssociatedWO(selectedChLetterLines, serialNumbers) {
        let params = {
            "chsn": this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "workOrder": this.assocWo.workOrder,
            "workOrderList": this.associatedWoListGridData,
            "selectedChLetterLines": selectedChLetterLines,
            "traceabilityList": serialNumbers,
            "isSerialized": (this.chRecord.chSerials == 'T')
        };

        this.chIdentificationService.updateAssociatedWorkOrders(params).then(data => {
            if (data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessChIdent').modal('show');
            } else {
                this.associatedWoListGridData = data.workOrderList;

                let reqParams = {
                    "chnumber": this.chRecord.chnumber,
                    "loginId": this.userData.loginId,
                    "businessUnit": this.userData.businessUnit,
                    "chsn": this.chRecord.chsn,
                    "siteCode": this.chRecord.siteCode,
                    "supplierNumber": this.chRecord.chSupplier,
                    "securityGroups": this.userData.securityGroups
                };
                this.chIdentificationService.getChRecord(reqParams).then(chData => {
                    if (chData.message) {
                        this.warningMessage = chData.message;
                        angular.element('#warningMessChIdent').modal('show');
                    } else {
                        let self = this;
                        self.dataLoading = true;
                        if (chData) {
                            this.domain.setChData(chData);
                            this.chRecord = chData.chRecord;
                            this.updateWithChRecord(this.chRecord);
                            this.updateViews();
                        }
                        setTimeout(function () {
                            self.dataLoading = false;
                        }, 250);
                    }
                });
            }
        });
    }

    disableChQtyFldIfSerialized() {
        if (this.chRecord && this.chRecord.chsn > 0 && this.chRecord.chSerials == "T") {
            this.lookUpUIElementById.chQtyCh.isReadOnly = true;
        }
    }

    openManufacturerFindForm() {
        angular.element('#manufacturerQuery').modal('show');
        openManufacturerFindForm(this);
    }

    manufacturerFindFormGridClickOK(selectedRow) {
        angular.element('#manufacturerQuery').modal('hide');
        this.chRecord.manufacturer = selectedRow[0].manufacturer;
    }

    displayErrorMessage(message) {
        this.warningMessage = message;
        angular.element('#warningMessChIdent').modal('show');
    }

    findPartNumberDetails () {
        angular.element( '#fpnumResult' ).trigger( 'click' );
        this.partNumberQueryData = [];
        let params = {
            "partNumber":         this.chRecord.chPn ? ( this.chRecord.chPn ).toUpperCase() : this.chRecord.chPn,
            "businessUnit":       this.userData.businessUnit
        };
        this.dataService.getPartNumberList( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( '#warningMessChIdent' ).modal( 'show' );
            } else {
                this.partNumberQueryData = data.data.gItemMasterList[0];
                this.chRecord.chPnDesc = this.partNumberQueryData.partDesc;
                this.chRecord.chPnRev = this.partNumberQueryData.partRevision;
                this.chRecord.chModelNumber = this.partNumberQueryData.modelNumber;
                this.chRecord.chPartCriticality =  this.partNumberQueryData.partCriticalityCode;
                this.chRecord.partFamily =  this.partNumberQueryData.partFamily;
                this.chRecord.unitOfMeasure =  this.partNumberQueryData.unitOfMeasure;
                this.chRecord.productGroup =  this.partNumberQueryData.partGroup;
                this.chRecord.productSubgroup =  this.partNumberQueryData.productSubgroup;
                this.chRecord.chEndItemSn =  this.partNumberQueryData.endingSerialNumber;

}
        } );
    }
}

export default ChIdentificationController;
