// LINT_TAG 34BC2ADD35069D02597A7EC591CD308A4F52F28674A14B1F8C1D988FA2CF6631
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { openAlternatePartFindForm } from '../../common/alternatePartFindForm/alternatePartFindForm.controller';
import { openBinLocationFindForm } from '../../common/binLocationFindForm/binLocationFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openCommodityFindForm } from '../../common/commodityFindForm/commodityFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openManufacturerFindForm } from '../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openModelNumberFindForm } from '../../common/modelNumberFindForm/modelNumberFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
import { openProductGroupFindForm } from '../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openReceiverFindForm } from '../../common/receiverFindForm/receiverFindForm.controller';
import { openStepOrderFindForm } from '../../common/stepOrderFindForm/stepOrderFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openTwoPaneForm } from '../../common/twoPaneForm/twoPaneForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFind/workCenterFind.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import GridController, { getGridInstance, gridDeleteRow, gridDoubleClick, gridGetRowIndexByKey, gridGetSelectedRowsData, gridSaveEditData, gridSelectRows, gridSelectRowsByIndexes } from '../../grid/grid.controller';
import NonconformanceController from '../nonconformance.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class NcIdentificationController extends NonconformanceController {
    constructor(ncIdentificationService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $compile, $location, $timeout, nctypesetupdomain, messageDialogBoxService, notificationService, shopfloorexecutiondomain) {
        super('ncIdentification', dataService, nonconformancedomain, ncIdentificationService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService, shopfloorexecutiondomain);
        this.stateName = $state.current.name;
        this.$state = $state;
        this.$scope = $scope;
        this.$compile = $compile;
        $log.info(this.$state.includes.params);
        this.stateParams = $stateParams;
        this.location = $location;
        //if redirected from an nc-link
        let url = new URL(window.location.href);
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : $stateParams.stateToReturn;
        if (this.stateParams.parentncsn != null) {
            this.domain.parentncsn = this.stateParams.parentncsn;
        }
        if (url && url.searchParams && url.searchParams.get("ncsn"))  {
            let ncsn = url.searchParams.get("ncsn");
            if (ncsn && !this.domain.ignoreUrl) {
                this.ncsn = ncsn;
                //need to clear the ncsn from URL
                this.domain.ignoreUrl = true;

                //None of the approch worked for me. Keeping all code commented for future reference
                // this.location.search('state', null);
                // this.location.search('ncsn', null);
                // this.location.search('businessUnit', null);

                // if ($location.$$search.ncsn) {
                //     delete $location.$$search.ncsn;
                //     $location.$$compose();
                // }
                // url.searchParams.delete("ncsn");
                // url.searchParams.delete("state");
                // url.searchParams.delete("businessUnit");
                // window.location.href = url;

                // $location.url($location.path());

                // $location.search({});
            }
        } else {
            this.ncsn = $stateParams.ncsn;
            this.goToApprovals = $stateParams.goToApprovals;
        }

        this.userData = this.dataService.getUser().getUserData();
        this.ncPwAdmin = this.domain.getPwadmin();
        this.ncIdentificationService = ncIdentificationService;
        this.ncSerialListGridContainer = this.enums.NC_SERIAL_LIST_GRID_CONTAINER;
        this.ncSerialListGenericName = this.enums.NC_SERIAL_LIST_GRID_GENERIC_NAME;
        this.ncTypeUpdateListGridContainer = "ncTypeUpdateListGridContainer";
        this.traceGridContainer = "traceGridContainer";
        this.assignGridContainer = "assignGridContainer";
        this.traceByLotGridContainer = 'traceByLotGridContainer';
        this.traceBySerialGridContainer = 'traceBySerialGridContainer';
        this.supplierListGridContainer = 'supplierListGridContainer';
        this.assigneeListGridContainer = 'assigneeListGridContainer';
        this.assocaitedReceiversGridContainer = 'assocaitedReceiversGridContainer';
        this.selectNcLetterContainer = 'selectNcLetterContainer';
        this.ncLetterListGridData = [];
        this.assocaitedReceiversGridData = [];
        this.associatedWoListGridContainer = 'associatedWoListGridContainer';
        this.supplierListGridData = [];
        this.continueWithoutSaving = false;
        this.isQtySectionVisible = true;
        this.traceGridData = [];
        this.traceGridDataIndexMap = [];
        this.assignGridData = [];
        this.assignGridDataIndexMap = [];
        this.assocaitedReceiversGridCanEdit = false;
        this.cleanupAssocWO();
        this.parentScope = $scope.$parent.$parent.vm;
        this.ncPwAdmin = this.domain.getPwadmin();
        this.traceByLotGridCanEdit = true;
        this.addNewReceiversFlag = false;
        this.associatedWoListGridData = [];
        // this.isSaveDisable = false;
        this.isFromNcUIConfig = false;
        if (this.$state.current.name.includes('nctypesetupuiconfig')) {
            this.isFromNcUIConfig = true;
            this.domain.clear();
            this.nctypesetupdomain = nctypesetupdomain;
            this.domain.setNcType(this.nctypesetupdomain.ncType);
            this.domain.ncTypeObject = this.nctypesetupdomain.ncType;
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
        this.ncIsOnHold = false;
        this.isPoValid = true;
        this.workOrderLotInteg = false;
        this.isOwnerValid = true;
        this.ncSerialMasterList = [];
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        // if(this.$state.previousState == "app.ipinspect.ipinspectresult" && this.stateParams){
        //     this.domain.setNcType(this.stateParams.ncType);
        //     this.isFrom
        // }
        if (this.stateParams.isCreateFromOtherMod) {
            this.handleIncomingDataFromOtherModule();
        }
        this.ncSerialListGridData = [];
        $scope.$on('tip:logout', () => {
            $log.info("ncIdent tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout && window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                this.samlUserLogout();
            } else if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        let self = this;
        $scope.$on('NC_RECORD_CHANGED', function () {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
            // self.activate();
        });

        $scope.$on('RECORD_CHANGED', function () {
            //Called from UI config tab of NC Type Setup
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        });

        $scope.$on('NC_RECORD_SAVE', function () {
            self.saveData();
        });

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on( 'CANCEL_DATA', () => {
            $log.info("CANCEL_DATA");
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });

        //        $scope.$on( 'NC_RECORD_REVERSE', ( event, args ) => {
        //            self.reverseRecord( args.newNcStatus );
        //        } );

        this.partCriticalityList = [ {
            "id":   '',
            "name": ''
        } ];
        this.getPartcriticalityList();
        this.activate();
        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        $('#workflowModal').on('shown.bs.modal', function () {
            $('#' + self.focusId).focus();
        });

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("NCIdentificationParentId", displayAdminPane);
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
        this.disableValidateSerial = false;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "nctypesetupdomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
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
        this.ncRecord = {};
        if (this.domain.isNcCreateInit || (this.domain.getNcType().typeCode && !this.domain.getNcData())) {
            console.log("ncTypeObj: ", this.domain.getNcType());
            this.isTraceByNone = true;
            this.domain.isNcCreating = true;
            this.isTraceByLotDateHeat = false;
            this.isTraceBySerial = false;
            super.emptyHeaderInfo(this.parentScope);
            let newNcRecord = {
                "revision":     1,
                "ncStatus":     'NEW',
                "whoModified":  'NA',
                "ncWhoResp":    this.userData.loginId,
                "ncSupplier":   this.userData.restrictSupplier,
                "siteCode":     this.userData.restrictSupplierSite,
                "businessUnit": this.userData.businessUnit,
                "modLinkFrom":  '',
                "ncnumber":     this.domain.getNcType().typeCode + '-NEW'
            };
            this.setHeaderInfo( newNcRecord, this.parentScope );
            this.ncRecord = lodash.cloneDeep(newNcRecord);
        }
        this.lookUp = {};

        this.serialMaster = [];
        this.serialMasterList = [];
        this.serialCreateList = [];
        this.ncLineList = [];

        if (this.ncsn) {
            setTimeout(function () {
                $("#sfeNonconformance").addClass("active");
            }, 20);
            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           this.ncsn,
                "isNcViewOnly":   false,
                "securityGroups": this.userData.securityGroups,
            };
            this.ncIdentificationService.getNcRecord(request).then(data => {
                if (!data.message || data.messageType === 'INFO') {
                    if (data.ncsn == null || data.ncsn <= 0) {
                        this.warningMessage = this.vari[0].ACCESS_TO_THIS_RECORD_IS_NOT_ALLOWED_AT_THIS_TIME;
                        angular.element('#warningMessNcIdent').modal('show');
                        this.ncRecord = {};
                        this.ncData = {};
                        this.ncType = {};
                        this.ncsn = null;
                    } else {
                        this.domain.setNcData(data);
                        this.ncData = this.domain.getNcData();
                        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
                        this.domain.setNcType(this.ncType);
                        this.domain.ncTypeObject = this.ncType;
                        this.ncRecord = this.ncData.ncRecord;
                        this.setHoldRelData();
                    }
                    super.setHeaderInfo( this.ncRecord, this.parentScope );
                    this.updateWithNcRecord(this.ncRecord);
                    if (this.goToApprovals) {
                        this.$state.go("app.nonconformance.ncapprovals", {});
                    } else {
                        // let row = {
                        //     "ncSupplier":    this.ncRecord.ncSupplier,
                        //     "siteCode":      this.ncRecord.siteCode,
                        //     "ncNumber":      this.ncRecord.ncnumber,
                        //     "ncType":        this.ncRecord.ncType,
                        //     "ncStatus":      this.ncRecord.ncStatus,
                        //     "ncPartNumber":  this.ncRecord.ncPn,
                        //     "ncDateCreated": this.ncRecord.ncDateCreat,
                        //     "ncDateClosed":  this.ncRecord.ncDateCls,
                        //     "ncSummary":     this.ncRecord.ncSummary,
                        //     "ncPo":          this.ncRecord.ncPo,
                        //     "ncLn":          this.ncRecord.ncLn,
                        //     "releaseNum":    this.ncRecord.releaseNum,
                        //     "isNcViewOnly":  true
                        // };

                        // this.domain.setNcList( [] );
                        // this.domain.currentGridResults = [];
                        // this.domain.currentNcRecordIndex = 0;
                        // this.domain.setSelectedListRow( row );
                        this.setAccess();
                        this.initUISortingOptions();
                        this.loadNcIdentificationData();
                        this.getWorkOrder();
                        this.getAssociatedWo();
                        this.serialMasterList = this.ncData.serialMaster;
                    }
                }
            });
        } else {
            this.ncData = this.domain.getNcData();
            this.serialMasterList = this.ncData.serialMaster;
            this.ncsn = this.ncData.ncsn;
            this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
            this.setHoldRelData();
            this.initUISortingOptions();
            this.loadNcIdentificationData();
            this.serialsAlreadyAssigned = false;
            if (this.dataService.childNcCreating) {
                // Creating new Child NC from Disposition and Discrepancy
                this.ncRecord = this.ncData.ncRecord;
                this.serialMasterList = [];

                let request = {
                    "loginId":        this.userData.loginId,
                    "businessUnit":   this.userData.businessUnit,
                    "ncsn":           0,
                    "isNcViewOnly":   false,
                    "securityGroups": this.userData.securityGroups,
                    "ncType":         this.ncRecord.ncType
                };
                this.ncIdentificationService.getNcRecord(request).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.ncData = data;
                        this.ncData.ncRecord = this.ncRecord;
                        this.domain.ncData = this.ncData;
                    }
                });

                this.ncRecord.ncsn = 0;
                this.ncRecord.revision = 1;
                this.ncRecord.ncStatus = 'NEW';
                this.ncRecord.whoModified = this.userData.loginId;
                this.ncRecord.ncNumber = this.ncType.typeCode + '-NEW';
                this.ncRecord.ncType = this.ncType.typeCode;
                this.ncRecord.modLinkTransactSn = 0;
                if (this.dataService.tempNcData.lineQty) {
                    this.ncRecord.ncLotQty = this.dataService.tempNcData.lineQty;
                    this.ncRecord.ncQtyInsp = this.dataService.tempNcData.lineQty;
                    this.ncRecord.ncQtyNc = this.dataService.tempNcData.lineQty;
                }
                super.setHeaderInfo(this.ncRecord, this.parentScope);
                //this.domain.isNcUpdating = true;
                this.domain.isNcCreating = true;
                if (this.dataService.tempNcData.ncRecord.ncLineDCompSerialNum) {
                    this.isTraceBySerial = true;
                    this.createAndUpdateNcSerialMasterList(this.dataService.tempNcData.ncRecord.ncLineDCompSerialNum, null, null, null, null, 0);
                    this.serialsAlreadyAssigned = true;
                }
            } else if (this.domain.isNcCreating && this.domain.isShopFloorNc && this.domain.sfeWorkOrder && this.stateParams.fromModule !== "IP") {
                // Creating new NC from ShopFloor
                this.ncRecord.ncnumber = '';
                this.ncRecord.workOrder = this.domain.sfeWorkOrder.workOrder;
                this.ncRecord.lotCode = this.domain.sfeWorkOrder.lotCode;
                this.ncRecord.ncPn = this.domain.sfeWorkOrder.partNumber;
                this.ncRecord.ncPnRev = this.domain.sfeWorkOrder.partRevision;
                this.ncRecord.ncPnDesc = this.domain.sfeWorkOrder.partDesc;
                this.ncRecord.modLinkFrom = 'SFE';
                this.ncRecord.modLinkTransactSn = 0;
                this.ncRecord.ncLotQty = this.domain.sfeWorkOrder.orderQty;
                this.ncRecord.ncQtyInsp = this.domain.sfeWorkOrder.orderQty;
                if (this.ncRecord.ncLotQty == 1) {
                    this.ncRecord.ncQtyNc = this.ncRecord.ncLotQty;
                } else {
                    this.ncRecord.ncQtyNc = null;
                }

                this.ncRecord.workCenter = this.domain.sfeOperation.woOperationStepRecord.workCenter;
                this.ncRecord.operationCode = this.domain.sfeOperation.woOperationStepRecord.operationCode;
                this.ncRecord.stepOrder = this.domain.sfeOperation.woOperationStepRecord.stepOrder;
                this.ncRecord.stepOrderSub = this.domain.sfeOperation.woOperationStepRecord.stepOrderSub;
                this.ncRecord.ncProject = this.domain.sfeWorkOrder.project;
                this.ncRecord.planner = this.domain.sfeWorkOrder.planner;
                this.ncRecord.productGroup = this.domain.sfeWorkOrder.productGroup;
                this.ncRecord.productSubgroup = this.domain.sfeWorkOrder.productSubgroup;
                this.ncRecord.fracasIdentifier = this.domain.sfeWorkOrder.fracasIdentifier;
                this.ncRecord.warehouse = this.domain.sfeWorkOrder.warehouse;
                this.ncRecord.ncFactoryCode = this.domain.sfeWorkOrder.factoryCode;
                this.ncRecord.ncContract = this.domain.sfeWorkOrder.contract;
                this.ncRecord.ncCommodity = this.domain.sfeWorkOrder.commodityCode;
                this.ncRecord.ncPartCriticality = this.domain.sfeWorkOrder.partCriticalityCode;
                this.ncRecord.partFamily = this.domain.sfeWorkOrder.partFamily;
                this.ncRecord.mslLevel = this.domain.sfeWorkOrder.moistureSensitivityLevel;
                this.ncRecord.unitOfMeasure = this.domain.sfeWorkOrder.unitOfMeasure;

                this.getWorkOrder();
                if (this.isSfeLinkedSerializedNc()) {
                    this.handleLinkedSerializedAssignment(true);
                }
            } else if (this.stateParams.isCreateFromOtherMod) {
                this.assignDatafromOtherModToNc();
            }
            this.getAssociatedWo();
        }
        this.loadTraceBySerialGridData();
        this.loadTraceByLotGrid();
    }

    setHoldRelData() {
        this.ncHoldRel = this.ncData.ncHoldRel;
        if (this.ncHoldRel == null || this.ncHoldRel.isOnHold == 'F') {
            if (this.ncHoldRel == null) {
                this.ncHoldRel = {};
            }
            this.ncHoldRel.whoModified = "";
            this.ncHoldRel.dateModified = null;
            this.ncHoldRel.isOnHold == 'F';
            this.ncIsOnHold = false;
        } else {
            this.ncIsOnHold = true;
            this.ncHoldRel.dateModified = this.ncHoldRel.dateModified ? this.dateToFrmtDateDetailed(this.ncHoldRel.dateModified) : null;
        }
    }

    getWorkOrder() {
        if (this.ncRecord.workOrder) {
            let params = {
                "workOrder":    this.ncRecord.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.ncIdentificationService.getWorkOrder(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessNcIdent').modal('show');
                } else if (data.workOrder) {
                    this.workOrder = data.workOrder;
                } else {
                    this.workOrder = null;
                }
            });
        }
    }

    isSfeLinkedSerializedNc() {
        return this.domain.isShopFloorNc && this.domain.sfeWorkOrder && this.domain.sfeWorkOrder.traceBySerialNumber == 'T';
    }

    handleLinkedSerializedAssignment(forceUseWoSerial) {    //Always use work order serials if NC is created from SFE
        if (!this.isDisabledFromSFE() && (this.ncType.autoAllocateWoSn == "F" || forceUseWoSerial)) {
            this.openAllocateDeallocateWorkOrderModal(this.ncRecord.workOrder, false);
        }
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsNCDrawer = {
            "connectWith": '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                super.checkValidationType(this.NCDrawerView, this.receiving, this.updateNcType, this);
            }

        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',

            "receive": () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateNcType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsQuantityView = {
            "connectWith": '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.quantityView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateNcType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.standardView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateNcType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsPartView = {
            "connectWith": '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.partView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateNcType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsPopupView = {
            "connectWith": '#NCIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if ( this.receiving ) {
                    this.popupView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateNcType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };

        if (!this.userData.isWebAdmin || !this.isFromNcUIConfig || this.userData.menuAccessMap.NCfrmNcType372.accessType != "E") {
            this.sortableOptionsNCDrawer = {
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
            this.sortableOptionsQuantityView = {
                "disabled": true,
            };
            this.sortableOptionsStandardView = {
                "disabled": true,
            };
            this.sortableOptionsPartView = {
                "disabled": true,
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
        }
    }

    saveData() {
        let self = this;
        this.validateRequiredFields().then(success => {
            if (success && this.isPoValid ) {
            // rjw: this was merged from SQM, not sure why we're doing this on save
                let pprom = null;
                if (self.ncRecord.ncPn) {
                    let params = {
                        "partNumber":   self.ncRecord.ncPn,
                        "businessUnit": self.userData.businessUnit
                    };
                    pprom = self.ncIdentificationService.getPartDetail(params).then(data => {
                        self.partInfo = data;
                    });
                } else {
                    self.partInfo = null;
                }

                if (self.domain.isNcCreating && (!self.serialsAlreadyAssigned && (!this.stateParams.isCreateFromOtherMod || this.stateParams.fromModule == "GT_REPAIR")) ) {
                    if (pprom) {
                        pprom.then( () => {
                            if (self.isSfeLinkedSerializedNc()) {
                                self.handleLinkedSerializedAssignment(true);
                            } else {
                                self.popUpTracebilityModal();
                            }
                        });
                    } else {
                        if (self.isSfeLinkedSerializedNc()) {
                            self.handleLinkedSerializedAssignment(true);
                        } else {
                            self.popUpTracebilityModal();
                        }
                    }
                } else {
                    self.saveNcDataToDb();
                }
            } else if (success) {
                if (this.ncType.poNumberValidate != 'L') {
                    this.warningMessage = this.vari[0].PART_NOT_FOUND + " " + this.vari[0].PLEASE_ENTER_CORRECT_INFO;
                    angular.element('#warningMessNcIdent').modal('show');
                }
            }
        });
    }

    updateViews() {
        $log.info('updateViews');
        this.formatDate();
        this.populateCodes(this.lookUpUIElementById);
        this.ncRecordOrig = angular.copy(this.ncRecord);
        this.assignViewDataSources(this.criticalView, this.quantityView, this.standardView, this.partView, this.NCDrawerView, this.popupView);
    }

    clickWarningYes() {
        // if (this.addingAssociatedWO) {
        //     this.deleteAssocWOClickYes();
        // } else {
        let index = this.savedDataWarningMsgs.indexOf(this.focusId);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }

        angular.element('#warningMessYesNoNcIdent').modal('hide');
        this.showNextWarningMessage();
        // }
    }

    clickWarningNo() {
        angular.element('#warningMessYesNoNcIdent').modal('hide');
        this.doFocus();
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0];
            // Have to handle FORCE_MATCHING_PART differently
            if (key == 'ncRcvrWoPn') {
                this.warningMessage = this.vari[0].RCVR_WO_PN_WARN;
                this.focusId = 'ncRcvrWoPn';
            } else {
                this.focusId = key;
                this.warningMessage = this.vari[0].YES_NO_VARIABLE;
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID]);
            }
            angular.element('#warningMessYesNoNcIdent').modal('show');
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveNcDataToDb();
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
            angular.element('#warningMessNcIdent').modal('show');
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
                    if (key == 'ncRcvrWoPn') {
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
                // If there are any invalid data when creating a new NC, making Add/Remove SN button disable
                if (this.domain.isNcCreating) {
                    this.disSerial = true;
                }
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#warningMessNcIdent').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    updateMemosTextForLetterOfParentNc () {
        if ( this.domain.ncLineItemSaved.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.domain.ncLineItemSaved.dispMtsn, this.domain.ncLineItemSaved.dispDescription );
        }
        if ( this.domain.ncLineItemSaved.isInvestTextRevised == 'T' ) {
            this.domain.setMemoText( this.domain.ncLineItemSaved.investigationMtsn, this.domain.ncLineItemSaved.ncInvestigation );
        }
    }

    onlySaveDispositionDataOfParentNc () {
        return this.$q((resolve, reject) => {
            let ncLineList = angular.copy(this.domain.ncDataSaved.nclinesD);
            for (var i = 0; i < ncLineList.length; i++) {
                ncLineList[i].ndate = this.dateToFrmtDate(ncLineList[i].ndate);
            }
            let params = {
                "ncLineDList":       ncLineList,
                "ncsn":              this.domain.ncRecordSaved.ncsn,
                "businessUnit":      this.userData.businessUnit,
                "loginId":           this.userData.loginId,
                "overWriteTaskPlan": this.domain.savedOvrWriteTaskPlan
            };
            let currentLineD = angular.copy(this.domain.ncLineItemSaved);
            this.updateMemosTextForLetterOfParentNc();
            this.ncIdentificationService.saveNcDisposition(params).then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message && message != "FORCE_TO_CREATE_CHILD_NC") {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                        this.displayErrorMessage(this.warningMessage);
                    } else {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        this.displayErrorMessage(this.warningMessage);
                    }
                    resolve();
                } else {
                    let self = this;
                    if (data.ncLineCls) {
                        this.domain.ncDataSaved.nclinesCls = data.ncLineCls;
                        this.domain.lineItemUpdated = true;
                    }
                    this.saveCustomElementsData(this.domain.ncLineItemSaved.ncLetter, this.domain.ncLineItemSaved.lineNumber, true).then(() => {
                        resolve([]);
                    });
                }
            });
        });
    }

    saveNcDataToDb(cleanup) {
        this.validateNcWorkFlowHoldStatus(this.ncRecord, this.serialMasterList).then(() => {
            saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                if (this.domain.isNcCreating || this.domain.isNcUpdating || cleanup || this.dataService.childNcCreating) {
                    if (this.ncRecord.ncPo) {
                        this.ncRecord.ncPo = (this.ncRecord.ncPo).toUpperCase();
                    }
                    this.ncRecord.businessUnit = this.ncRecord.businessUnit ? this.ncRecord.businessUnit : this.userData.businessUnit;
                    this.ncRecord.ncType = this.ncRecord.ncType ? this.ncRecord.ncType : this.domain.getNcType().typeCode;
                    this.ncRecord.ncTypeRev = this.ncRecord.ncTypeRev ? this.ncRecord.ncTypeRev : this.domain.getNcType().typeRev;

                    let ncRecordParams = {};
                    ncRecordParams.nonconformance = angular.copy(this.ncRecord);
                    if (ncRecordParams.nonconformance.ncDateCreat) {
                        ncRecordParams.nonconformance.ncDateCreat = this.frmtDateDetailedToDate(ncRecordParams.nonconformance.ncDateCreat);
                    } else {
                        ncRecordParams.nonconformance.ncDateCreat = $('#ncDateCreat').val() ? this.frmtDateDetailedToDate($('#ncDateCreat').val(), true) : null;
                    }
                    if (ncRecordParams.nonconformance.dueDate) {
                        ncRecordParams.nonconformance.dueDate = this.dateToFrmtDate(ncRecordParams.nonconformance.dueDate);
                    } else {
                        ncRecordParams.nonconformance.dueDate = $('#dueDate').val() ? $('#dueDate').val() : null;
                    }
                    if (ncRecordParams.nonconformance.dateCheckedIn) {
                        ncRecordParams.nonconformance.dateCheckedIn = this.frmtDateDetailedToDate(ncRecordParams.nonconformance.dateCheckedIn, true);
                    }
                    if (ncRecordParams.nonconformance.dateCheckedOut) {
                        ncRecordParams.nonconformance.dateCheckedOut = this.frmtDateDetailedToDate(ncRecordParams.nonconformance.dateCheckedOut, true);
                    }
                    if (ncRecordParams.nonconformance.dateReleased) {
                        ncRecordParams.nonconformance.dateReleased = this.frmtDateDetailedToDate(ncRecordParams.nonconformance.dateReleased, true);
                    }

                    ncRecordParams.loginId = this.userData.loginId;
                    ncRecordParams.businessUnit = this.userData.businessUnit;
                    ncRecordParams.isNcCreating = this.domain.isNcCreating;
                    ncRecordParams.isNcUpdating = this.domain.isNcUpdating;
                    ncRecordParams.isNcHoldOrRelUpdating = this.domain.isNcHoldOrRelUpdating;
                    ncRecordParams.isNcTypeModified = this.domain.ncTypeModified;
                    ncRecordParams.paDateCheckedStatus = this.paDateCheckedStatus;
                    ncRecordParams.isPaCommentsUpdating = this.isPaCommentsUpdating;
                    if (ncRecordParams.isPaCommentsUpdating) {
                        ncRecordParams.paComments = this.paUpdatedComments;
                    }
                    ncRecordParams.ncsn = this.ncRecord.ncsn ? this.ncRecord.ncsn : 0;
                    if (this.domain.isNcCreating || this.domain.isNcUpdating) {
                        if (this.ncRecord && this.ncRecord.ncLotControlled == "T" && this.domain &&  this.domain.ncData && this.domain.ncData.ncStatus != "NEW") {
                            ncRecordParams.isLotControlled = true;
                        } else {
                            ncRecordParams.isLotControlled = false;
                        }

                        if (this.ncRecord && this.ncRecord.ncSerials == "T" && this.domain &&  this.domain.ncData && this.domain.ncData.ncStatus != "NEW") {
                            ncRecordParams.isSerialized = true;
                        } else {
                            ncRecordParams.isSerialized = false;
                        }

                        if (this.isTraceBySerial == true && this.isTraceByLotDateHeat == true) {
                            if (this.traceBySerialGridData && this.traceBySerialGridData.length > 0) {
                                ncRecordParams.isSerialized = true;
                                ncRecordParams.isLotControlled = true;
                            } else {
                                this.disTraceability = false;
                            }
                        } else if (this.isTraceBySerial == true) {
                            if (this.traceBySerialGridData && this.traceBySerialGridData.length > 0) {
                                ncRecordParams.isSerialized = true;
                            } else {
                                this.disTraceability = false;
                            }
                        } else if (this.isTraceByLotDateHeat == true) {
                            if (this.traceByLotGridData && this.traceByLotGridData.length > 0) {
                                ncRecordParams.isLotControlled = true;
                            }
                        }
                        if (ncRecordParams.isSerialized == true) {
                            this.disSerial = false;
                        }
                    }
                    ncRecordParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
                    ncRecordParams.serialMaster = this.serialMasterList;
                    ncRecordParams.serialCreate = this.serialCreateList;
                    ncRecordParams.ncLineList = this.ncLineList;
                    if (this.serialMasterList && this.serialMasterList.findIndex(item => item.serialNumber) != -1) {
                        for (let index in this.serialMasterList) {
                            let snValue = this.serialMasterList[index].serialNumber;
                            if (snValue) {
                                snValue = snValue.trim();
                            }

                            if (snValue && snValue.length > 0) {
                                ncRecordParams.isSerialized = true;
                                break;
                            }
                        }
                    }

                    if (this.dataService.childNcCreating) {
                        if (this.dataService.priviousState == "app.nonconformance.ncdisposition" || this.dataService.priviousState == "app.shopfloorexecution.sfenonconformance.sfencdisposition") {
                            ncRecordParams.createFromDisposition = true;
                        } else if (this.dataService.priviousState == "app.nonconformance.ncdiscrepancy" || this.dataService.priviousState == "app.shopfloorexecution.sfenonconformance.sfencdiscrepancy") {
                            ncRecordParams.createFromDiscrepancy = true;
                        }
                        if (this.domain.parentNcData && this.domain.parentNcData.ncsn ) {
                            ncRecordParams.parentNcsn = this.domain.parentNcData.ncsn;
                        } else {
                            ncRecordParams.parentNcsn = this.dataService.tempNcData.ncRecord.ncsn;
                        }
                        //ncRecordParams.parentNcsn = this.dataService.tempNcData.ncRecord.ncsn ? this.dataService.tempNcData.ncRecord.ncsn : this.domain.parentNcData.ncsn;
                        ncRecordParams.parentNcLetter = this.dataService.tempNcData.ncLetter;
                        ncRecordParams.parentLineNumber = this.dataService.tempNcData.lineNumber;
                        ncRecordParams.nonconformance.ncReferenceDoc = this.domain.parentNcData.ncnumber ? this.domain.parentNcData.ncnumber : this.dataService.tempNcData.ncRecord.ncnumber;
                        ncRecordParams.nonconformance.ncFailChain = this.dataService.tempNcData.ncRecord.ncFailChain ? this.dataService.tempNcData.ncRecord.ncFailChain : this.domain.parentNcData ? this.domain.parentNcData.ncFailChain : null;
                        //if sends null set this and parent on server side
                        if (this.dataService.tempNcData.ncRecord.ncFailChainLvl) {
                            ncRecordParams.nonconformance.ncFailChainLvl = this.dataService.tempNcData.ncRecord.ncFailChainLvl ? this.dataService.tempNcData.ncRecord.ncFailChainLvl + 1 : null;
                        } else {
                            if (this.domain.parentNcData) {
                                ncRecordParams.nonconformance.ncFailChainLvl = this.domain.parentNcData.ncFailChainLvl ? this.domain.parentNcData.ncFailChainLvl + 1 : null;
                            }
                        }
                    }
                    if (cleanup) {
                        if (!ncRecordParams.isNcCreating) {
                            super.saveAndCleanup(ncRecordParams, cleanup);
                        }
                    } else {
                        if (this.domain.dispositionNeedsToBeSaved) {
                            this.onlySaveDispositionDataOfParentNc().then(()=> {
                                this.saveNcIdentificationData(ncRecordParams);
                            });
                            this.domain.dispositionNeedsToBeSaved = false;
                        } else {
                            this.saveNcIdentificationData(ncRecordParams);
                        }
                    }
                }
            });
        });
    }

    createtNcParamForNcCreationFromIP() {
        let ncParams = angular.copy(this.ncRecord);
        ncParams.traceableElements = this.stateParams.ncDataInfo.ncRecordParams.serialMaster;
        ncParams.defects = this.stateParams.ncDataInfo.ncRecordParams.defects;
        ncParams.seralized = this.stateParams.ncDataInfo.ncRecordParams.isSerialized;
        ncParams.userAcceptedAllWarnings = this.stateParams.ncDataInfo.ncRecordParams.userAcceptedAllWarnings;
        ncParams.fromModuleName = "IP";
        ncParams.isIPReinspect = this.stateParams.ncDataInfo.ncRecordParams.isIPReinspect;
        ncParams.ncnumber = "";
        ncParams.loginId = this.userData.loginId;
        ncParams.businessUnit = this.userData.businessUnit;
        ncParams.lotControlled = this.stateParams.ncDataInfo.ncRecordParams.isLotControlled;
        ncParams.isFromSFE = this.stateParams.ncDataInfo.ncRecordParams.isFromSFE;
        ncParams.preventPopulatingFactoryCodeFromPartNumber = true;
        ncParams.customElementsData = this.stateParams.ncDataInfo.ncRecordParams.customElementsData;
        if (ncParams.ncDateCreat) {
            ncParams.ncDateCreat = this.frmtDateDetailedToDate(ncParams.ncDateCreat);
        } else {
            ncParams.ncDateCreat = $('#ncDateCreat').val() ? this.frmtDateDetailedToDate($('#ncDateCreat').val(), true) : null;
        }
        if (ncParams.dueDate) {
            ncParams.dueDate = this.dateToFrmtDate(ncParams.dueDate);
        } else {
            ncParams.dueDate = $('#dueDate').val() ? $('#dueDate').val() : null;
        }
        return ncParams;
    }

    saveNcIdentificationData(ncRecordParams) {
        if (ncRecordParams.nonconformance.ncPn) {
            this.dataService.addMRUEntry('partNumberMRU', ncRecordParams.nonconformance.ncPn);
        }
        if (this.stateParams.fromModule == "IP" && this.domain.isNcCreating) {
            let ncParams = this.createtNcParamForNcCreationFromIP();
            this.dataService.nonconformanceCreateFromLinked( ncParams ).then( data =>{
                if ( data.data.message ) {
                    this.handleValidationErrors( data.data.message );
                } else {
                    if (this.domain.isShopFloorNc) {
                        this.$scope.$root.$broadcast('UPDATE_STEP_NC_STATUS');
                    }
                    super.ncDataWasSaved();
                    this.getNcRecordInfoAfterDescrpCreation(data.data.ncnumber, data.data.ncsn);
                }
            } );
        } else {
            this.ncIdentificationService.saveNcIdentification(ncRecordParams)
                .then(data => {
                    $log.info('saveNcDataToDb Received: ', data);
                    let message = data.message;
                    if (message) {
                        this.handleValidationErrors(message);
                    } else {
                        this.getNcRecordInfo(data).then(() => {
                        //Can not save cutom element data without NCSN
                            this.saveCustomElementsData(null, null, null, this.domain.ncData.revision).then(() => {
                                this.dataService.childNcCreating = false;
                                this.saveCustomDataFromOtherModule = false;

                                super.ncDataWasSaved();
                                if (this.domain.isShopFloorNc) {
                                    this.$scope.$root.$broadcast('UPDATE_STEP_NC_STATUS');
                                } else {
                                    if (this.stateParams.isCreateFromOtherMod && this.stateParams.ncDataInfo.screenName != "TEST_INSPECTION") {
                                        this.handleCreatedNcRecordFromOtherMods(this.ncRecord);
                                    }
                                }
                            });
                        });
                    }
                });
        }
    }

    getNcRecordInfo(data) {
        let reqParams = {
            "ncnumber":       data && data.nonconformance ? data.nonconformance.ncnumber : this.ncRecord.ncnumber,
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           data && data.nonconformance ? data.nonconformance.ncsn : this.ncRecord.ncsn,
            "siteCode":       this.ncRecord.siteCode,
            "supplierNumber": this.ncRecord.ncSupplier,
            "securityGroups": this.userData.securityGroups
        };
        this.isNcUpdating = data ? data.isNcUpdating : this.isNcUpdating;
        return this.ncIdentificationService.getNcRecord(reqParams)
            .then(ncData => {
                $log.info("getNcRecord: ", ncData);
                if (ncData.message) {
                    this.warningMessage = ncData.message;
                    angular.element('#warningMessNcIdent').modal('show');
                } else {
                    let self = this;
                    self.dataLoading = true;
                    if (this.ncRecord.ncsn) {
                        this.domain.setNcData(ncData);
                        this.ncData = this.domain.getNcData();
                        this.ncRecord = ncData.ncRecord;
                        this.setHoldRelData();

                        this.updateWithNcRecord(this.ncRecord);
                        this.formatDate();
                    } else {
                        this.domain.setNcData(ncData);
                        this.ncData = this.domain.getNcData();
                        this.ncRecord = ncData.ncRecord;
                        this.addNewNcRecord(this.ncRecord);
                        this.formatDate();
                    }
                    this.setAccess();
                    this.enableDisableFields();
                    this.disableNcQtyFld();

                    if (this.isNcUpdating) {
                        this.updateViews();
                        this.domain.isNcUpdating = false;
                        this.isNcUpdating = false;
                        this.isNcCreating = false;
                        this.isNcCreateInit = false;
                        this.paDateCheckedStatus = null;
                        this.isPaCommentsUpdating = false;
                        this.paUpdatedComments = null;
                    } else {
                        // this.domain.setNcType({});
                        super.ncDataWasSaved();
                        if (!this.stateParams.isCreateFromOtherMod) {
                            super.navigateToPage('ncdiscrepancy');
                        }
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
        this.ncRecord = this.ncData.ncRecord = angular.copy(this.ncRecordOrig);
        this.domain.isNcUpdating = false;
        this.domain.isNcCreating = false;
        this.domain.isNcCreateInit = false;
        this.updateViews();
        // this.$state.go('app.nonconformance.nclist');
        super.navigateToPage('nclist');
    }

    getDefaultContacts() {
        if (this.ncRecord && this.ncRecord.ncSupplier) {
            let params = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     this.isNullOrEmpty(this.ncRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };

            this.dataService.getSupplierDefaultContacts(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element('#warningMessNcIdent').modal('show');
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
    setScreenViewOnly(canEditThisStatus) {
        this.setIsStatusViewOnly(true, canEditThisStatus);
        // $('#ncSummary').attr('contenteditable', false);
        setTimeout(()=>{
            if (this.customDataDivArray) {
                this.customDataDivArray.map(e =>{
                    $("#" + e).attr('contenteditable', false);
                });
            }
        });
        let combinedArrayOfAllSection = this.getCombinedArrayOfAllSections();
        super.setScreenViewOnly(combinedArrayOfAllSection);
        if (this.ncData.message) {
            this.warningMessage = this.ncData.message;
            angular.element('#warningMessNcIdent').modal('show');
        }
    }

    restoreScreenViewable() {
        let combinedArrayOfAllSection = this.getCombinedArrayOfAllSections();
        super.restoreScreenViewable(combinedArrayOfAllSection);
    }

    getCombinedArrayOfAllSections() {
        return [ this.criticalView, this.quantityView, this.standardView, this.partView, this.NCDrawerView, this.popupView ];
    }

    setIsStatusViewOnly(disabled, canEditThisStatus) {
        if (!canEditThisStatus) {
            this.isStatusViewOnly = disabled;
        }
        if (this.isStatusViewOnly) {
            if (this.ncRecord && this.ncRecord.ncsn > 0) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        }
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly || super.objectIsEmpty(this.ncRecord);
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            if (this.focusId == 'ncRcvrWoPn') {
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
              (element.elementType == 'checkbox' && this.customElementData[element.bindValue] == 'F') ||
                (!element.isCustomElement && element.elementType !== 'number' && this.isNullOrEmpty(this.ncRecord[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.ncRecord[element.bindValue] == undefined || this.ncRecord[element.bindValue] <= 0)) ||
                        (typeof element.minimum === 'number' && (this.ncRecord[element.bindValue] == undefined || this.ncRecord[element.bindValue] < element.minimum))
                    )))) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                if (element.isCustomElement) {
                    this.warningMessage = this.warningMessage.replace("%1%", element.label);
                } else {
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID]);
                }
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
        let defer = $.Deferred();
        let promise = defer.promise();

        self.criticalView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.quantityView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.partView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.standardView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.popupView.forEach(function (element) {
            self.isElementValid(element);
        });

        if (!self.validData) {
            angular.element('#warningMessNcIdent').modal('show');
            defer.resolve(false);
        }

        if (self.ncRecord.ncQtyNc > self.ncRecord.ncLotQty) {
            self.lookUpUIElementById.ncQtyNc.drawRedBorder = true;
            self.lookUpUIElementById.ncLotQty.drawRedBorder = true;
            self.warningMessage = self.vari[0].NC_QTY_GREATER_THAN_LOT_QTY;
            self.focusId = 'ncQtyNc';
            angular.element('#warningMessNcIdent').modal('show');
            defer.resolve(false);
        } else {
            self.lookUpUIElementById.ncQtyNc.drawRedBorder = false;
        }

        if (self.ncRecord.ncQtyInsp > self.ncRecord.ncLotQty) {
            self.lookUpUIElementById.ncQtyInsp.drawRedBorder = true;
            self.lookUpUIElementById.ncLotQty.drawRedBorder = true;
            self.warningMessage = self.vari[0].INSP_QTY_GREATER_THAN_LOT_QTY;
            self.focusId = 'ncQtyInsp';
            angular.element('#warningMessNcIdent').modal('show');
            defer.resolve(false);
        } else {
            self.lookUpUIElementById.ncQtyNc.drawRedBorder = false;
        }

        // 40756 - If supplier validation type set to "N" and supplier is not null then a site code is required.
        if ( this.userData && (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') && self.ncType && ('N' == self.ncType.snValidate)) {
            if (self.ncRecord.ncSupplier != "" && self.ncRecord.ncSupplier != undefined && (self.ncRecord.siteCode == null || self.ncRecord.siteCode == "")) {
                self.warningMessage = self.vari[0].PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING;
                angular.element('#warningMessNcIdent').modal('show');
                defer.resolve(false);
            }
        }

        if (self.ncRecord.ncSummary && self.ncRecord.ncSummary.length > 255) {
            self.warningMessage = self.vari[0].NC_SUMMARY_IS_TOO_LONG;
            self.focusId = 'ncSummary';
            angular.element('#warningMessNcIdent').modal('show');
            defer.resolve(false);
        }

        if (!this.isOwnerValid) {
            let warningMessage = this.getVariMessage("INVALID_OWNER");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            defer.resolve(false);
        }

        if (self.ncType && self.ncType.validateRouting && 'N' != self.ncType.validateRouting) {
            self.isValidRouting().then(validRouting => {
                if (validRouting) {
                    defer.resolve(true);
                } else {
                    defer.resolve(false);
                }
            });
        } else {
            defer.resolve(true);
        }

        return promise;
    }

    isValidRouting() {
        let self = this;
        let defer = $.Deferred();
        let promise = defer.promise();

        let params = {
            "workOrder":     self.ncRecord.workOrder,
            "operationCode": self.ncRecord.operationCode,
            "stepOrder":     self.ncRecord.stepOrder,
            "stepOrderSub":  self.ncRecord.stepOrderSub,
            "businessUnit":  self.userData.businessUnit
        };
        self.dataService.getWorkOrderOperationStepsListFindForm(params).then(data => {
            data = data.data;
            $log.info("Received for getWorkOrderOperationStepsListFindForm call ", data);
            if (data.message) {
                if (data.message == "INVALID_ROUTING_MESSAGE") {
                    let warningMessage = self.vari[0].INVALID_ROUTING_MESSAGE;
                    if ('M' == self.ncType.validateRouting) {
                        warningMessage = warningMessage + self.vari[0].DO_YOU_STILL_WANT_TO_CONTINUE;
                        self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                                    defer.resolve(true);
                                } else {
                                    defer.resolve(false);
                                }
                            });
                    } else if ('P' == self.ncType.validateRouting) {
                        self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                        defer.resolve(false);
                    }
                } else {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                    defer.resolve(false);
                }
            } else {
                self.ncRecord.operationCode = data.operationCode;
                self.ncRecord.stepOrder = data.stepOrder;
                self.ncRecord.stepOrderSub = data.stepOrderSub;
                defer.resolve(true);
            }
        });
        return promise;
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
        if (this.partInfo) {
            this.setTraceabilityDisabled(this.partInfo);
        }
        if (!this.domain.isNcCreateInit) {
            if (this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncLotControlled == "T" && this.domain.ncData.ncRecord.ncSerials == "T") {
                this.isTraceBySerial = true;
                this.isTraceByLotDateHeat = true;
                this.isTraceByNone = false;
            } else if (this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncSerials == "T") {
                this.isTraceBySerial = true;
                this.isTraceByLotDateHeat = false;
                this.isTraceByNone = false;
            } else if (this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncLotControlled == "T") {
                this.isTraceBySerial = false;
                this.isTraceByLotDateHeat = true;
                this.isTraceByNone = false;
            } else {
                this.isTraceBySerial = false;
                this.isTraceByLotDateHeat = false;
                this.isTraceByNone = true;
            }
            angular.element('#tracebility').modal('show');
            return;
        }
        this.workOrderSerials = [];
        let self = this;
        if (this.ncRecord.workOrder) {
            let foundSerial = false;
            let params = {
                "partNumber":   this.ncRecord.ncPn,
                "workOrder":    this.ncRecord.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findSerialAssignList(params).then(data => {
                $log.info("getWoSerialNumbers: ", data);
                data = data.data;
                if (data.message) {
                    self.warningMessage = self.getVariMessage(data.message);
                    angular.element('#warningMessNcIdent').modal('show');
                } else {
                    for (let entry of data.serialAssignList) {
                        let serialNumObj = {
                            "serialNumber": entry.serialnum,
                            "isScrapped":   entry.isScrapped
                        };
                        self.workOrderSerials.push(serialNumObj);
                        foundSerial = true;
                    }
                    console.log(`SERIALS: ${JSON.stringify(self.workOrderSerials)}`);
                    if (foundSerial) {
                        self.isTraceBySerial = true;
                        if (self.isTraceByLotDateHeatDisabled) {
                            self.isTraceByLotDateHeat = true;
                        } else {
                            self.isTraceByLotDateHeat = false;
                        }
                        self.isTraceByNone = false;
                    } else if (this.partInfo) {
                        this.setTraceableByPart(this, this.partInfo);
                    } else {
                        self.isTraceBySerial = false;
                        self.isTraceByLotDateHeat = false;
                        this.isTraceByNone = true;
                        if (self.isTraceByLotDateHeatDisabled) {
                            self.isTraceByLotDateHeat = true;
                            self.isTraceByNone = false;
                        }
                        if (self.isTraceBySerialDisabled) {
                            self.isTraceBySerial = true;
                            self.isTraceByNone = false;
                        }
                    }
                    if (self.ncType && self.ncType.promptForTraceability == 'T') {
                        angular.element('#tracebility').modal('show');
                    } else {
                        self.clickOkOnTraceModal();
                    }
                }
            });
        } else if (this.partInfo) {
            this.setTraceableByPart(this, this.partInfo);
            if (self.ncType && self.ncType.promptForTraceability == 'T') {
                angular.element('#tracebility').modal('show');
            } else {
                self.clickOkOnTraceModal();
            }
        } else if (this.clickTracebilityModal) {
            angular.element('#traceByLot').modal('show');
            this.loadTraceByLotGrid();
        } else {
            this.isTraceBySerial = false;
            this.isTraceByLotDateHeat = false;
            this.isTraceByNone = true;
            if (this.isTraceByLotDateHeatDisabled) {
                this.isTraceByLotDateHeat = true;
                this.isTraceByNone = false;
            }
            if (this.isTraceBySerialDisabled) {
                this.isTraceBySerial = true;
                this.isTraceByNone = false;
            }
            if (this.ncType && this.ncType.promptForTraceability == 'T') {
                angular.element('#tracebility').modal('show');
            } else {
                this.clickOkOnTraceModal();
            }
        }
    }

    assignSerial() {
        this.assigned = [];
        this.unassigned = [];
        if (!this.disSerial) {
            for (let i = 0; i < this.workOrderSerials.length; i++) {
                let isAssigned = false;
                let obj = this.workOrderSerials[i];
                for (let j = 0; j < this.ncSerialMasterList.length; j++) {
                    if (obj.serialNumber == this.ncSerialMasterList[j].sn) {
                        isAssigned = true;
                        var assignSn = this.ncSerialMasterList[j].sn;
                        break;
                    } else {
                        isAssigned = false;
                    }
                }
                if (isAssigned) {
                    this.assigned.push(assignSn);
                } else {
                    this.unassigned.push(obj.serialNumber);
                }
            }
        } else {
            for (let i = 0; i < this.workOrderSerials.length; i++) {
                let obj = this.workOrderSerials[i];
                this.unassigned.push(obj.serialNumber);
            }
        }
        let minLeft = 0;
        let minRight = this.ncRecord.ncQtyNc;
        let scrapStatusBySerial = {};
        for (let key in this.workOrderSerials) {
            scrapStatusBySerial[this.workOrderSerials[key].serialNumber] = this.workOrderSerials[key].isScrapped;
        }
        if ( this.unassigned.length == 1 && this.assigned.length == 0 ) {   //Auto assign if there is only 1 serial #36941
            this.assigned.push(this.unassigned[0]);
            this.unassigned = [];
            this.twoPaneDone(true, false);
        } else {
            this.assignedTemp = angular.copy(this.assigned);
            this.unassignedTemp = angular.copy(this.unassigned);
            let lrparams = {
                "title":               this.vari[0].ALLOCATED_SN_FROM_WO,
                "itemOneTitle":        this.vari[0].PART_NUMBER,
                "itemOne":             this.ncRecord.ncPn,
                "itemTwoTitle":        this.vari[0].WORK_ORDER,
                "itemTwo":             this.ncRecord.workOrder,
                "leftTitle":           this.vari[0].UNASSIGNED,
                "leftItems":           this.unassignedTemp,
                "rightTitle":          this.vari[0].ASSIGNED,
                "rightItems":          this.assignedTemp,
                "minLeft":             minLeft,
                "minRight":            minRight,
                "scrapStatusBySerial": scrapStatusBySerial,
                "OK":                  this.vari[0].OK,
                "CANCEL":              this.vari[0].CANCEL
            };
            openTwoPaneForm(this, lrparams);
            angular.element("#twoPaneForm").modal("show");
            $("#inputField").focus();
        }
    }

    tracebilityModal() {
        this.popUpTracebilityModal();
    }

    updateSerial() {
        this.isSerialUpdating = true;
        this.getSerialWo();
    }

    // getSerialWo() {
    //     if (this.ncRecord.workOrder) {
    //         let params = {
    //             "workOrder":    this.ncRecord.workOrder,
    //             "businessUnit": this.userData.businessUnit
    //         };
    //         this.workOrderSerials = [];
    //         let self = this;
    //         this.ncIdentificationService.getWoSerialNumbers(params).then(data => {
    //             $log.info("getWoSerialNumbers: ", data);
    //             if (data.message) {
    //                 self.warningMessage = self.getVariMessage(data.message);
    //                 angular.element('#warningMessNcIdent').modal('show');
    //             } else {
    //                 for (let entry of data.snTransCurrList) {
    //                     let serialNumObj = {
    //                         "serialNumber": entry.serialnum
    //                     };
    //                     self.workOrderSerials.push(serialNumObj);
    //                 }
    //                 self.getSerialCreate();
    //             }
    //         });
    //     } else {
    //         this.getSerialCreate();
    //     }
    // }

    //should be getting serials from gserialassign not nctransaction
    getSerialWo() {
        if (this.ncRecord.workOrder && this.ncRecord.ncsn) {
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit
            };
            this.workOrderSerials = [];
            let self = this;
            this.ncIdentificationService.getGSerialAssignRecordsForWos(params).then(data => {
                $log.info("getWoSerialNumbers: ", data);
                if (data.message) {
                    self.warningMessage = self.getVariMessage(data.message);
                    angular.element('#warningMessNcIdent').modal('show');
                } else {
                    for (let entry of data.serialList) {
                        let serialNumObj = {
                            "serialNumber": entry.serialnum
                        };
                        self.workOrderSerials.push(serialNumObj);
                    }
                    self.getSerialCreate();
                }
            });
        } else {
            this.getSerialCreate();
        }
    }

    createSerial() {
        //Modal for Serial Number generation
        this.disOkRemoveSerialBtn = true;
        angular.element('#traceBySerial').modal('show');
        this.ncPn = this.ncRecord.ncPn;
        this.loadTraceBySerialGrid();
    }

    getSerialCreate() {
        let params = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.ncRecord.businessUnit,
        };

        this.dataService.getNcSerialCreate(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                angular.element('#warningMessNcIdent').modal('show');
            } else {
                this.ncSerialCreateList = data.data.ncSerialCreateList;
                this.ncSerialMasterList =  data.data.ncSerialMasterList;
                if (this.isTracebilityUpdating) {
                    if (!this.disTraceability && this.ncSerialCreateList && this.ncSerialCreateList.length > 0 ) {
                        // this.warningMessage = this.vari[0].TRACEABILITY_ALLOCATED_LETTER;
                        // angular.element('#warningMessNcIdent').modal('show');
                        // this.traceByLotGridCanEdit = false;
                    } else {
                        this.clickTracebilityModal = true;
                    }
                    angular.element('#traceByLot').modal('show');
                    this.loadTraceBySerialGridData();
                    this.loadTraceByLotGrid();
                } else if (this.isSerialUpdating) {
                    // if (!this.disSerial && this.ncSerialCreateList && this.ncSerialCreateList.length > 0) {
                    //     this.warningMessage = this.vari[0].TRACEABILITY_ALLOCATED_LETTER;
                    //     angular.element('#warningMessNcIdent').modal('show');
                    // } else
                    if (this.workOrderSerials.length >= this.ncRecord.ncQtyNc) {
                        this.assignSerial();
                    } else {
                        this.createSerial();
                    }
                }
                this.isTracebilityUpdating = false;
                this.isSerialUpdating = false;
            }
        });
    }

    assignTracebility() {
        this.setDomainTracebility();
        if (this.isTraceBySerial == true && this.isTraceByLotDateHeat == false) {
            if (this.workOrderSerials.length >= this.ncRecord.ncQtyNc) {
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
            this.ncPn = this.ncRecord.ncPn;
            if (this.workOrderSerials.length >= this.ncRecord.ncQtyNc) {
                this.assignSerial();
            } else {
                this.createSerial();
            }
        } else if (this.isTraceBySerial == false && this.isTraceByLotDateHeat == false) {
            this.serialMasterList = [];
            this.saveNcDataToDb();
        }
    }

    clickOkOnTraceModal() {
        angular.element('#tracebility').modal('hide');
        this.workOrderLotInteg = false;
        if (this.domain.isNcCreateInit) {
            if ((this.domain.isShopFloorNc || !this.stateParams.isCreateFromOtherMod)
            && this.partInfo && this.partInfo.traceByLotCode === 'T'
            && this.domain.ncType.invokeTraceControl != 'N'
            && !this.isNullOrEmpty(this.ncRecord.workOrder)
            && !this.isNullOrEmpty(this.ncRecord.lotCode)) {
                this.messageDialogBoxService.show(this.getVariMessage("LOT_CODE_EXISTS_FOR_WO_WISH_TO_ALLOCATE_TO_NC"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        let element = {
                            "serialNumber": null,
                            "lotCode":      this.ncRecord.lotCode,
                            "dateCode":     null,
                            "heatCode":     null,
                            "quantity":     this.ncRecord.ncQtyNc,
                            "transactSn":   0
                        };
                        this.traceByLotGridData = [];
                        this.traceByLotGridData.push(element);
                        this.workOrderLotInteg = true;
                        this.assignTracebility();
                    } else {
                        this.assignTracebility();
                    }
                });
            } else {
                this.assignTracebility();
            }
        } else if (this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncLotControlled == "T" && this.domain.ncData.ncRecord.ncSerials == "T") {
            if (this.isTraceByLotDateHeat == true && this.isTraceBySerial == true) {
                this.isTracebilityUpdating = true;
                this.traceByLotGridCanEdit = true;
                this.getSerialCreate();
            } else if (this.traceBySerialGridData && this.traceBySerialGridData.length > 0) {
                let warningMessage = this.vari[0].PLEASE_REMOVE_SERIAL_OR_TRACEABILITY_ASSIGNED;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        this.popUpTracebilityModal();
                    }
                });
            } else {
                this.domain.isNcUpdating = true;
                this.assignTracebility();
            }
        } else if (this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncSerials == "T") {
            if (this.isTraceByLotDateHeat == false && this.isTraceBySerial == true) {
                this.updateSerial();
            } else if (this.traceBySerialGridData && this.traceBySerialGridData.length > 0) {
                let warningMessage = this.vari[0].SERIAL_NUMS_ARE_ASSIGNED;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        this.popUpTracebilityModal();
                    }
                });
            } else {
                this.domain.isNcUpdating = true;
                this.assignTracebility();
            }
        } else if (this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncLotControlled == "T") {
            if (this.isTraceByLotDateHeat == true && this.isTraceBySerial == false) {
                this.isTracebilityUpdating = true;
                this.traceByLotGridCanEdit = true;
                this.getSerialCreate();
            } else if (this.traceByLotGridData && this.traceByLotGridData.length > 0) {
                let warningMessage;
                if (this.isTraceByNone == true) {
                    warningMessage = this.vari[0].PLEASE_REMOVE_SERIAL_OR_TRACEABILITY_ASSIGNED;
                } else {
                    warningMessage = this.vari[0].CANNOT_SERIALIZE_LOT_CONTROLLED_A + '\n' +
                                    this.vari[0].CANNOT_SERIALIZE_LOT_CONTROLLED_B + '\n' +
                                    this.vari[0].CANNOT_SERIALIZE_LOT_CONTROLLED_C + '\n' +
                                    this.vari[0].CANNOT_SERIALIZE_LOT_CONTROLLED_D;
                }
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        this.popUpTracebilityModal();
                    }
                });
            } else {
                this.domain.isNcUpdating = true;
                this.assignTracebility();
            }
        } else {
            this.domain.isNcUpdating = true;
            this.assignTracebility();
        }
    }

    setDomainTracebility() {
        this.domain.setIsNcSerialized(this.isTraceBySerial);
        this.domain.setIsNcLotControlled(this.isTraceByLotDateHeat);
        this.domain.setIsNcNonTraceble(this.isTraceByNone);
    }

    traceByLotCancel() {
        this.workOrderLotInteg = false;
        if (this.partInfo && this.partInfo.isValid) {
            if (this.domain.ncTypeObject.invokeTraceControl == 'M' || this.domain.ncTypeObject.invokeTraceControl == 'P') {
                if (this.partInfo.traceByLotCode == 'T' || this.partInfo.traceByDateCode == 'T' || this.partInfo.traceByHeatCode == 'T') {
                    let failures = [];
                    if (!this.traceByLotGridData || !this.traceByLotGridData.length) {
                        if (this.partInfo.traceByLotCode == 'T') {
                            failures.push(this.getVariMessage('LOT_CODE'));
                        }
                        if (this.partInfo.traceByDateCode == 'T') {
                            failures.push(this.getVariMessage('DATE_CODE'));
                        }
                        if (this.partInfo.traceByHeatCode == 'T') {
                            failures.push(this.getVariMessage('HEAT_CODE'));
                        }
                    } else {
                        for (let item of this.traceByLotGridData) {
                            if (this.partInfo.traceByLotCode == 'T') {
                                if (!item.lotCode) {
                                    if (failures.indexOf(this.getVariMessage('LOT_CODE')) == -1) {
                                        failures.push(this.getVariMessage('LOT_CODE'));
                                    }
                                }
                            }
                            if (this.partInfo.traceByDateCode == 'T') {
                                if (!item.dateCode) {
                                    if (failures.indexOf(this.getVariMessage('DATE_CODE')) == -1) {
                                        failures.push(this.getVariMessage('DATE_CODE'));
                                    }
                                }
                            }
                            if (this.partInfo.traceByHeatCode == 'T') {
                                if (!item.heatCode) {
                                    if (failures.indexOf(this.getVariMessage('HEAT_CODE')) == -1) {
                                        failures.push(this.getVariMessage('HEAT_CODE'));
                                    }
                                }
                            }
                        }
                    }
                    if (failures.length > 0) {
                        let failureString = failures.join(', ');
                        let template;
                        if (this.domain.ncTypeObject.invokeTraceControl == 'P') {
                            template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_PREVENT');
                            this.messageDialogBoxService.show(template.replace("%1%", failureString), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_WARN');
                            this.messageDialogBoxService.show(template.replace("%1%", failureString), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.traceByLotOk(true);
                                }
                            });
                        }
                    }
                }
            }
        }
    }

    traceByLotOk(disableValidateLot = false) {
        this.workOrderLotInteg = false;
        if (!this.traceByLotGridCanEdit) {
            angular.element('#traceByLot').modal('hide');
            this.traceByLotGridCanEdit = true;
            return;
        }
        let dataGrid = getGridInstance(this.traceByLotGridContainer);
        let self = this;
        $log.info('traceByLotOk');
        dataGrid.saveEditData().then(function () {
            if (!disableValidateLot) {
                self.validateTraceByLot().then(success => {
                    if (success) {
                        angular.element('#traceByLot').modal('hide');
                        if (!self.disTraceability) {
                            self.domain.isNcUpdating = true;
                            self.isNcUpdating = true;
                        }
                        self.populateNcSerialMaster(self.traceByLotGridData);
                        self.saveNcDataToDb();
                    }
                });
            } else {
                self.miniValidateTraceByLot().then(success => {
                    if (success) {
                        angular.element('#traceByLot').modal('hide');
                        if (!self.disTraceability) {
                            self.domain.isNcUpdating = true;
                            self.isNcUpdating = true;
                        }
                        self.populateNcSerialMaster(self.traceByLotGridData);
                        self.saveNcDataToDb();
                    }
                });
            }
        });
    }

    traceBySerialCancel() {
        if (this.partInfo && this.partInfo.isValid) {
            if (this.domain.ncTypeObject.invokeTraceControl == 'M' || this.domain.ncTypeObject.invokeTraceControl == 'P') {
                if (this.partInfo.traceBySerialNumber == 'T') {
                    if (!this.traceBySerialGridData || !this.traceBySerialGridData.length) {
                        let failureString = this.getVariMessage('SERIAL_NUMBER');
                        let template;
                        if (this.domain.ncTypeObject.invokeTraceControl == 'P') {
                            template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_PREVENT');
                            this.messageDialogBoxService.show(template.replace("%1%", failureString), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_WARN');
                            this.messageDialogBoxService.show(template.replace("%1%", failureString), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.traceBySerialOk(true, true);
                                }
                            });
                        }
                    }
                }
            }
        }
    }

    traceBySerialOk(disableValidateSerial = false, confirm) {
        angular.element( '#warningMessYesNoSerialNumber' ).modal( 'hide' );
        this.disableValidateSerial = disableValidateSerial;
        if (this.traceBySerialGridData.length == 0 && !confirm) {
            this.warningMessage = this.vari[0].NO_SERIAL_NUMBER_WARN;
            angular.element('#warningMessYesNoSerialNumber').modal('show');
        } else {
            //validation
            if (!this.disSerial) {
                this.domain.isNcUpdating = true;
                this.isNcUpdating = true;
            }
            $log.info('traceBySerialOk');
            if (!disableValidateSerial) {
                this.validateTraceBySerial().then(success => {
                    if (success) {
                        angular.element('#traceBySerial').modal('hide');
                        this.isShowAlertMessageForDuplicateSerialNumber();
                    }
                });
            } else {
                if (this.traceBySerialGridData.length > this.ncRecord.ncLotQty) {
                    this.warningMessForSerial = this.vari[0].SERIAL_NUMS_MUST_LESS_EQUAL_THAN_LOT_QTY;
                    angular.element('#traceBySerial').modal('hide');
                    angular.element('#warningMessForSerial').modal('show');
                } else {
                    if (this.traceBySerialGridData.length > this.ncRecord.ncQtyNc) {
                        this.ncRecord.ncQtyNc = this.traceBySerialGridData.length;
                    }
                    this.processNextFromSerialModel();
                }
            }
        }
    }
    isShowAlertMessageForDuplicateSerialNumber() {
        if (!this.isNullOrEmpty(this.ncRecord.ncPn) && this.traceBySerialGridData.length != 0
            && this.domain.ncType.notifyPriorSnPnUsage == "T") {
            this.isDuplicateSerialExistInOtherNC();
        } else {
            this.processNextFromSerialModel();
        }
    }
    isDuplicateSerialExistInOtherNC() {
        this.ncSerialListGridConfig = this.getNcSerialListGridConfigs(this.ncSerialListGridContainer);
        let serialList = [];
        serialList = this.traceBySerialGridData.map(item => item.serialNumber);
        let params = {
            "partNumber":   this.ncRecord.ncPn,
            "serialList":   serialList,
            "businessUnit": this.userData.businessUnit
        };
        this.ncIdentificationService.getNcSerialList(params)
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage( data.message ), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.serialList.length !== 0) {
                        this.ncSerialListGridData = data.serialList;
                        angular.element('#NcSerialList').modal('show');
                    } else {
                        this.processNextFromSerialModel();
                    }
                }
            });
    }

    twoPaneDone(autoAssign, confirm) {
        $log.info("twoPaneDone");
        angular.element( '#warningMessYesNoTwoPaneModal' ).modal( 'hide' );
        let transactSnBySerial = {};
        let serialByTransactSn = {};
        if (this.ncSerialMasterList && this.ncSerialMasterList.length > 0) {
            for ( let i = 0; i < this.ncSerialMasterList.length; i++ ) {
                serialByTransactSn[this.ncSerialMasterList[i].ncTransactSn] = this.ncSerialMasterList[i].sn;
                transactSnBySerial[this.ncSerialMasterList[i].sn] = this.ncSerialMasterList[i].ncTransactSn;
            }
        }
        if (this.ncSerialCreateList && this.ncSerialCreateList.length > 0) {
            for ( let k = 0; k < this.ncSerialCreateList.length; k++ ) {
                if ( this.unassignedTemp.includes(serialByTransactSn[this.ncSerialCreateList[k].ncTransactSn])) {
                    this.warningMessage = this.vari[0].TRACEABILITY_ALLOCATED_TO_SERIAL;
                    angular.element('#warningMessNcIdent').modal('show');
                    return;
                }
            }
        }
        if (!autoAssign) { //If autoAssign then we already have updated assigned and unassigned list
            this.assigned = angular.copy(this.assignedTemp);
            this.unassigned = angular.copy(this.unassignedTemp);
        }
        /*if (this.assigned.length > this.ncRecord.ncQtyNc) {
            this.warningMessForSerial = this.vari[0].SERIAL_NUMS_CANNOT_BE_GREATER_THAN_NC_QTY;
            angular.element('#warningMessForSerial').modal('show');
        } else {*/
        this.traceBySerialGridData = [];
        for (let i = 0; i < this.assigned.length; i++) {
            let obj = {
                "serialNumber": this.assigned[i],
                "transactSn":   transactSnBySerial[this.assigned[i]]
            };
            this.traceBySerialGridData.push(obj);
        }

        if (this.traceBySerialGridData.length == 0 && !confirm) {
            this.warningMessage = this.vari[0].NO_SERIAL_NUMBER_WARN;
            angular.element( '#warningMessYesNoTwoPaneModal' ).modal( 'show' );
            return;
        }

        if (!this.disSerial) {
            this.domain.isNcUpdating = true;
            this.isNcUpdating = true;
        }
        if (!this.isNullOrEmpty(this.ncRecord.ncPn) && this.traceBySerialGridData.length != 0
            && this.domain.ncType.notifyPriorSnPnUsage == "T") {
            this.isDuplicateSerialExistInOtherNC();
        } else {
            this.processNextFromSerialModel();
        }
        //}
    }

    processNextFromSerialModel() {
        if (this.traceBySerialGridData.length != 0) {
            this.ncRecord.ncQtyNc = this.traceBySerialGridData.length;
            if (this.ncRecord.ncQtyNc && this.ncRecord.ncPnCost) {
                this.ncRecord.partExtendedCost = this.roundDecimal(this.ncRecord.ncPnCost * this.ncRecord.ncQtyNc);
            }
        } else {
            this.isTraceBySerial = false;
        }
        this.populateNcSerialMaster(this.traceBySerialGridData);
        if (this.isTraceByLotDateHeat) {
            angular.element('#traceBySerial').modal('hide');
            // if (this.traceBySerialGridData && this.traceBySerialGridData.length == 0) {
            //     let warningMessage = this.vari[0].NCQT_GREATER_THAN_ZERO;
            //     this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            //     angular.element('#ncQtyNc').attr('readonly', false);
            //     this.disSerial = true;
            //     this.disTraceability = true;
            // } else {
            angular.element('#traceByLot').modal('show');
            this.loadTraceByLotGrid();
            // }
        } else {
            // if (this.traceBySerialGridData && this.traceBySerialGridData.length == 0) {
            //     let warningMessage = this.vari[0].NCQT_GREATER_THAN_ZERO;
            //     this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            //     angular.element('#ncQtyNc').attr('readonly', false);
            //     this.disSerial = true;
            //     this.disTraceability = true;
            // } else {
            this.saveNcDataToDb();
            // }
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
        if (this.isTraceBySerial == false && this.isTraceByLotDateHeat == false && this.isTraceByNone == false) {
            this.isTraceByNone = true;
        }
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        this.getSerialsFromFile().then((serials) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": [],
                    "quantity":              -1,
                    "serialPattern":         this.serialPattern,
                    "moduleType":            'NC',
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
        let params = {
            "serialPattern":  this.serialPattern,
            "startingSerial": this.startSerialNum,
            "endingSerial":   this.endSerialNum,
            "quantity":       0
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
            if (!this.disSerial && this.ncSerialCreateList && this.ncSerialCreateList.length > 0 && this.traceBySerialGridSelectedDataByTransSn && this.traceBySerialGridSelectedDataByTransSn.length > 0) {
                for ( let k = 0; k < this.ncSerialCreateList.length; k++ ) {
                    if ( this.traceBySerialGridSelectedDataByTransSn.includes(this.ncSerialCreateList[k].ncTransactSn)) {
                        this.warningMessage = this.vari[0].TRACEABILITY_ALLOCATED_TO_SERIAL;
                        angular.element('#warningMessNcIdent').modal('show');
                        return;
                    }
                }
            }
            this.traceBySerialGridData = this.traceBySerialGridData.filter(element => !this.traceBySerialGridSelectedData.includes(element.serialNumber));
            this.numberOfSn = this.traceBySerialGridData.length;
            getGridInstance(this.traceBySerialGridContainer).refresh();
        } else {
            this.warningMessage = this.vari[0].PLEASE_SELECT_THE_SERIAL_NUMBER;
            angular.element('#warningMessNcIdent').modal('show');
        }
    }

    clearTraceBySerialFields () {
        this.serialPattern = null;
        this.startSerialNum = null;
        this.endSerialNum = null;
    }

    validateTraceBySerial() {
        if (this.traceBySerialGridData.length == 0) {
            if (this.domain.ncTypeObject.invokeTraceControl == 'M') {
                let template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_WARN');
                return this.messageDialogBoxService.show(template.replace("%1%", this.getVariMessage('SERIAL_NUMBER')), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        return true;
                    } else {
                        return false;
                    }
                });
            } else if (this.domain.ncTypeObject.invokeTraceControl == 'P') {
                let template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_PREVENT');
                return this.messageDialogBoxService.show(template.replace("%1%", this.getVariMessage('SERIAL_NUMBER')), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                    return false;
                });
            }
        }
        if (this.traceBySerialGridData.length <= this.ncRecord.ncLotQty) {
            if (this.traceBySerialGridData.length > this.ncRecord.ncQtyNc) {
                this.ncRecord.ncQtyNc = this.traceBySerialGridData.length;
            }
            return this.$q.resolve(true);
        } else {
            this.warningMessForSerial = this.vari[0].SERIAL_NUMS_MUST_LESS_EQUAL_THAN_LOT_QTY;
            angular.element('#traceBySerial').modal('hide');
            angular.element('#warningMessForSerial').modal('show');
            return this.$q.resolve(false);
        }
    }

    miniValidateTraceByLot() {
        if (this.traceByLotGridData.length > 0) {
            let quantity = 0;
            for (let i = 0; i < this.traceByLotGridData.length; i++) {
                let warningMessage = null;
                if (this.traceByLotGridData[i].quantity == null) {
                    warningMessage = this.vari[0].QUANTITY_NOT_EMPTY;
                }
                if (warningMessage != null) {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                            angular.element('#traceByLot').modal('show');
                        }
                    });
                    return this.$q.resolve(false);
                }
                quantity = quantity + this.traceByLotGridData[i].quantity;
            }
            if (quantity > this.ncRecord.ncQtyNc) {
                this.warningMessForLot = this.vari[0].SUM_OF_QTY_MUST_BE_EQUAL_TO_NCQTYNC;
                angular.element('#traceByLot').modal('hide');
                angular.element('#warningMessForLot').modal('show');
                return this.$q.resolve(false);
            }
            return this.$q.resolve(true);
        } else {
            return this.$q.resolvle(true);
        }
    }

    validateTraceByLot() {
        let quantity = 0;
        for (let i = 0; i < this.traceByLotGridData.length; i++) {
            let warningMessage = null;
            if (this.traceByLotGridData[i].quantity == null) {
                warningMessage = this.vari[0].QUANTITY_NOT_EMPTY;
            }
            if (warningMessage != null) {
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        angular.element('#traceByLot').modal('show');
                    }
                });
                return this.$q.resolve(false);
            }
            quantity = quantity + this.traceByLotGridData[i].quantity;
        }
        if (this.traceByLotGridData.length > 0 && quantity > this.ncRecord.ncQtyNc) {
            this.warningMessForLot = this.vari[0].SUM_OF_QTY_MUST_BE_EQUAL_TO_NCQTYNC;
            angular.element('#traceByLot').modal('hide');
            angular.element('#warningMessForLot').modal('show');
            return this.$q.resolve(false);
        }
        if (this.partInfo && this.partInfo.isValid) {
            if (this.domain.ncTypeObject.invokeTraceControl == 'M' || this.domain.ncTypeObject.invokeTraceControl == 'P') {
                if (this.partInfo.traceByLotCode == 'T' || this.partInfo.traceByDateCode == 'T' || this.partInfo.traceByHeatCode == 'T') {
                    let failures = [];
                    if (!this.traceByLotGridData || !this.traceByLotGridData.length) {
                        if (this.partInfo.traceByLotCode == 'T') {
                            failures.push(this.getVariMessage('LOT_CODE'));
                        }
                        if (this.partInfo.traceByDateCode == 'T') {
                            failures.push(this.getVariMessage('DATE_CODE'));
                        }
                        if (this.partInfo.traceByHeatCode == 'T') {
                            failures.push(this.getVariMessage('HEAT_CODE'));
                        }
                    } else {
                        for (let item of this.traceByLotGridData) {
                            if (this.partInfo.traceByLotCode == 'T') {
                                if (!item.lotCode) {
                                    if (failures.indexOf(this.getVariMessage('LOT_CODE')) == -1) {
                                        failures.push(this.getVariMessage('LOT_CODE'));
                                    }
                                }
                            }
                            if (this.partInfo.traceByDateCode == 'T') {
                                if (!item.dateCode) {
                                    if (failures.indexOf(this.getVariMessage('DATE_CODE')) == -1) {
                                        failures.push(this.getVariMessage('DATE_CODE'));
                                    }
                                }
                            }
                            if (this.partInfo.traceByHeatCode == 'T') {
                                if (!item.heatCode) {
                                    if (failures.indexOf(this.getVariMessage('HEAT_CODE')) == -1) {
                                        failures.push(this.getVariMessage('HEAT_CODE'));
                                    }
                                }
                            }
                        }
                    }
                    if (failures.length > 0) {
                        let failureString = failures.join(', ');
                        if (this.domain.ncTypeObject.invokeTraceControl == 'P') {
                            let template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_PREVENT');
                            this.messageDialogBoxService.show(template.replace("%1%", failureString), this.enums.MESSAGE_DIALOG_BOX.OK);
                            return this.$q.resolve(false);
                        } else {
                            let template = this.getVariMessage('PART_NUMBER_FOR_NC_REQUIRES_TRACEABLE_ELEMENTS_WARN');
                            return this.messageDialogBoxService.show(template.replace("%1%", failureString), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                return choice == this.enums.MESSAGE_DIALOG_BOX.YES;
                            });
                        }
                    } else {
                        return this.$q.resolve(true);
                    }
                } else {
                    return this.$q.resolve(true);
                }
            } else {
                return this.$q.resolve(true);
            }
        } else {
            return this.$q.resolve(true);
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
        if (this.traceBySerialGridData.length > this.ncRecord.ncQtyNc) {
            angular.element('#warningMessForSerial').modal('hide');
            angular.element('#traceBySerial').modal('show');
        } else if (this.traceBySerialGridData.length < this.ncRecord.ncQtyNc) {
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
        //let self = this;
        this.defaultUiFields();
        //View only records get exposed as editable when the application keeps
        //on loading data and evaluating view only logic, that's why making all the sections
        //view only initially and then will update the editability after the logic evaluation
        let combinedArrayOfAllSection = this.getCombinedArrayOfAllSections();
        super.setScreenViewOnly(combinedArrayOfAllSection);
        let loadCustomElementPromise = this.loadCustomElements(this.getIsStatusViewOnly() || this.isFromNcUIConfig);
        let supplierRestrictionReadOnlyPromise = this.setReadOnlyFlagForSupplierRestrictedUser();
        Promise.all([ loadCustomElementPromise, supplierRestrictionReadOnlyPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.ncType.typeCode,
                "typeRev":      this.ncType.typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                //Initially made everything view only to prevent view only records from getting exposed while data loading
                //now restoring the default logics to make it prepared for further view only logic evaluation
                this.restoreScreenViewable();
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.quantityView, uiLayoutObj.standardView, uiLayoutObj.partView, uiLayoutObj.adminDrawerView, uiLayoutObj.popupView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.quantityView, this.standardView, this.partView, this.NCDrawerView, this.popupView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.quantityView) {
                            this.quantityView = this.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.standardView) {
                            this.standardView = this.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.partView) {
                            this.partView = this.mergeUiLayout(uiLayoutObj.partView, this.partView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.NCDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.NCDrawerView, allSavedElements, allDefaultElements);
                            this.originalNCDrawerView = [];
                            this.NCDrawerView.forEach(drawerRecord => {
                                this.originalNCDrawerView.push(drawerRecord);
                            });
                        }
                        if (uiLayoutObj.popupView) {
                            this.popupView = this.mergeUiLayout(uiLayoutObj.popupView, this.popupView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.ncType.typeCode);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView, this.quantityView, this.standardView, this.partView, this.NCDrawerView, this.popupView);
                let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.partView, this.NCDrawerView, this.popupView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.disableIconsForViewOnlyUsers(combinedArrayOfAllSection);
                this.setAccess();
                this.enableDisableFields();
                if (!this.isFromNcUIConfig) {
                    if (this.userData.restrictCustomer) {
                        this.lookUpUIElementById['customerNumber'].showSearch = false;
                    } else if (this.ncType.lockCustomerNumber != 'T') {
                        this.lookUpUIElementById['customerNumber'].isReadOnly = this.isFieldReadOnly('editCustomerWoReverse') || this.readOnlyBasedOnSupplier('customerNumber');
                    }
                    if (this.ncType.lockDueDate != 'T') {
                        this.lookUpUIElementById['dueDate'].isReadOnly = this.isDueDateReadOnly();
                    }
                    this.lookUpUIElementById['owner'].isReadOnly = this.isFieldReadOnly('editOwnerWoReverse');
                }

                if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
                    this.setScreenViewOnly(false);
                }

                if (this.ncRecord && this.ncRecord.ncsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.ncRecord.ncsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessNcIdent').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly(false);
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessNcIdent').modal('show');
                                }
                            } else {
                                if (this.notificationService) {
                                    this.notificationService.subscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                                }
                            }
                        }
                    });
                    super.setHeaderInfo( this.ncRecord, this.parentScope );
                }
                if (this.isFromNcUIConfig) {
                    this.uiConfigSetup(); //Only for NcType maintenance
                }
                this.loadCustomElementsData();
                this.updateViews();
                if (this.loadCustomDataFromOtherModule) {
                    if (this.stateParams.ncDataInfo && this.stateParams.ncDataInfo.ncRecordParams && this.stateParams.ncDataInfo.ncRecordParams.customElementsData && this.stateParams.ncDataInfo.ncRecordParams.customElementsData.length > 0) {
                        let moduleNameforMemoText = this.stateParams.ncDataInfo.ncRecordParams.fromModuleName ? this.stateParams.ncDataInfo.ncRecordParams.fromModuleName : "NC";
                        this.assignCustomDataToElement(this.stateParams.ncDataInfo.ncRecordParams.customElementsData, false, moduleNameforMemoText, this.loadCustomDataFromOtherModule);
                    }
                    this.loadCustomDataFromOtherModule = false;
                }
                this.showHideQtySection();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.quantityView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.partView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.popupView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    setAccess() {
        if (this.isFromNcUIConfig) {
            this.setIsStatusViewOnly(true);
        } else {
            let userCanEdit = (this.domain.userHasEditAccess && this.ncRecord && this.ncRecord.ncStatus &&
                                    (this.domain.isNcCreating || !this.ncData.recordAlreadyLocked) && this.domain.relatedNcTypeAllowsEdit);
            this.canEditWithoutReverse = false;
            this.canEditThisStatus = false;
            if (userCanEdit) {
                this.canEditThisStatus = (this.ncRecord.ncStatus == "NEW" || this.ncRecord.ncStatus == "SPR" || this.ncRecord.ncStatus == "WPD");
                if (!this.canEditThisStatus) {
                    switch (this.ncRecord.ncStatus) {
                        case "VD":
                            this.canEditWithoutReverse = false;
                            break;
                        case "CLS":
                            this.canEditWithoutReverse = (this.ncPwAdmin.alwEditWoRevCls == 'T') ? true : false;
                            break;
                        default:
                            this.canEditWithoutReverse = (this.ncPwAdmin.alwEditWoRev == 'T') ? true : false;
                    }
                }
            }
            this.canEditThisStatus = userCanEdit && (this.ncRecord.ncStatus == "NEW" || this.ncRecord.ncStatus == "SPR" || this.ncRecord.ncStatus == "WPD");
            if (!userCanEdit || (!this.canEditThisStatus && !this.canEditWithoutReverse) || (this.domain.isNCOnHold()) || this.readOnlyForSupplierRestrictedUser) {
                this.setScreenViewOnly(this.canEditThisStatus);
            }
        }
    }

    /** Set element state based on NC type */
    setElementState(element, readOnlyValue, validateValue, forceRequired, editWoRevValue) {
        if (!this.domain.userHasEditAccess) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else if (readOnlyValue == 'T' || (this.getIsStatusViewOnly() && !(element == "customerNcnumber" || element == "ncSummary"))) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !(this.canEditThisStatus || (editWoRevValue && editWoRevValue == 'T')) || this.readOnlyBasedOnSupplier(element);
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isViewOnlyUser = this.domain.userHasViewAccessNcType;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D' && !(element == "fracasIdentifier" && this.ncPwAdmin.allowFracasReporting != 'T')) {
            let alreadyHidden = false;
            for (let i = 0; i < this.NCDrawerView.length; i++) {
                let hiddenElement = this.NCDrawerView[i];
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
                this.standardView = this.standardView.filter(function (el) {
                    return el.id != element;
                });
                this.partView = this.partView.filter(function (el) {
                    return el.id != element;
                });
                this.popupView = this.popupView.filter(function(el) {
                    return el.id != element;
                });
                this.NCDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    readOnlyBasedOnSupplier(element) {
        if (!this.domain.supplierRestrictionObj.supplierRestricted) {
            return false;
        }
        let supplierFieldId = [ "ncSupplier" ];
        // let disableWhenSupRestricted = [ "siteCode", "ncContract", "ncProject", "customerNumber" ];
        // TWJ-8329 - Enable Contract and Project field for supplier restricted user
        let disableWhenSupRestricted = [ "siteCode", "customerNumber" ];
        if (this.readOnlyForSupplierRestrictedUser || (supplierFieldId.includes(element) && !this.domain.supplierRestrictionObj.hasMultipleSupplier)
            || disableWhenSupRestricted.includes(element) ) {
            return true;
        }
        return false;
    }

    enableDisableFields() {
        let lotQtyReadonly = ((this.ncType.lockNcLotQty == 'T') ? 'T' : 'F');
        let statusList = [ "WA", "WCL", "CLS" ];
        let allStatusList = [ "WA", "WCL", "WCA", "WD", "WPD", "SPR", "CLS" ];
        this.setElementState("binLocationCode", "F", this.ncType.binLocationValidate, "F");
        this.setElementState("customerNcnumber", "F", this.ncType.custNcNumberValidate, "F", this.checkEditableAccess("T", [ "WA", "WCL", "WCA", "WD", "WPD", "SPR" ]));
        this.setElementState("customerNumber", this.userData.restrictCustomer ? "T" : this.ncType.lockCustomerNumber, this.ncType.customerNumberValidate, "F", this.checkEditableAccess(this.ncType.editCustomerWoReverse, allStatusList));
        this.setElementState("dueDate", this.ncType.lockDueDate, "O", "F", this.checkEditableAccess(this.ncType.editDateDueWoReverse, allStatusList));
        this.setElementState("dmDocRev", "T", "O", "F");
        this.setElementState("fracasIdentifier", "F", this.ncPwAdmin.allowFracasReporting == 'T' ? this.ncType.validateFracasIdentifier : "D", "F", !this.isFromNcUIConfig ? "T" : "F");
        this.setElementState("manufacturer", this.ncType.lockMfgFld, this.ncType.mfgValidate, "F");
        this.setElementState("mfgPartNumber", "F", this.ncType.manPartNumValidate, "F");
        this.setElementState("mslLevel", "T", this.ncType.mslLevelValidate, "F");
        this.setElementState("ncBuyer", this.ncType.lockBuyerFld, this.ncType.buyerValidate, "F");
        this.setElementState("ncContract", this.ncType.lockContractFld, this.ncType.contractValidate, "F");
        this.setElementState("ncDateCreat", this.ncType.lockDateCreFld, "O", "F");
        this.setElementState("ncDocumentPriority", this.ncPwAdmin.allowMaintainPriority == "T" ? 'F' : 'T', "O", "F", this.checkEditableAccess(this.ncType.editNcPriorityWoReverse, allStatusList));
        this.setElementState("ncDrawNum", "F", this.ncType.drawingNumValidate, this.ncType.forceDrawingNum, "F");
        this.setElementState("ncDrawRev", "F", this.ncType.drawingRevValidate, this.ncType.forceDrawingRev, "F");
        this.setElementState("ncEndItemSn", this.ncType.lockNcEndItemSn, this.ncType.enditemSnValidate, "F");
        this.setElementState("ncFactoryCode", "F", this.ncType.factryCdValidate, "F", this.checkEditableAccess(this.ncType.editFactoryWoReverse, allStatusList));
        this.setElementState("ncLocation", this.ncType.lockLocationFld, this.ncType.locationValidate, "F", this.checkEditableAccess(this.ncType.editLocationCodeWoReverse, allStatusList));
        this.setElementState("ncLotQty", lotQtyReadonly, "O", lotQtyReadonly == 'T' ? 'F' : 'T');
        this.setElementState("ncPartCriticality", this.ncType.lockPartCriticality, this.ncType.partCriticalityValidate, "F");
        this.setElementState("ncPriority", this.ncType.lockPriorityFld, this.ncType.priorityValidate, "F", "F");
        this.setElementState("ncProgramcode", this.ncType.lockProgramFld, this.ncType.programValidate, "F", this.checkEditableAccess(this.ncType.editProgramCodeWoReverse, allStatusList));
        this.setElementState("ncProject", this.ncType.lockProjectFld, this.ncType.projectValidate, "F");
        this.setElementState("ncQtyInsp", "F", "O", this.ncType.forceInspectQty);
        this.setElementState("ncQtyNc", "F", "O", "T");
        this.setElementState("ncRecNum", "F", this.ncType.rNmbrValidate, "F");
        this.setElementState("ncReferenceDoc", "F", this.ncType.refDocValidate, this.ncType.forceReferenceDoc);
        this.setElementState("ncSummary", "F", "O", this.ncType.forceNcSummary, this.checkEditableAccess("T", [ "WA", "WCL", "WCA", "WD", "WPD", "SPR" ]));
        // $('#ncSummary').attr('contenteditable', !this.lookUpUIElementById["ncSummary"].isReadOnly);
        this.setElementState("ncSupplier", this.ncType.lockSupplierFld, this.ncType.snValidate, "F", this.checkEditableAccess(this.ncType.editSupplierWoReverse, statusList));
        this.setElementState("ncSupPn", "F", this.ncType.supplierPartValidate, "F");
        this.setElementState("operationCode", this.ncType.lockOperFld, this.ncType.operValidate, "F");
        this.setElementState("partFamily", this.ncType.lockPartFam, this.ncType.partFamilyValidate, "F");
        this.setElementState("planner", this.ncType.lockPlannerFld, this.ncType.plannerValidate, "F");
        this.setElementState("processCode", this.ncType.lockProcessFld, this.ncType.processValidate, "F", this.checkEditableAccess(this.ncType.editProcessCodeWoReverse, allStatusList));
        this.setElementState("productGroup", this.ncType.lockProdGroup, this.ncType.productGroupValidate, "F");
        this.setElementState("productSubgroup", this.ncType.lockProdSubgroup, this.ncType.productSubGroupValidate, "F");
        this.setElementState("salesOrderLineNumber", "F", this.ncType.salesOrdLineNumValidate, "F");
        this.setElementState("salesOrderNumber", "F", this.ncType.salesOrdNumValidate, "F");
        this.setElementState("stepOrder", this.ncType.lockStepOrder, this.ncType.stepOrderValidate, this.ncType.requireStepOrder);
        this.setElementState("stepOrderSub", this.ncType.lockSubstepOrder, this.ncType.stepOrderSubValidate, this.ncType.requireStepOrderSub);
        this.setElementState("unitOfMeasure", "T", this.ncType.unitOfMeasureValidate, "F");
        this.setElementState("workCenter", this.ncType.lockWorkCntrFld, this.ncType.wcValidate, "F");
        this.setElementState("workSupervisor", this.ncType.lockWorkSupervisorFld, this.ncType.workSupervisorValidate, "F");
        this.setElementState("lotNumber", this.isFromNcUIConfig, "O", "F");
        this.lookUpUIElementById.ncRecNum.isAddButtonEnable = this.ncType.allowMultipleReceivers == "T" ? true : false;
        if (this.lookUpUIElementById.ncRecNum.isAddButtonEnable) {
            this.lookUpUIElementById.ncRecNum.isAssociatedAddDeleteEnable = true;
            if (!this.ncRecord || (this.ncRecord && (
                (this.ncType.moveCcaToCls == "T" && this.ncRecord.ncStatus == "WCA") ||
                this.ncRecord.ncStatus == "CLS" || this.ncRecord.ncStatus == "WCL" || this.ncRecord.ncStatus == "WA"))) {
                this.lookUpUIElementById.ncRecNum.isAssociatedAddDeleteEnable = false;
            }
        }

        //TODO - Remove this in future once we support all modules not just parent NC
        if (this.ncRecord && this.ncRecord.modLinkFrom != 'NC') {
            this.lookUpUIElementById.modLinkSn.externalLinkEventName = null;
        }

        // let canViewCost = this.userData.showPartCost == "T" || this.isFromNcUIConfig ? this.ncType.pnValidate : "D";
        this.setElementState("ncPnCost", "T", this.userData.showPartCost == "T" ? "O" : "D", "F");
        this.setElementState("partExtendedCost", "T", this.userData.showPartCost == "T" ? "O" : "D", "F");
        // workOrder has extra setting for the Modal Popup of multiple Associated WO
        this.setElementState("workOrder", "F", this.ncType.woValidate, "F");
        if (this.associatedWoListGridData.length > 0) {
            this.lookUpUIElementById.workOrder.isReadOnly = true;
        }
        this.lookUpUIElementById.workOrder.isAddButtonEnable = this.ncType.allowMultipleWorkOrders == 'T' && !this.domain.isNcCreating && !this.getIsStatusViewOnly() ? true : false;
        if (this.lookUpUIElementById.workOrder.isAddButtonEnable) {
            this.lookUpUIElementById.workOrder.isAssociatedAddDeleteEnable = true;
            if (!this.ncRecord || (this.ncRecord && (
                (this.ncType.moveCcaToCls == "T" && this.ncRecord.ncStatus == "WCA") ||
                this.ncRecord.ncStatus == "CLS" || this.ncRecord.ncStatus == "WCL" || this.ncRecord.ncStatus == "WA"))) {
                this.lookUpUIElementById.workOrder.isAssociatedAddDeleteEnable = false;
            }
        }
        //  Per discussion w/Jim on clarifying the requirements for Site Code:
        //  SiteCode "D" controls hiding the field, SiteCode Lock controls locking it, but Supplier Validate
        //  controls N,L,V,O if <businessUnit>.activateSupplierBySiteCode == 'T'.
        //  Otherwise if <businessUnit>.activateSupplierBySiteCode == 'F' then
        //  siteCode validate is "O" (because it's not D)
        let siteValidate = (this.ncType.siteCodeValidate == 'D' || this.userData.businessUnitObj.activateSupplierBySiteCode == 'F') ? this.ncType.siteCodeValidate : this.ncType.snValidate;
        this.setElementState("siteCode", this.ncType.lockSiteCode, siteValidate, "F", this.checkEditableAccess(this.ncType.editSupplierWoReverse, statusList));

        // FailChain related fields use the same Validate rule
        this.setElementState("ncFailChain", "F", this.ncType.failureChainValidate, "F");
        this.setElementState("ncFailChainLvl", "F", this.ncType.failureChainValidate, "F");

        this.setElementState("ncPo", this.ncType.lockPoFld, this.ncType.poNumberValidate, "F");
        this.setElementState("releaseNum", this.ncType.lockNcReleaseNum, this.ncType.poNumberValidate, "F");
        this.setElementState("ncLn", this.ncType.lockPoLineFld, this.ncType.poNumberValidate, "F");

        // Owner related fields
        this.setElementState("owner", this.ncType.ownerValidate, this.ncType.ownerValidate, "F", this.checkEditableAccess(this.ncType.editOwnerWoReverse, allStatusList));

        // Part number related fields use the same Validate rule, only ncPn can be edited
        this.setElementState("ncPn", this.ncType.lockPnFldGen, this.ncType.pnValidate, "F");
        this.setElementState("ncPnDesc", "T", this.ncType.pnValidate, "F");
        this.setElementState("ncPnRev", this.ncType.lockPnRevFldGen, "O", this.ncType.forcePartRevision);
        this.setElementState("ncModelNumber", "T", this.ncType.pnValidate, "F");

        this.setElementState("ncCommodity", this.ncType.lockCommodity, this.ncType.commodityValidate, "F");
        this.setElementState("ncModelNumber", "F", this.ncType.endusePartModelValidate, "F");

        // Tool related fields use the same Validate rule
        this.setElementState("ncToolNum", this.ncType.lockGageCode, this.ncType.gageValidate, "F");
        this.setElementState("ncToolDesc", "T", this.ncType.activateGtFieldSection == 'T' ? 'O' : 'D', "F");

        this.setElementState("gtCommRefNum", "T", this.ncType.gtCommRefValidate, "F");

        this.disableNcQtyFld();

        //enable disable custom data elements based on isLocked param
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    if (this.lookUpUIElementById[key].isLocked == true) {
                        this.lookUpUIElementById[key].isReadOnly = true;
                        if (this.lookUpUIElementById[key].attachmentSettings) {
                            this.lookUpUIElementById[key].attachmentSettings.isViewOnly = true;
                        }
                    }
                }
            }
        }
    }

    checkEditableAccess(editAccess, statusList) {
        let access = "F";
        if ((editAccess == "T" && this.canEditWithoutReverse) || (this.ncRecord && statusList.includes(this.ncRecord.ncStatus))) {
            access = "T";
        }
        return access;
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateNcType(scope) {
        let self = scope;
        self.updateCustomElementValidations(self);
        self.ncType.binLocationValidate = self.lookUpUIElementById.binLocationCode.validationType;
        self.ncType.custNcNumberValidate = self.lookUpUIElementById.customerNcnumber.validationType;
        self.ncType.customerNumberValidate = self.lookUpUIElementById.customerNumber.validationType;
        self.ncType.lockCustomerNumber = self.lookUpUIElementById.customerNumber.isLocked ? "T" : "F";
        self.ncType.lockDueDate = self.lookUpUIElementById.dueDate.isLocked ? "T" : "F";
        self.ncType.validateFracasIdentifier = self.lookUpUIElementById.fracasIdentifier.validationType;
        self.ncType.gtCommRefValidate = self.lookUpUIElementById.gtCommRefNum.validationType;
        self.ncType.mfgValidate = self.lookUpUIElementById.manufacturer.validationType;
        self.ncType.lockMfgFld = self.lookUpUIElementById.manufacturer.isLocked ? "T" : "F";
        self.ncType.manPartNumValidate = self.lookUpUIElementById.mfgPartNumber.validationType;
        self.ncType.mslLevelValidate = self.lookUpUIElementById.mslLevel.validationType;
        self.ncType.buyerValidate = self.lookUpUIElementById.ncBuyer.validationType;
        self.ncType.lockBuyerFld = self.lookUpUIElementById.ncBuyer.isLocked ? "T" : "F";
        self.ncType.lockCommodity = self.lookUpUIElementById.ncCommodity.isLocked ? "T" : "F";
        self.ncType.commodityValidate = self.lookUpUIElementById.ncCommodity.validationType;
        self.ncType.contractValidate = self.lookUpUIElementById.ncContract.validationType;
        self.ncType.lockContractFld = self.lookUpUIElementById.ncContract.isLocked ? "T" : "F";
        self.ncType.lockDateCreFld = self.lookUpUIElementById.ncDateCreat.isLocked ? "T" : "F";
        self.ncType.drawingNumValidate = self.lookUpUIElementById.ncDrawNum.validationType;
        self.ncType.forceDrawingNum = self.lookUpUIElementById.ncDrawNum.forceRequired ? "T" : "F";
        self.ncType.drawingRevValidate = self.lookUpUIElementById.ncDrawRev.validationType;
        self.ncType.forceDrawingRev = self.lookUpUIElementById.ncDrawRev.forceRequired ? "T" : "F";
        self.ncType.lockNcEndItemSn = self.lookUpUIElementById.ncEndItemSn.isLocked ? "T" : "F";
        self.ncType.enditemSnValidate = self.lookUpUIElementById.ncEndItemSn.validationType;
        self.ncType.factryCdValidate = self.lookUpUIElementById.ncFactoryCode.validationType;
        self.ncType.locationValidate = self.lookUpUIElementById.ncLocation.validationType;
        self.ncType.lockLocationFld = self.lookUpUIElementById.ncLocation.isLocked ? "T" : "F";
        self.ncType.lockNcLotQty = self.lookUpUIElementById.ncLotQty.isLocked ? "T" : "F";
        self.ncType.endusePartModelValidate = self.lookUpUIElementById.ncModelNumber.validationType;
        self.ncType.partCriticalityValidate = self.lookUpUIElementById.ncPartCriticality.validationType;
        self.ncType.lockPartCriticality = self.lookUpUIElementById.ncPartCriticality.isLocked ? "T" : "F";
        self.ncType.priorityValidate = self.lookUpUIElementById.ncPriority.validationType;
        self.ncType.lockPriorityFld = self.lookUpUIElementById.ncPriority.isLocked ? "T" : "F";
        self.ncType.programValidate = self.lookUpUIElementById.ncProgramcode.validationType;
        self.ncType.lockProgramFld = self.lookUpUIElementById.ncProgramcode.isLocked ? "T" : "F";
        self.ncType.projectValidate = self.lookUpUIElementById.ncProject.validationType;
        self.ncType.lockProjectFld = self.lookUpUIElementById.ncProject.isLocked ? "T" : "F";
        self.ncType.forceInspectQty = self.lookUpUIElementById.ncQtyInsp.forceRequired ? "T" : "F";
        self.ncType.rNmbrValidate = self.lookUpUIElementById.ncRecNum.validationType;
        self.ncType.refDocValidate = self.lookUpUIElementById.ncReferenceDoc.validationType;
        self.ncType.forceReferenceDoc = self.lookUpUIElementById.ncReferenceDoc.forceRequired ? "T" : "F";
        self.ncType.forceNcSummary = self.lookUpUIElementById.ncSummary.forceRequired ? "T" : "F";
        self.ncType.snValidate = self.lookUpUIElementById.ncSupplier.validationType;
        self.ncType.lockSupplierFld = self.lookUpUIElementById.ncSupplier.isLocked ? "T" : "F";
        self.ncType.supplierPartValidate = self.lookUpUIElementById.ncSupPn.validationType;
        self.ncType.lockOperFld = self.lookUpUIElementById.operationCode.isLocked ? "T" : "F";
        self.ncType.operValidate = self.lookUpUIElementById.operationCode.validationType;
        self.ncType.partFamilyValidate = self.lookUpUIElementById.partFamily.validationType;
        self.ncType.lockPartFam = self.lookUpUIElementById.partFamily.isLocked ? "T" : "F";
        self.ncType.plannerValidate = self.lookUpUIElementById.planner.validationType;
        self.ncType.lockPlannerFld = self.lookUpUIElementById.planner.isLocked ? "T" : "F";
        self.ncType.processValidate = self.lookUpUIElementById.processCode.validationType;
        self.ncType.lockProcessFld = self.lookUpUIElementById.processCode.isLocked ? "T" : "F";
        self.ncType.lockProdGroup = self.lookUpUIElementById.productGroup.isLocked ? "T" : "F";
        self.ncType.productGroupValidate = self.lookUpUIElementById.productGroup.validationType;
        self.ncType.lockProdSubgroup = self.lookUpUIElementById.productSubgroup.isLocked ? "T" : "F";
        self.ncType.productSubgroupValidate = self.lookUpUIElementById.productSubgroup.validationType;
        self.ncType.salesOrdLineNumValidate = self.lookUpUIElementById.salesOrderLineNumber.validationType;
        self.ncType.salesOrdNumValidate = self.lookUpUIElementById.salesOrderNumber.validationType;
        self.ncType.lockStepOrder = self.lookUpUIElementById.stepOrder.isLocked ? "T" : "F";
        self.ncType.stepOrderValidate = self.lookUpUIElementById.stepOrder.validationType;
        self.ncType.requireStepOrder = self.lookUpUIElementById.stepOrder.forceRequired ? "T" : "F";
        self.ncType.lockSubstepOrder = self.lookUpUIElementById.stepOrderSub.isLocked ? "T" : "F";
        self.ncType.stepOrderSubValidate = self.lookUpUIElementById.stepOrderSub.validationType;
        self.ncType.requireStepOrderSub = self.lookUpUIElementById.stepOrderSub.forceRequired ? "T" : "F";
        self.ncType.unitOfMeasureValidate = self.lookUpUIElementById.unitOfMeasure.validationType;
        self.ncType.wcValidate = self.lookUpUIElementById.workCenter.validationType;
        self.ncType.lockWorkCntrFld = self.lookUpUIElementById.workCenter.isLocked ? "T" : "F";
        self.ncType.workSupervisorValidate = self.lookUpUIElementById.workSupervisor.validationType;
        self.ncType.lockWorkSupervisorFld = self.lookUpUIElementById.workSupervisor.isLocked ? "T" : "F";
        self.ncType.woValidate = self.lookUpUIElementById.workOrder.validationType;
        self.ncType.lockSiteCode = self.lookUpUIElementById.siteCode.isLocked ? "T" : "F";
        self.ncType.siteCodeValidate = self.lookUpUIElementById.siteCode.validationType;
        self.ncType.failureChainValidate = self.lookUpUIElementById.ncFailChain.validationType;
        self.ncType.poNumberValidate = self.lookUpUIElementById.ncPo.validationType;
        self.ncType.ownerValidate = self.lookUpUIElementById.owner.validationType;
        self.ncType.lockPoFld = self.lookUpUIElementById.ncPo.isLocked ? "T" : "F";
        self.ncType.lockPoLineFld = self.lookUpUIElementById.ncLn.isLocked ? "T" : "F";
        self.ncType.pnValidate = self.lookUpUIElementById.ncPn.validationType;
        self.ncType.lockPnFldGen = self.lookUpUIElementById.ncPn.isLocked ? "T" : "F";
        self.ncType.lockPnRevFldGen = self.lookUpUIElementById.ncPnRev.isLocked ? "T" : "F";
        self.ncType.forcePartRevision = self.lookUpUIElementById.ncPnRev.forceRequired ? "T" : "F";
        self.ncType.gageValidate = self.lookUpUIElementById.ncToolNum.validationType;
        self.ncType.lockGageCode = self.lookUpUIElementById.ncToolNum.isLocked ? "T" : "F";
        self.ncType.lockNcReleaseNum = self.lookUpUIElementById.releaseNum.isLocked ? "T" : "F";
        self.nctypesetupdomain.createNewDisable = true;
        self.nctypesetupdomain.deleteDisable = true;
        self.nctypesetupdomain.saveDataDisable = false;
        if (self.ncType.poNumberValidate === 'V') {
            self.lookUpUIElementById.ncPo.isRequired = true;
            self.lookUpUIElementById.ncLn.isRequired = true;
            self.lookUpUIElementById.releaseNum.isRequired = true;
        } else {
            self.lookUpUIElementById.ncPo.isRequired = false;
            self.lookUpUIElementById.ncLn.isRequired = false;
            self.lookUpUIElementById.releaseNum.isRequired = false;
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.partView, this.NCDrawerView, this.popupView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.partView, this.NCDrawerView, this.popupView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateNcType);
    }

    assignViewDataSources(criticalView, quantityView, standardView, partView, NCDrawerView, popupView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView);
        this.assignUILayoutDataSources(quantityView);
        this.assignUILayoutDataSources(partView);
        this.assignUILayoutDataSources(NCDrawerView);
        this.assignUILayoutDataSources(popupView);
    }

    dataModified() {
        if (this.ncRecord.ncsn && !this.dataLoading) {
            this.domain.isNcUpdating = true;
            if (this.ncRecord && !this.ncRecord.ncWhoResp) {
                this.ncRecord.ncWhoResp = this.userData.loginId;
            }
            //Lock the record
            if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                super.lockNc(this.ncRecord.ncsn);
            }
        }
        if (this.ncRecord.ncLotQty && this.ncRecord.ncLotQty == 1) {
            this.ncRecord.ncQtyNc = this.ncRecord.ncLotQty;
        } else if (this.ncRecord.ncRecNum && this.ncRecord.ncRecNum == 1) {
            this.ncRecord.ncQtyNc = this.ncRecord.ncRecNum;
        }
    }

    receiverModified() {
        this.loadPartNumberDetails(this.ncRecord.ncPn);
        this.dataModified();
    }

    workOrderModified() {
        if (!this.dataLoading && !this.getIsStatusViewOnly()) {
            if (this.ncRecord.workOrder && this.ncRecord.modLinkFrom != "IP") {
                let params = {
                    "workOrder":    this.ncRecord.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.ncIdentificationService.getWorkOrder(params).then(data => {
                    if (data.message) {
                        //Do not display message otherwise it will bother the user while typing the workorder manually
                        // this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        // angular.element('#warningMessNcIdent').modal('show');
                    } else if (data.workOrder) {
                        let workOrder = data.workOrder;
                        this.workOrder = workOrder;
                        this.ncRecord.ncLotQty = null;
                        this.checkNcQuantity();
                        this.dataLoading = true;
                        this.populateWorkOrderFields(workOrder);
                        this.ncRecord.ncPn = workOrder.partNumber;
                        setTimeout(() => {
                            this.dataLoading = false;
                            this.dataModified();
                        }, 600);
                        this.loadPartNumberDetails(workOrder.partNumber);
                        this.dataService.changeWorkOrderStatusToWIPIfRel(params).then(response => {
                            if (!response.message) {
                                if (this.workOrder.workOrderStatus == 'REL') {
                                    this.workOrder.workOrderStatus = 'WIP';
                                }
                            }
                        });
                    }
                });
            }
        }
    }

    populateWorkOrderFields(woData) {
        this.ncRecord.workOrder = woData.workOrder;
        this.ncRecord.ncPn = woData.partNumber;
        this.ncRecord.ncProject = woData.project;
        this.ncRecord.ncPnRev = woData.partRevision;
        this.ncRecord.planner = woData.planner;
        this.ncRecord.productGroup = woData.productGroup;
        this.ncRecord.productSubgroup = woData.productSubgroup;
        this.ncRecord.fracasIdentifier = woData.fracasIdentifier;
        this.ncRecord.warehouse = woData.warehouse;
        this.ncRecord.ncFactoryCode = woData.factoryCode;
        this.ncRecord.ncContract = woData.contract;
        this.ncRecord.ncPnCost = woData.partStdCost;
        this.ncRecord.lotCode = woData.lotCode;
        this.ncRecord.dueDate = (woData.schCompleteDate ? this.frmtDateToDate(woData.schCompleteDate) : null);
    }

    loadPartNumberDetails(partNumber, modLink) {
        if (partNumber) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    this.partInfoFromItemMaster(data.data.itemMaster, modLink);
                }
            });
        }
    }

    getGtMasterRecord(ncToolNum) {
        let params = {
            "toolNum":      ncToolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getGTMasterRecord(params).then(data => {
            if (data.data) {
                this.ncRecord.ncToolDesc = data.data.toolNumDesc;
            }
        });
    }

    getItemMaster(partNumber) {
        if (partNumber) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            return this.dataService.getItemMaster(params).then(data => data.data.itemMaster);
        } else {
            return this.$q.resolve(null);
        }
    }

    checkNcQuantity() {
        if (this.workOrder && this.workOrder.orderQty > 0) {
            if (!this.ncRecord.ncLotQty) {
                // default to WO orderQty if not already filled
                this.ncRecord.ncLotQty = this.workOrder.orderQty;
            }
            if (this.ncRecord.ncLotQty == 1) {
                this.ncRecord.ncQtyNc = this.ncRecord.ncLotQty;
            }
            if (this.ncRecord.ncRecNum == 1) {
                this.ncRecord.ncQtyNc = this.ncRecord.ncRecNum;
            }
            // keep from being bigger than WO OrderQty
            if (this.ncRecord.ncLotQty && this.ncRecord.ncLotQty > this.workOrder.orderQty) {
                this.ncRecord.ncLotQty = this.workOrder.orderQty;
            }
            if (this.ncRecord.ncQtyInsp && this.ncRecord.ncQtyInsp > this.workOrder.orderQty) {
                this.ncRecord.ncQtyInsp = this.workOrder.orderQty;
            }
            if (this.ncRecord.ncQtyNc && this.ncRecord.ncQtyNc > this.workOrder.orderQty) {
                this.ncRecord.ncQtyNc = this.workOrder.orderQty;
            }
        }
    }

    nullIfNotPos(num) {
        if (isNaN(num) || num < 0) {
            return null;
        }
        return num;
    }

    positiveValue() {
        this.ncRecord.ncLotQty = this.nullIfNotPos(this.ncRecord.ncLotQty);
        this.ncRecord.ncQtyInsp = this.nullIfNotPos(this.ncRecord.ncQtyInsp);
        this.ncRecord.ncQtyNc = this.nullIfNotPos(this.ncRecord.ncQtyNc);
        this.checkNcQuantity();

        if (this.ncRecord.ncQtyNc && this.ncRecord.ncPnCost) {
            this.ncRecord.partExtendedCost = this.roundDecimal(this.ncRecord.ncPnCost * this.ncRecord.ncQtyNc);
        }
    }

    poModified() {
        if (this.ncRecord.ncPo == "") {
            this.ncRecord.ncPn = "";
            this.ncRecord.ncSummary = "";
            //this.ncRecord.ncRecNum = "";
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
        }
        this.dataModified();
    }

    defaultUiFields() {
        this.NCDrawerView = [
            {
                "id":                      "ncProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "ncRecord",
                "bindValue":               "ncProjectDesc",
                "ngChangeEventName":       "dataModified",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            },
        ];
        this.popupView = [

        ];
        this.criticalView = [ {
            "id":                      "ncSummary",
            "elementType":             "textareaForTextSummary",
            "displayLabelID":          "NC_SUMMARY",
            "isVisible":               true,
            "isReadOnly":              false,
            "isRequired":              true,
            "drawRedBorder":           false,
            "dataSourceName":          "ncRecord",
            "maxlength":               255,
            "bindValue":               "ncSummary",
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
            "id":                      "workOrder",
            "elementType":             "searchableinputwithaddbutton",
            "displayLabelID":          "WORK_ORDER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "workOrder",
            "ngClickEventName":        "openWorkOrderFindForm",
            "ngClickEvent2Name":       "openAssociatedWorkOrdersForm",
            "ngBlurEventName":         "workOrderModified",
            "ngChangeEventName":       "dataModified",
            "maxlength":               50,
            "isAddButtonEnable":       false,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "WORK_ORDER"
        },
        {
            "id":                      "ncRecNum",
            "elementType":             "searchableinputwithaddbutton",
            "displayLabelID":          "RECEIVER_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncRecNum",
            "ngChangeEventName":       "receiverModified",
            "ngBlurEventName":         "lookUpReceiver",
            "ngClickEventName":        "openNcReceiverFindForm",
            "ngClickEvent2Name":       "openAssociatedReceiverModal",
            "maxlength":               50,
            "isAddButtonEnable":       false,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "RECEIVER_NUMBER"
        },
        {
            "id":                      "ncPo",
            "elementType":             "searchableinput",
            "displayLabelID":          "PO_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncPo",
            "cssClass":                'uppercase',
            "ngChangeEventName":       "poModified",
            "ngBlurEventName":         "lookUpPODetails",
            "ngClickEventName":        "insertPoNumber",
            "maxlength":               20,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PO_NUMBER"
        },
        {
            "id":                      "ncLn",
            "elementType":             "number",
            "displayLabelID":          "PO_LINE_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncLn",
            "ngBlurEventName":         "lookUpPODetails",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PO_LINE_NUMBER",
            "integerLen":              10,
            "floatLen":                0
        },
        {
            "id":                      "releaseNum",
            "elementType":             "number",
            "displayLabelID":          "RELEASE_NUM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "releaseNum",
            "ngBlurEventName":         "lookUpPODetails",
            "ngChangeEventName":       "dataModified",
            "minimum":                 0,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "RELEASE_NUMBER",
            "integerLen":              10,
            "floatLen":                0
        },
        {
            "id":                      "ncSupplier",
            "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
            "displayLabelID":          "SUPPLIER",
            "isRequired":              false,
            "isVisible":               true,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncSupplier",
            "dropdownselection":       "supplierList",
            "ngChangeEventName":       "supplierEditUpdated",
            "ngClickEventName":        "openNcSupplierFindForm",
            "maxlength":               30,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "isDrilldown":             true,
            "drilldownClickEventName": "supplierDrillDownOpen",
            "helpdoc_key":             "SUPPLIER"
        },
        {
            "id":                      "siteCode",
            "elementType":             "dropdown",
            "displayLabelID":          "SITE_CODE",
            "isVisible":               true,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "siteCode",
            "dropdownselection":       "siteCodeList",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "SITE_CODE"
        },
        {
            "id":                      "workSupervisor",
            "elementType":             "searchableinput",
            "displayLabelID":          "WORK_SUPERVISOR",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "workSupervisor",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openLoginIdFindForm",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownSupervisor",
            "maxlength":               8,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "WORK_SUPERVISOR"
        },
        {
            "id":                      "ncSupPn",
            "elementType":             "searchableinput",
            "displayLabelID":          "SUPPLIER_PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncSupPn",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openSupPartFindForm",
            "maxlength":               50,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SUPPLIER_PART_NUMBER"
        },
        {
            "id":                      "mfgPartNumber",
            "elementType":             "searchableinput",
            "displayLabelID":          "MFG_PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "ncRecord",
            "bindValue":               "mfgPartNumber",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openMfgPartFindForm",
            "maxlength":               50,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MFG_PART_NUMBER"
        },
        {
            "id":                      "operationCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "OPERATION_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "operationCode",
            "ngClickEventName":        "openOperationFindForm",
            "ngChangeEventName":       "dataModified",
            "ngBlurEventName":         "operationCodeBlurred",
            "maxlength":               15,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "OPERATION_CODE"
        },
        {
            "id":                      "stepOrder",
            "elementType":             "numbersearchable",
            "displayLabelID":          "STEP_ORDER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "stepOrder",
            "ngClickEventName":        "openStepOrderFindForm",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "STEP_ORDER_SUB_STEP_ORDER",
            "maxlength":               10
        },
        {
            "id":                      "stepOrderSub",
            "elementType":             "numbersearchable",
            "displayLabelID":          "SUB_STEP_ORDER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "stepOrderSub",
            "ngClickEventName":        "openStepOrderFindForm",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "STEP_ORDER_SUB_STEP_ORDER",
            "maxlength":               10
        },
        {
            "id":                      "workCenter",
            "elementType":             "searchableinput",
            "displayLabelID":          "WORK_CENTER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "workCenter",
            "ngChangeEventName":       "changeWorkCenter",
            "ngClickEventName":        "openWorkCenterFindForm",
            "maxlength":               30,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "WORK_CENTER"
        },
        {
            "id":                "workCenterDesc",
            "elementType":       "input",
            "displayLabelID":    "WORK_CENTER_DESCRIPTION",
            "isVisible":         true,
            "drawRedBorder":     false,
            "isReadOnly":        true,
            "dataSourceName":    "ncRecord",
            "bindValue":         "workCenterDesc",
            "ngChangeEventName": "dataModified",
            "helpdoc_key":       "WORK_CENTER"
        },
        {
            "id":                      "ncInspector",
            "elementType":             "input",
            "displayLabelID":          "AUTHOR",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncInspector",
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
            "id":                      "ncDateCreat",
            "elementType":             "tipDate",
            "displayLabelID":          "DATE_CREATED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncDateCreat",
            "max":                     "9999-12-31",
            "min":                     "1900-01-01",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DATE_CREATED"
        },
        {
            "id":                      "dueDate",
            "elementType":             "tipDate",
            "displayLabelID":          "DATE_DUE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              this.isDueDateReadOnly(),
            "dataSourceName":          "ncRecord",
            "bindValue":               "dueDate",
            "max":                     "9999-12-31",
            "min":                     "1900-01-01",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DATE_DUE"
        },
        {
            "id":                      "ncDocumentPriority",
            "elementType":             "dropdown",
            "displayLabelID":          "PRIORITY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncDocumentPriority",
            "dropdownselection":       "docPriorityList",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PRIORITY"
        },
        ];
        this.quantityView = [ {
            "id":                      "ncLotQty",
            "elementType":             "number",
            "displayLabelID":          "LOT_QTY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncLotQty",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "numMinValue":             0,
            "ngBlurEventName":         "positiveValue",
            "helpdoc_key":             "LOT_QUANTITY",
            "integerLen":              10,
            "floatLen":                4
        },
        {
            "id":                      "ncQtyInsp",
            "elementType":             "number",
            "displayLabelID":          "INSPECTED_QTY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncQtyInsp",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "numMinValue":             0,
            "ngBlurEventName":         "positiveValue",
            "helpdoc_key":             "INSPECTION_QUANTITY",
            "integerLen":              10,
            "floatLen":                4
        },
        {
            "id":                      "ncQtyNc",
            "elementType":             "number",
            "displayLabelID":          "NONCONFORMING_QTY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncQtyNc",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "numMinValue":             0,
            "ngBlurEventName":         "positiveValue",
            "helpdoc_key":             "QUANTITY_NONCONFORMING",
            "integerLen":              10,
            "floatLen":                4
        },
        {
            "id":                      "ncPnCost",
            "elementType":             "number",
            "displayLabelID":          "PART_STANDARD_COST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,  // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncPnCost",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_STANDARD_COST"
        },
        {
            "id":                      "partExtendedCost",
            "elementType":             "number",
            "displayLabelID":          "PART_EXTENDED_COST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,  // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "partExtendedCost",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "EXTENDED_COST"
        }

        ];
        this.partView = [ {
            "id":                      "ncPn",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncPn",
            "ngClickEventName":        "insertPartNumber",
            "ngBlurEventName":         "findPartNumberDetails",
            "ngChangeEventName":       "dataModified",
            "maxlength":               50,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "isDrilldown":             true,
            "drilldownClickEventName": "partNumberDrillDownOpen",
            "helpdoc_key":             "PART_NUMBER"
        },
        {
            "id":             "ncPnDesc",
            "elementType":    "input",
            "displayLabelID": "PART_DESCRIPTION",
            "isVisible":      true,
            "drawRedBorder":  false,
            "isReadOnly":     true, // never editable
            "dataSourceName": "ncRecord",
            "bindValue":      "ncPnDesc",
            "helpdoc_key":    "PART_DESCRIPTION"
        },
        {
            "id":                      "ncPnRev",
            "elementType":             "input",
            "displayLabelID":          "PART_REVISION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncPnRev",
            "ngChangeEventName":       "dataModified",
            "maxlength":               20,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_REVISION"
        },
        {
            "id":                      "ncCommodity",
            "elementType":             "searchableinput",
            "displayLabelID":          "COMMODITY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncCommodity",
            "maxlength":               81,
            "ngClickEventName":        "commodityFindForm",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "COMMODITY_CODE"
        },
        {
            "id":                      "ncModelNumber",
            "elementType":             "searchableinput",
            "displayLabelID":          "NC_MODEL_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncModelNumber",
            "maxlength":               50,
            "ngClickEventName":        "modelNumberFindForm",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
        },
        {
            "id":                      "ncPartCriticality",
            "elementType":             "dropdownOper",
            "displayLabelID":          "PART_CRITICALITY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncPartCriticality",
            "dropdownselection":       "partCriticalityList",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PART_CRITICALITY"
        },
        {
            "id":                      "partFamily",
            "elementType":             "input",
            "displayLabelID":          "PART_FAMILY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "partFamily",
            "ngChangeEventName":       "dataModified",
            "maxlength":               50,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PART_FAMILY"
        },
        {
            "id":                      "mslLevel",
            "elementType":             "input",
            "displayLabelID":          "MOISTURE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "mslLevel",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MOISTURE_SENSITIVITY_LVL"
        },
        {
            "id":                      "unitOfMeasure",
            "elementType":             "input",
            "displayLabelID":          "UNIT_OF_MEASURE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "unitOfMeasure",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "UNIT_OF_MEASURE"
        },
        {
            "id":                      "productGroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "productGroup",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openProductGroupFindForm",
            "maxlength":               16,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PRODUCT_GROUP"
        },
        {
            "id":                      "productSubgroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_SUB_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "productSubgroup",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openProductSubGroupFindForm",
            "maxlength":               10,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PRODUCT_SUB_GROUP"
        },
        {
            "id":                      "ncEndItemSn",
            "elementType":             "input",
            "displayLabelID":          "END_ITEM_SN",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncEndItemSn",
            "ngChangeEventName":       "dataModified",
            "maxlength":               40,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "ENDING_SERIAL_NUMBER"
        },
        ];
        this.standardView = [ {
            "id":                      "ncBuyer",
            "elementType":             "input",
            "displayLabelID":          "BUYER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncBuyer",
            "ngChangeEventName":       "dataModified",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownBuyer",
            "maxlength":               12,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "BUYER"
        },
        {
            "id":                      "planner",
            "elementType":             "input",
            "displayLabelID":          "PLANNER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "planner",
            "ngChangeEventName":       "dataModified",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownPlanner",
            "maxlength":               12,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PLANNER"
        },
        {
            "id":                      "customerNumber",
            "elementType":             "searchableinput",
            "displayLabelID":          "CUSTOMER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "customerNumber",
            "ngClickEventName":        "openCustomerFindForm",
            "ngChangeEventName":       "dataModified",
            "maxlength":               30,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "CUSTOMER"
        },
        {
            "id":                      "customerNcnumber",
            "elementType":             "input",
            "displayLabelID":          "CUSTOMER_NC_NUM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "customerNcnumber",
            "ngChangeEventName":       "dataModified",
            "maxlength":               40,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "CUSTOMER_NUM"
        },
        {
            "id":                      "ncDrawNum",
            "elementType":             "input",
            "displayLabelID":          "DRAWING_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncDrawNum",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": true,
            "maxlength":               30,
            "helpdoc_key":             "DRAWING_NUMBER"
        },
        {
            "id":                      "ncDrawRev",
            "elementType":             "input",
            "displayLabelID":          "DRAWING_REVISION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncDrawRev",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "maxlength":               10,
            "helpdoc_key":             "DRAWING_REVISION"
        },
        {
            "id":                      "ncReferenceDoc",
            "elementType":             "input",
            "displayLabelID":          "REFERENCE_DOCUMENT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "maxlength":               15,
            "bindValue":               "ncReferenceDoc",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   true,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "REFERENCE_DOCUMENT"
        },
        {
            "id":                      "manufacturer",
            "elementType":             "searchableinput",
            "displayLabelID":          "MANUFACTURER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "manufacturer",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openManufacturerFindForm",
            "maxlength":               25,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "MANUFACTURER"
        },
        {
            "id":                      "ncContract",
            "elementType":             "searchableinput",
            "displayLabelID":          "CONTRACT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncContract",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openContractFindForm",
            "maxlength":               130,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "CONTRACT"
        },
        {
            "id":                      "ncProject",
            "elementType":             "searchableinput",
            "displayLabelID":          "PROJECT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncProject",
            "ngChangeEventName":       "dataModified",
            "ngBlurEventName":         "lookUpProject",
            "ngClickEventName":        "openProjectFindForm",
            "maxlength":               50,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PROJECT_NUMBER"
        },
        {
            "id":                      "ncPriority",
            "elementType":             "input",
            "displayLabelID":          "PRIORITY_RATING",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncPriority",
            "ngChangeEventName":       "dataModified",
            "maxlength":               30,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PRIORITY_RATING"
        },
        {
            "id":                      "salesOrderNumber",
            "elementType":             "input",
            "displayLabelID":          "SALES_ORDER_NUM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "salesOrderNumber",
            "ngChangeEventName":       "dataModified",
            "maxlength":               20,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SALES_ORDER_NUMBER"
        },
        {
            "id":                      "salesOrderLineNumber",
            "elementType":             "input",
            "displayLabelID":          "SALES_ORDER_LINE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "salesOrderLineNumber",
            "ngChangeEventName":       "dataModified",
            "maxlength":               10,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SALES_ORDER_LINE_ITEM"
        },
        {
            "id":                      "processCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "PROCESS_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "processCode",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openProcessCodeFindForm",
            "maxlength":               20,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     this.ncType.activateDispositionManager === 'F',
            "isNullIconVisible":       this.ncType.activateDispositionManager === 'F',
            "isValidationIconVisible": this.ncType.activateDispositionManager === 'F',
            "helpdoc_key":             "PROCESS_CODE"
        },
        {
            "id":                      "fracasIdentifier",
            "elementType":             "dropdown",
            "displayLabelID":          "FRACAS_IDENTIFIER",
            "isVisible":               this.ncPwAdmin.allowFracasReporting == 'T',
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "fracasIdentifier",
            "dropdownselection":       "fracasIdentifierList",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "FRACAS_IDENTIFIER"
        },
        {
            "id":                      "ncProgramcode",
            "elementType":             "searchableinput",
            "displayLabelID":          "PROGRAM_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncProgramcode",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openProgramFindForm",
            "maxlength":               20,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PROGRAM_CODE"
        },
        {
            "id":                      "ncLocation",
            "elementType":             "searchableinput",
            "displayLabelID":          "LOCATION_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncLocation",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openLocationFindForm",
            "maxlength":               60,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "LOCATION_CODE"
        },
        {
            "id":                      "ncFactoryCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "FACTORY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncFactoryCode",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openFactoryFindForm",
            "maxlength":               10,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "FACTORY_CODE"
        },
        {
            "id":                      "ncToolNum",
            "elementType":             "searchableinput",
            "displayLabelID":          "TOOL_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncToolNum",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openToolNumberFindForm",
            "maxlength":               32,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "TOOL_NUMBER"
        },
        {
            "id":             "ncToolDesc",
            "elementType":    "input",
            "displayLabelID": "ASSET_DESCRIPTION",
            "isVisible":      true,
            "drawRedBorder":  false,
            "isReadOnly":     true, // never editable
            "dataSourceName": "ncRecord",
            "bindValue":      "ncToolDesc"
        },
        {
            "id":                      "gtCommRefNum",
            "elementType":             "input",
            "displayLabelID":          "PROCEDURE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "ncRecord",
            "bindValue":               "gtCommRefNum",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "PROCEDURE_CODE"
        },
        {
            "id":                      "binLocationCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "BIN_LOC_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "binLocationCode",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openBinLocationFindForm",
            "maxlength":               60,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "helpdoc_key":             "BIN_LOCATION_CODE"
        },
        {
            "id":                      "ncFailChain",
            "elementType":             "input",
            "displayLabelID":          "FAIL_CHAIN",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "ncRecord",
            "bindValue":               "ncFailChain",
            "ngChangeEventName":       "dataModified",
            "maxlength":               7,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "FAILURE_CHAIN"
        },
        {
            "id":                "ncFailChainLvl",
            "elementType":       "number",
            "displayLabelID":    "FAIL_CHAIN_LEVEL",
            "isVisible":         true,
            "drawRedBorder":     false,
            "isReadOnly":        true,
            "dataSourceName":    "ncRecord",
            "bindValue":         "ncFailChainLvl",
            "ngChangeEventName": "dataModified",
            "helpdoc_key":       "NC_FAILURE_CHAIN_LVL",
            "integerLen":        10,
            "floatLen":          0
        },
        {
            "id":                      "modLinkFrom",
            "elementType":             "input",
            "displayLabelID":          "MODULE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "modLinkFrom",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MODULE"
        },
        {
            "id":                      "modLinkSn",
            "elementType":             "input",
            "displayLabelID":          "SEQUENCE_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "modLinkSn",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "externalLinkEventName":   "navigateToChildNc",
            "helpdoc_key":             "SEQUENCE_NUMBER"
        },
        {
            "id":                      "dmDocRev",
            "elementType":             "input",
            "displayLabelID":          "DM_DOC_REV",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "dmDocRev",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "REVISION"
        },
        {
            "id":                      "originatingWorkOrder",
            "elementType":             "input",
            "displayLabelID":          "ORIGINATING_WORK_ORDER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "originatingWorkOrder",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "ORIGINATING_WORK_ORDER"
        },
        {
            "id":                      "splitFromNc",
            "elementType":             "input",
            "displayLabelID":          "SPLIT_FROM_NC_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true, // never editable
            "dataSourceName":          "ncRecord",
            "bindValue":               "splitFromNc",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SPLIT_FROM_NC_NUMBER"
        },
        {
            "id":                "lotNumber",
            "elementType":       "input",
            "displayLabelID":    "LOT_CODE",
            "isVisible":         true,
            "drawRedBorder":     false,
            "isReadOnly":        false,
            "dataSourceName":    "ncRecord",
            "bindValue":         "lotNumber",
            "ngChangeEventName": "dataModified",
            "maxlength":         50,
            "helpdoc_key":       "LOT_CODE"
        },
        {
            "id":                      "owner",
            "elementType":             "lowercasesearchableinput",
            "displayLabelID":          "OWNER",
            "isVisible":               true,
            "isReadOnly":              this.isFieldReadOnly('editOwnerWoReverse'),
            "dataSourceName":          "ncRecord",
            "bindValue":               "owner",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openOwnerFindForm",
            "isDrilldown":             true,
            "maxlength":               8,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     true,
            "isNullIconVisible":       true,
            "isValidationIconVisible": true,
            "drilldownClickEventName": "drillDownOwner",
            "helpdoc_key":             "OWNER"
        }
        ];

        if (this.isFromNcUIConfig && this.nctypesetupdomain) {
            [ ...this.criticalView,
                ...this.quantityView,
                ...this.partView,
                ...this.standardView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "nctypesetupdomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadNcIdentificationData() {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the NC information to the UI: Fields, grids and the NC Objective attachment bar. */
    bindDataToScreen() {
        this.ncRecord = this.ncData.ncRecord ? this.ncData.ncRecord : this.ncRecord;
        this.populateCodes();
        // getDefaultContacts
        if (this.userData.restrictSupplier) {
            this.ncRecord.businessUnit = this.userData.businessUnit;
            this.getDefaultContacts();
        }
        if (this.domain.isNcCreating || this.dataService.childNcCreating) {
            this.ncRecord.ncInspector = this.userData.loginId;
            this.dataService.getCurrentDBTime().then(result => {
                this.ncRecord.ncDateCreat = result.data.currentDate;
            });
            if (this.userData.restrictCustomer) {
                this.ncRecord.customerNumber = this.userData.restrictCustomer;
            }
            this.ncRecord.ncStatus = 'NEW';
        }

        if (this.ncRecord.ncToolNum) {
            this.getGtMasterRecord(this.ncRecord.ncToolNum);
        }
        this.formatDate();
        this.loadUILayout();
        if (this.ncType.lockPoFld == 'F' && this.domain.isNcCreating == true) {
            this.ncRecord.releaseNum = 0;
        }
        this.serialTracebilityBtn();
        this.isWorkflowEnabled = (this.ncType.enableNcHold == "T" || this.ncType.activateOutboundWorkflow == "T") ? true : false;
        this.isWorkflowReadOnly = !(this.isWorkflowEnabled && this.ncRecord.ncStatus == "WD" && this.domain.userHasEditAccess && this.domain.relatedNcTypeAllowsEdit);
    }

    serialTracebilityBtn() {
        if (this.domain && this.domain.ncData && this.domain.ncData.ncStatus == "NEW") {
            if ( this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncLotControlled == "T" && this.domain.ncData.ncRecord.ncSerials == "T" ) {
                this.disTraceability = false;
                this.disSerial = false;
                this.isTraceBySerial = true;
                this.isTraceByLotDateHeat = true;
            } else if ( this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncSerials == "T" ) {
                this.disSerial = false;
                this.disTraceability = true;
                this.isTraceBySerial = true;
            } else if ( this.domain.ncData.ncRecord && this.domain.ncData.ncRecord.ncLotControlled == "T" ) {
                this.disTraceability = false;
                this.disSerial = true;
                this.isTraceByLotDateHeat = true;
            } else {
                this.disTraceability = true;
                this.disSerial = true;
            }
            this.disTraceability = false;
        } else {
            this.disTraceability = true;
            this.disSerial = true;
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.ncRecord.ncDateCreat = this.ncRecord.ncDateCreat ? this.frmtDateToDate(this.ncRecord.ncDateCreat) : null;
        this.ncRecord.dueDate = this.ncRecord.dueDate ? this.frmtDateToDate(this.ncRecord.dueDate) : null;
    }

    populateCodes(lookUpArrayIsReady) {
        this.ncRecord.supplierList = [];
        if (this.userData.suppliers) {
            for (var i = 0; i < this.userData.suppliers.length; i++) {
                this.ncRecord.supplierList.push(this.userData.suppliers[i]);
            }
            if (lookUpArrayIsReady) {
                //Auto select the supplier if there is only one to select and then lock the field
                if (this.ncRecord.supplierList.length == 1 && !this.ncRecord.ncSupplier) {
                    this.ncRecord.ncSupplier = this.ncRecord.supplierList[0];
                    this.lookUpUIElementById.ncSupplier.isReadOnly = true;
                } else if (!this.ncRecord.ncSupplier) {
                    //Auto select default supplier if there is multiple available in list
                    if (this.ncRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1) {
                        this.ncRecord.ncSupplier = this.userData.restrictSupplier;
                    }
                }
            }
        }
        this.ncRecord.supplierList.sort();
        this.ncRecord.docPriorityList = [ "", "1", "2", "3", "4", "5", "6", "7", "8", "9" ];

        let self = this;
        if (this.ncType.validateFracasIdentifier != 'V') {
            this.ncRecord.fracasIdentifierList = [ "" ];
        } else {
            this.ncRecord.fracasIdentifierList = [];
        }

        this.ncRecord.partCriticalityList = this.partCriticalityList;

        if (!super.objectIsEmpty(this.ncData)) {
            if (this.ncData.gfracasIdentifierList) {
                this.ncData.gfracasIdentifierList.forEach(function (code) {
                    self.ncRecord.fracasIdentifierList.push(code.fracasIdentifier);
                });
                self.ncRecord.fracasIdentifierList.sort();
            }
            // self.ncRecord.partCriticalityList = [];
            // if (this.ncData.gpartCriticalityList) {
            //     this.ncData.gpartCriticalityList.forEach(function (code) {
            //         let item = {
            //             "id": code.partCriticalityCode,
            //             "name": `${code.partCriticalityCode} - ${code.partCriticalityDesc}`
            //         };
            //         self.ncRecord.partCriticalityList.push(item);
            //     });
            // }
        } else {
            let params = {
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getFracasIdentifierList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessNcIdent').modal('show');
                } else {
                    self.ncRecord.fracasIdentifierList = [];
                    data.data.fracasIdentifierStringList.forEach(function (code) {
                        self.ncRecord.fracasIdentifierList.push(code);
                    });
                }
            });
        }
        this.updateSiteCode(lookUpArrayIsReady);
    }

    getCurrentDate() {
        let currentDate = new Date();
        return currentDate;
    }

    lookUpPODetails() {
        if ((!this.domain.isNcCreating && !this.domain.isNcUpdating)) {
            return;
        }
        if (this.ncRecord.ncPo && this.ncRecord.ncLn != null && this.ncRecord.releaseNum != null) {
            this.loadPOAndAssociatedDetails([ "V", "N", "L" ].includes(this.ncType.poNumberValidate));
            this.loadPartNumberDetails(this.ncRecord.ncPn);
        } else {
            this.ncRecord.ncSupplier = "";
            this.ncRecord.siteCode = "";
            this.clearPatNumberAndRelatedFields();
        }
    }

    lookUpPO() {
        this.isPoValid = true;
        console.log('poFindFormOkClick');

        if (this.ncRecord && this.ncRecord.ncPo && this.ncRecord.ncLn && (this.ncRecord.releaseNum || this.ncRecord.releaseNum == 0)) {
            this.loadPOAndAssociatedDetails([ "V", "N", "L" ].includes(this.ncType.poNumberValidate));
        }
    }

    clearPatNumberAndRelatedFields() {
        this.ncRecord.ncPn = "";
        this.ncRecord.ncPnDesc = "";
        this.ncRecord.mfgPartNumber = "";
        this.ncRecord.ncCommodity = "";
        this.ncRecord.ncPnRev = "";
        this.ncRecord.mslLevel = "";
        this.ncRecord.ncBuyer = "";
        this.ncRecord.ncModelNumber = "";
        this.ncRecord.ncPartCriticality = "";
        this.ncRecord.unitOfMeasure = "";
    }

    loadPOAndAssociatedDetails(shouldDisplayValidation) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "poNumber":     (this.ncRecord.ncPo).toUpperCase(),
            "poLine":       this.ncRecord.ncLn,
            "releaseNum":   this.ncRecord.releaseNum
        };

        this.ncIdentificationService.validatePO(params)
            .then(data => {
                let message = data.message;
                if (message && shouldDisplayValidation) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                        angular.element('#warningMessNcIdent').modal('show');
                        this.poValidationFailure();
                    } else {
                        this.clearPatNumberAndRelatedFields();
                        if (this.ncType.poNumberValidate === 'L') {
                            this.warningMessage = this.vari[0][message] + " " + this.vari[0].WOULD_YOU_LIKE_TO_CONTINUE;
                            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        this.poValidationSuccess();
                                    } else {
                                        this.poValidationFailure();
                                        this.isPoValid = true;
                                    }
                                });
                        } else {
                            this.warningMessage = this.vari[0][message] + " " + this.vari[0].PLEASE_ENTER_CORRECT_INFO;
                            angular.element('#warningMessNcIdent').modal('show');
                            this.poValidationFailure();
                        }
                    }
                    // this.isSaveDisable = true
                } else {
                    this.poValidationSuccess(data);
                }
            });
    }

    poValidationFailure() {
        this.isPoValid = false;
        this.isTraceByNoneDisabled = false;
        this.isTraceByLotDateHeatDisabled = false;
        this.isTraceBySerialDisabled = false;
        this.isTraceByNone = true;
        this.isTraceByLotDateHeat = false;
        this.isTraceBySerial = false;
        // $("#releaseNum").focus();
        this.ncRecord.ncSupplier = "";
        this.ncRecord.siteCode = "";
        this.lookUpUIElementById.ncSupplier.isReadOnly = this.ncType.lockSupplierFld === 'T' ? true : false;
        this.lookUpUIElementById.siteCode.isReadOnly = this.lookUpUIElementById.ncSupplier.isReadOnly == true ? true : false;
    }

    poValidationSuccess(data) {
        // this.isSaveDisable = false;
        this.ncRecord.ncPn = data.partNumber;
        this.ncRecord.ncPnDesc = data.partDesc;
        this.ncRecord.mfgPartNumber = data.mfgPartNumber;
        this.ncRecord.ncCommodity = data.commRefNum;
        this.ncRecord.ncPnRev = data.partRevision;
        this.ncRecord.mslLevel = data.mslLevel;
        this.ncRecord.ncBuyer = data.partBuyer;
        this.ncRecord.ncModelNumber = data.modelNumber;
        this.ncRecord.ncPartCriticality = data.partCriticalityCode;

        this.setTraceabilityDisabled(data);

        this.ncRecord.ncSupplier = data.supplier;
        this.ncRecord.siteCode = data.siteCode;
        this.updateSiteCode();
        this.isPoValid = true;
    }

    setTraceabilityDisabled (data) {
        if (this.domain.ncTypeObject.invokeTraceControl == 'P') {
            this.isTraceByLotDateHeatDisabled = (data.traceByLotCode == "T" || data.traceByHeatCode == "T" || data.traceByDateCode == "T") ? true : false;
            this.isTraceBySerialDisabled = (data.traceBySerialNumber == "T") ? true : false;
            if (this.isTraceByLotDateHeatDisabled || this.isTraceBySerialDisabled) {
                this.isTraceByNoneDisabled = true;
            }
        } else {
            this.isTraceByLotDateHeatDisabled = false;
            this.isTraceBySerialDisabled = false;
            this.isTraceByNoneDisabled = false;
        }
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        //First save NC Type then use new revision of NC type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        // this.saveNcType().then(success => {
        // if (success) {
        this.domain.setNcType(this.nctypesetupdomain.ncType);
        this.domain.ncTypeObject = this.nctypesetupdomain.ncType;
        this.ncType = this.domain.ncData.ncTypeObject ? this.domain.ncData.ncTypeObject : this.domain.getNcType();
        this.updateRecordsToElementsRelation();
        let ncType = this.ncType.typeCode;
        let typeRev = this.ncType.typeRev;
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let quantityView = this.getViewWithoutDataSources(this.quantityView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let partView = this.getViewWithoutDataSources(this.partView);
        let NCDrawerView = this.getViewWithoutDataSources(this.NCDrawerView);
        let popupView = this.getViewWithoutDataSources(this.popupView);

        let uiLayout = { "criticalView": criticalView, "quantityView": quantityView, "standardView": standardView, "partView": partView, "adminDrawerView": NCDrawerView, "popupView": popupView };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     ncType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element('#warningMessNcIdent').modal('show');
            }
        });
        // }
        // });
    }

    loadTraceByLotGrid() {
        this.traceByLotGridData = this.workOrderLotInteg ? this.traceByLotGridData : [];
        if (this.isTraceBySerial || this.isTraceByLotDateHeat) {
            for (let i = 0; i < this.traceBySerialGridData.length; i++) {
                let element = {
                    "serialNumber": this.traceBySerialGridData[i].serialNumber,
                    "lotCode":      this.traceBySerialGridData[i].lotCode ? this.traceBySerialGridData[i].lotCode : null,
                    "dateCode":     this.traceBySerialGridData[i].dateCode ? this.traceBySerialGridData[i].dateCode : null,
                    "heatCode":     this.traceBySerialGridData[i].heatCode ? this.traceBySerialGridData[i].heatCode : null,
                    "quantity":     this.isTraceBySerial ? 1 : (this.isTraceByLotDateHeat ? this.traceBySerialGridData[i].quantity : 1),
                    "transactSn":   this.traceBySerialGridData[i].transactSn ? this.traceBySerialGridData[i].transactSn : 0
                };
                this.traceByLotGridData.push(element);
            }
        }
        this.traceByLotGridConfig = this.getTraceByLotGridConfig();
        let dataGrid = getGridInstance(this.traceByLotGridContainer);
        if (dataGrid != null) {
            dataGrid.columnOption("serialNumber", "visible", this.isTraceBySerial);
        }
    }

    lotTraceAdd() {
        //let dataGrid = getGridInstance(this.traceByLotGridContainer);
        if ((this.traceByLotGridData.length > 0 && this.traceByLotGridData[this.selectedRowIndex].quantity != null) || this.traceByLotGridData.length == 0) {
            this.traceByLotGridData.push({ "lotCode": null, "dateCode": null, "heatCode": null, "quantity": null });
            this.selectedRowIndex = this.traceByLotGridData.length - 1;
        }
    }

    lotTraceDelete() {
        let dataGrid = getGridInstance(this.traceByLotGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach(rowKeys, (row) => {
                $log.info('lotTraceDelete row', row);
                if (this.ncSerialCreateList && this.ncSerialCreateList.length > 0 && this.isTraceabilityUsed(row)) {
                    this.warningMessage = this.vari[0].TRACEABILITY_ALLOCATED_LETTER;
                    angular.element('#warningMessNcIdent').modal('show');
                } else {
                    let rIndex = gridGetRowIndexByKey(self.traceByLotGridContainer, row);
                    gridDeleteRow(self.traceByLotGridContainer, rIndex);
                }
            });
        }
        if (this.traceByLotGridData.length > 0) {
            this.selectedRowIndex = 0;
        }
    }

    // openWorkflowModal() {
    //     this.focusId = "";
    //     //set temp values for NC data for binding
    //     this.currentWorkflow.operationCode = this.ncRecord.operationCode;
    //     this.currentWorkflow.stepOrder = this.ncRecord.stepOrder;
    //     this.currentWorkflow.stepOrderSub = this.ncRecord.stepOrderSub;
    //     this.currentWorkflow.holdOperationCode = this.ncRecord.holdOperationCode;
    //     this.currentWorkflow.holdStepOrder = this.ncRecord.holdStepOrder;
    //     this.currentWorkflow.holdStepOrderSub = this.ncRecord.holdStepOrderSub;
    //     this.currentWorkflow.reworkOperationCode = this.ncRecord.reworkOperationCode;
    //     this.currentWorkflow.reworkStepOrder = this.ncRecord.reworkStepOrder;
    //     this.currentWorkflow.reworkStepOrderSub = this.ncRecord.reworkStepOrderSub;
    //     angular.element('#workflowModal').modal('show');
    // }

    // cancelWorkflow() {
    //     angular.element('#workflowModal').modal('hide');
    // }

    // workflowWarningClickOk() {
    //     angular.element('#workflowModal').modal('show');
    // }

    // saveWorkflow() {
    //     let params = {
    //         "businessUnit":        this.ncRecord.businessUnit,
    //         "workOrder":           this.ncRecord.workOrder,
    //         "holdOperationCode":   this.currentWorkflow.holdOperationCode,
    //         "holdStepOrder":       this.currentWorkflow.holdStepOrder,
    //         "holdStepOrderSub":    this.currentWorkflow.holdStepOrderSub,
    //         "reworkOperationCode": this.currentWorkflow.reworkOperationCode,
    //         "reworkStepOrder":     this.currentWorkflow.reworkStepOrder,
    //         "reworkStepOrderSub":  this.currentWorkflow.reworkStepOrderSub,
    //     };

    //     this.dataService.validateNcWorkFlow(params).then(data => {
    //         if (data.data.message) {
    //             this.focusId = data.data.message;
    //             let field = (this.focusId == "reworkOperationCode") ? "REWORK" : "HOLD";
    //             this.warningMessage = this.vari[0].OP_DOES_NOT_EXIST_ROUTING;
    //             this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][field]);
    //             angular.element('#workflowModal').modal('hide');
    //             angular.element('#workflowWarningMess').modal('show');
    //         } else {
    //             angular.element('#workflowModal').modal('hide');
    //             if (this.ncRecord.operationCode != this.currentWorkflow.operationCode ||
    //                 this.ncRecord.stepOrder != this.currentWorkflow.stepOrder ||
    //                 this.ncRecord.holdOperationCode != this.currentWorkflow.holdOperationCode ||
    //                 this.ncRecord.reworkOperationCode != this.currentWorkflow.reworkOperationCode ||
    //                 this.ncRecord.reworkStepOrder != this.currentWorkflow.reworkStepOrder ||
    //                 this.ncRecord.reworkStepOrderSub != this.currentWorkflow.reworkStepOrderSub) {
    //                 this.ncRecord.operationCode = this.currentWorkflow.operationCode;
    //                 this.ncRecord.stepOrder = this.currentWorkflow.stepOrder;
    //                 this.ncRecord.holdOperationCode = this.currentWorkflow.holdOperationCode;
    //                 this.ncRecord.holdStepOrder = this.currentWorkflow.holdStepOrder;
    //                 this.ncRecord.holdStepOrderSub = this.currentWorkflow.holdStepOrderSub;
    //                 this.ncRecord.reworkOperationCode = this.currentWorkflow.reworkOperationCode;
    //                 this.ncRecord.reworkStepOrder = this.currentWorkflow.reworkStepOrder;
    //                 this.ncRecord.reworkStepOrderSub = this.currentWorkflow.reworkStepOrderSub;
    //                 this.domain.isNcUpdating = true;
    //                 this.saveNcDataToDb();
    //             }
    //         }
    //     });
    // }

    openPhysicalAccountability() {
        this.currentPhysUpdate = false;
        this.currentDateCheckedStatus = null;
        this.originalPaComments = null;
        if (this.ncRecord.physAccountMtsn) {
            let ncParams = {
                "businessUnit": this.ncRecord.businessUnit,
                "moduleType":   'NC',
                "rStatus":      'A',
                "mtsn":         this.ncRecord.physAccountMtsn
            };
            this.dataService.getMemoText(ncParams).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message; //may need to change later
                    angular.element('#warningMessNcIdent').modal('show');
                } else {
                    if (data.data) {
                        this.currentPhysAccountability.paComments = data.data.text;
                        this.originalPaComments = this.currentPhysAccountability.paComments;
                    }
                }
            });
        }

        this.currentPhysAccountability.dateCheckedOut = this.dateToFrmtDateDetailed(this.ncRecord.dateCheckedOut);
        this.currentPhysAccountability.checkedOutBy = this.ncRecord.checkedOutBy;

        this.currentPhysAccountability.dateCheckedIn = this.dateToFrmtDateDetailed(this.ncRecord.dateCheckedIn);
        this.currentPhysAccountability.checkedInBy = this.ncRecord.checkedInBy;
        this.currentPhysAccountability.dateReleased = this.dateToFrmtDateDetailed(this.ncRecord.dateReleased);
        this.currentPhysAccountability.releasedBy = this.ncRecord.releasedBy;
        this.currentPhysAccountability.ncLocation = this.ncRecord.ncLocation;
        this.currentPhysAccountability.checkedStatus = this.ncRecord.checkedStatus ? ((this.ncRecord.checkedStatus == "o") ? "O" : this.ncRecord.checkedStatus) : "O";

        //frmtDateToDate(strDate);  //convert string date into javascript object
        //dateToFrmtDate(dateObj);  //convert date object into mmm/dd/yyyy format
        angular.element('#physicalAccountabilityModal').modal('show');
    }

    setCheckedOutStatus() {
        this.currentPhysAccountability.checkedStatus = "O";
        this.dataService.getCurrentDBTime().then(result => {
            this.currentPhysAccountability.dateCheckedOut = this.dateToFrmtDateDetailed(result.data.currentDate);
        });
        this.currentPhysAccountability.checkedOutBy = this.userData.loginId;
        if (this.userData.businessUnitObj.clearDatesOnChkinoutModify == "T") {
            this.currentPhysAccountability.dateCheckedIn = null;
            this.currentPhysAccountability.checkedInBy = null;
        }

        this.paDateCheckedStatus = "O";
        this.currentPhysUpdate = true;
    }

    setCheckedInStatus() {
        this.currentPhysAccountability.checkedStatus = "I";
        this.dataService.getCurrentDBTime().then(result => {
            this.currentPhysAccountability.dateCheckedIn = this.dateToFrmtDateDetailed(result.data.currentDate);
        });
        this.currentPhysAccountability.checkedInBy = this.userData.loginId;
        if (this.userData.businessUnitObj.clearDatesOnChkinoutModify == "T") {
            this.currentPhysAccountability.dateCheckedOut = null;
            this.currentPhysAccountability.checkedOutBy = null;
        }
        this.paDateCheckedStatus = "I";
        this.currentPhysUpdate = true;
    }
    setReleasedStatus() {
        this.currentPhysAccountability.checkedStatus = "R";
        this.dataService.getCurrentDBTime().then(result => {
            this.currentPhysAccountability.dateReleased = this.dateToFrmtDateDetailed(result.data.currentDate);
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
        if (this.currentPhysAccountability.ncLocation != this.ncRecord.ncLocation) {
            this.currentPhysUpdate = true;
        }
        if (this.currentPhysAccountability.paComments != this.originalPaComments) {
            this.paUpdatedComments = this.currentPhysAccountability.paComments;
            this.isPaCommentsUpdating = true;
            this.currentPhysUpdate = true;
        }
        this.originalPaComments = null;

        this.ncRecord.dateCheckedOut = this.currentPhysAccountability.dateCheckedOut;
        this.ncRecord.checkedOutBy = this.currentPhysAccountability.checkedOutBy;
        this.ncRecord.dateCheckedIn = this.currentPhysAccountability.dateCheckedIn;
        this.ncRecord.checkedInBy = this.currentPhysAccountability.checkedInBy;
        this.ncRecord.dateReleased = this.currentPhysAccountability.dateReleased;
        this.ncRecord.releasedBy = this.currentPhysAccountability.releasedBy;
        this.ncRecord.ncLocation = this.currentPhysAccountability.ncLocation;
        this.ncRecord.checkedStatus = this.currentPhysAccountability.checkedStatus;
        this.currentPhysAccountability = {};
        angular.element('#physicalAccountabilityModal').modal('hide');
        if (this.currentPhysUpdate == true) {
            this.domain.isNcUpdating = true;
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
                angular.element('#warningMessNcIdent').modal('show');
            } else {
                if (data.currentDate) {
                    return data.currentDate;
                }
            }
        });
    }
    getTraceByLotGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncIdentificationService.getTraceByLotGridColumns(this.vari[0], this.isTraceBySerial);
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            //'editing.allowDeleting': 'vm.gridcanedit',
            //'editing.allowAdding':   'vm.gridcanedit',
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if (this.traceByLotGridData.length > 0 && this.selectedRowIndex != null) {
                e.component.selectRowsByIndexes(this.selectedRowIndex);
            } else if (this.selectedRowIndex == undefined || this.selectedRowIndex == null) {
                this.selectedRowIndex = 0;
                e.component.selectRowsByIndexes(this.selectedRowIndex);
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.traceByLotGridData.indexOf(e.data);
            if (index != this.selectedRowIndex && this.traceByLotGridData[this.selectedRowIndex].quantity == null) {
                e.cancel = true;
                e.component.selectRowsByIndexes(this.selectedRowIndex);
            } else {
                if (this.ncSerialCreateList && this.ncSerialCreateList.length > 0 && this.isTraceabilityUsed(e.data)) {
                    this.warningMessage = this.vari[0].TRACEABILITY_ALLOCATED_LETTER;
                    angular.element('#warningMessNcIdent').modal('show');
                    e.cancel = true;
                } else {
                    let currentRow = gridGetRowIndexByKey(this.traceByLotGridContainer, e.key);
                    if (this.selectedRowIndex !== currentRow) {
                        gridSelectRows(this.traceByLotGridContainer, e.key, false);
                    }
                }
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (e.dataField === 'lotCode') {
                    if (self.ncRecord.lotCode && e.row.data.lotCode == self.ncRecord.lotCode) {
                        e.editorOptions.readOnly = true;
                    } else {
                        e.editorElement.addClass('uppercase');
                        this.columnValueChanged(e, 'lotCode');
                    }
                } else if (e.dataField === 'heatCode') {
                    e.editorElement.addClass('uppercase');
                    this.columnValueChanged(e, 'heatCode');
                } else if (e.dataField === 'dateCode') {
                    e.editorElement.addClass('uppercase');
                    this.columnValueChanged(e, 'dateCode');
                }
            }
            //let currentRow = gridGetRowIndexByKey(this.traceByLotGridContainer, e.key);
            //e.component.selectRowsByIndexes(currentRow);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            //On grid data update this event is getting fired with null selected data
            if (e.selectedRowsData.length > 0) {
                let currentRow = gridGetRowIndexByKey(this.traceByLotGridContainer, e.selectedRowsData[0]);
                if (this.selectedRowIndex !== currentRow && this.traceByLotGridData[this.selectedRowIndex].quantity != null) {
                    //gridSaveEditData(this.traceByLotGridContainer);
                    // this.saveTaskPlans(true);
                    // this.updateMemoText(e.selectedRowsData[0]);
                    // this.capaAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpTaskPlan;
                    // this.followUpAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpFollowup;
                    this.selectedRowIndex = gridGetRowIndexByKey(this.traceByLotGridContainer, e.selectedRowsData[0]);
                } else {
                    e.component.selectRowsByIndexes(this.selectedRowIndex);
                }
            }
            if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
                e.component.selectRowsByIndexes(this.selectedRowIndex);
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            // let currentRow = gridGetRowIndexByKey(this.traceByLotGridContainer, e.key);
            // e.component.selectRowsByIndexes(currentRow);
            var index = self.traceByLotGridData.indexOf(e.data);
            if (index != this.selectedRowIndex && this.traceByLotGridData[this.selectedRowIndex].quantity == null) {
                e.component.selectRowsByIndexes(this.selectedRowIndex);
            } else {
                e.component.selectRowsByIndexes(index);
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
        gridConfig.onRowInserted = (e) => {
            $log.info('onRowInserted', e);
            e.component.selectRows([ e.key ], true);
        };
        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
        };
        gridConfig.onRowValidating = (e) => {
            $log.info('onRowValidating', e);
            if (e.brokenRules.length > 0) {
                let currentRow = gridGetRowIndexByKey(this.traceByLotGridContainer, e.key);
                e.component.selectRowsByIndexes(currentRow);
            }
        };
        return gridConfig;
    }

    isTraceabilityUsed(row) {
        if (!row.transactSn) {
            return false;
        }
        if (this.ncSerialCreateList && this.ncSerialCreateList.length > 0) {
            for (let i = 0; i < this.ncSerialCreateList.length; i++) {
                if (this.ncSerialCreateList[i].ncTransactSn == row.transactSn) {
                    return true;
                }
            }
        }
        return false;
    }

    loadTraceBySerialGrid() {
        this.traceBySerialGridConfig = this.getTraceBySerialGridConfig();
        this.loadTraceBySerialGridData();
    }

    loadTraceBySerialGridData() {
        if (this.workOrder) {
            this.traceBySerialGridData = this.traceBySerialGridData ? this.traceBySerialGridData : this.workOrderSerials;
            this.numberOfSn = this.traceBySerialGridData.length;
        } else if (this.domain.ncData.serialMaster) {
            this.traceBySerialGridData = this.domain.ncData.serialMaster;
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
        gridConfig.columns = this.ncIdentificationService.getTraceBySerialGridColumns(this.vari[0]);
        // gridConfig.editing = {
        //     "mode": 'cell'
        // };
        gridConfig.selection = {
            "mode":               'multiple',
            "showCheckBoxesMode": 'none'
        };
        gridConfig.height = 300;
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
                    this.selectedRowIndex = gridGetRowIndexByKey(this.traceBySerialGridContainer, e.selectedRowsData[0]);
                }
                this.traceBySerialGridSelectedData = e.selectedRowsData ? e.selectedRowsData.map(function(snElement) {
                    return snElement.serialNumber;
                }) : [];
                this.traceBySerialGridSelectedDataByTransSn = e.selectedRowsData ? e.selectedRowsData.map(function(snElement) {
                    return snElement.transactSn;
                }) : [];
            }
            // if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
            //     e.component.selectRowsByIndexes(this.selectedRowIndex);
            // }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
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
        gridConfig.columns = this.ncIdentificationService.getAssociatedWoGridColumns(this.vari[0], this.$scope, this.$compile);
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

    populateNcSerialMaster(gridData) {
        this.serialMasterList = [];
        for (let i = 0; i < gridData.length; i++) {
            this.createAndUpdateNcSerialMasterList(gridData[i].serialNumber,
                gridData[i].dateCode,
                gridData[i].heatCode,
                gridData[i].lotCode,
                gridData[i].quantity,
                gridData[i].transactSn);
        }
    }
    createAndUpdateNcSerialMasterList(serialNumber, dateCode, heatCode, lotCode, quantity, transactSn) {
        let element = {
            "businessUnit":      this.userData.businessUnit,
            "transactSn":        transactSn ? transactSn : 0,
            "serialNumber":      serialNumber ? serialNumber : null,
            "dateCode":          dateCode ? dateCode : null,
            "heatCode":          heatCode ? heatCode : null,
            "lotCode":           lotCode ? lotCode : null,
            "quantity":          quantity ? quantity : 1,
            "modLinkTransactSn": null,
            "modLinkFrom":       null
        };
        if (!this.serialMasterList || this.serialMasterList == null) {
            this.serialMasterList = [];
        }
        this.serialMasterList.push(element);
    }

    defaultAll() {
        if (this.traceByLotGridData && this.traceByLotGridData.length > 0) {
            for (let i = 0; i < this.traceByLotGridData.length; i++) {
                if (this.ncSerialCreateList && this.ncSerialCreateList.length > 0) {
                    for (let j = 0; j < this.ncSerialCreateList.length; j++) {
                        if (this.ncSerialCreateList[j].ncTransactSn != this.traceByLotGridData[i].transactSn) {
                            this.traceByLotGridData[i].dateCode = this.defaultDateCode;
                            this.traceByLotGridData[i].heatCode = this.defaultHeatCode;
                            this.traceByLotGridData[i].lotCode = this.defaultLotCode;
                        }
                    }
                } else {
                    this.traceByLotGridData[i].dateCode = this.defaultDateCode;
                    this.traceByLotGridData[i].heatCode = this.defaultHeatCode;
                    this.traceByLotGridData[i].lotCode = this.defaultLotCode;
                }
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
        this.ncRecord.siteCodeList = [];
        if (this.userData.restrictSupplier) {
            let ncSupplier = this.ncRecord.ncSupplier;
            for (var i in this.userData.supplierSiteCodeMap[ncSupplier]) {
                this.ncRecord.siteCodeList.push(this.userData.supplierSiteCodeMap[ncSupplier][i]);
            }
            if (lookUpArrayIsReady) {
                //Auto select the supplier if there is only one to select and then lock the field
                if (this.ncRecord.supplierList.length == 1 && this.ncRecord.siteCodeList.length == 1) {
                    this.ncRecord.siteCode = this.ncRecord.siteCodeList[0];
                    this.lookUpUIElementById.siteCode.isReadOnly = true;
                } else {
                    //Auto select default site code if there is multiple available in list
                    if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && this.ncRecord.siteCodeList.indexOf(this.userData.restrictSupplierSite) > -1) {
                        this.ncRecord.siteCode = this.userData.restrictSupplierSite;
                    }
                }
            }
            //Clear the sitecode on supplier number change
            if (this.ncRecord.siteCodeList && this.ncRecord.siteCode && this.ncRecord.siteCodeList.indexOf(this.ncRecord.siteCode) < 0) {
                this.ncRecord.siteCode = "";
            }
            this.ncRecord.siteCodeList.sort();
        } else {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.ncRecord && this.ncRecord.ncSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.ncRecord.ncSupplier
            };
            let tempSiteCode = this.ncRecord.siteCode;
            this.ncIdentificationService.validateSupplier(params).then(data => {
                this.ncRecord.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                this.ncRecord.siteCode = tempSiteCode;
                if (this.ncRecord.siteCodeList && tempSiteCode && this.ncRecord.siteCodeList.indexOf(this.ncRecord.siteCode) < 0) {
                    this.ncRecord.siteCode = "";
                }
                this.ncRecord.siteCodeList.sort();
            });
        }
    }

    openNcSupplierFindForm() {
        this.domain.findFormLoaded.supplier = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            if (!this.getIsStatusViewOnly()) {
                angular.element('#supplierQuery').modal('show');
                openSupplierFindForm(this);
            }
        }, 0);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        this.dataModified();
        this.ncRecord.ncSupplier = supplierRowData.supplierNumber;
        if (supplierRowData && supplierRowData.siteCode) {
            this.ncRecord.siteCode = supplierRowData.siteCode;
        }
    }

    changeState() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                if (this.ncRecord.ncsn == null) {
                    this.domain.clear();
                }
                this.domain.isNcUpdating = false;
                this.domain.isNcCreating = false;
                this.domain.isNcCreateInit = false;
                if (this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                this.timeout(() => {
                    this.$state.go(this.goingToStateWithoutSaving, {});
                }, 100);
                this.ncRecord = this.ncData.ncRecord = angular.copy(this.ncRecordOrig);
            });
        }
    }

    cancelChangeState() {
        this.domain.stateToReturn = this.domain.stateToReturn ? this.domain.stateToReturn : this.stateParams.stateToReturn;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        if (this.ncRecord) {
            switch (eventType) {
                case "stateChange": {
                    if (event) {
                        // Done button is enabled and User is not allowed to change state without clicking the Done button.
                        if (this.canClickDone() && !this.domain.isDoneButtonClicked && this.ncRecord && this.ncRecord.ncsn
                            && (this.invalidGoingToStateForSFETestInspection() || this.invalidGoingToStateForSNTestInspection())) {
                            event.preventDefault();
                            let message = this.getVariMessage("PLEASE_COMPLETE_THE_NONCONFORMANCE_PROCESS_BY_HITTING_DONE_BUTTON");
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            break;
                        }
                        //Need to show warning when user wants to navigate to different screen without creating a NC
                        if (!this.isFromNcUIConfig && (this.domain.isNcUpdating || (this.domain.isNcCreating && (this.ncRecord.ncsn == null || this.ncRecord.ncsn == undefined))) && !this.continueWithoutSaving) {
                            this.goingToStateWithoutSaving = super.getGoingToState();
                            if (this.goingToStateWithoutSaving == "app.nonconformance.ncdiscrepancy" && this.ncRecord.ncStatus && this.ncRecord.ncStatus == "NEW") {
                                let self = this;
                                this.validateRequiredFields().then( () => {
                                    self.saveData();
                                });
                                //keeps from having duplicate warning messages.
                                event.preventDefault();
                                break;
                            }
                            event.preventDefault();
                            doLogout = false;
                            this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                            angular.element('#warnOnUnSavedData').modal('show');
                            break;
                        }
                    }
                    this.dataService.childNcCreating = false;
                    super.cleanup();
                    $log.info("goingtostate=", super.getGoingToState());
                    // this.saveData();
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState.url == "/sfeipinspectresult";
                    if (((!super.getGoingToState().includes("app.nonconformance") && !super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance"))
                            || super.getGoingToState().includes("app.nonconformance.nclist") || super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance.sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn > 0 && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
                    }
                    this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
                }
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
                    if (this.ncRecord && this.ncRecord.ncsn > 0) {
                        this.saveNcDataToDb(true);
                        super.unlockNc(this.ncRecord.ncsn, true);
                        if (this.ncRecord) {
                            this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                        }
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    insertPartNumber() {
        this.domain.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partInfoFromItemMaster(rec, modlink, flowableCustomElements) {
        //dont fill buyer if coming from RI and buyer is already entered
        if (!modlink || this.isNullOrEmpty(this.ncRecord.ncBuyer)) {
            this.ncRecord.ncBuyer = rec.partBuyer;
        }
        if ((this.stateParams.fromModule == "IP") && modlink) {
            this.ncRecord.ncPn = this.ncRecord.ncPn ? this.ncRecord.ncPn : rec.partNumber;
            this.ncRecord.ncPnDesc = this.ncRecord.ncPnDesc ? this.ncRecord.ncPnDesc : rec.partDesc;
            this.ncRecord.planner = this.ncRecord.planner ? this.ncRecord.planner : rec.partPlanner;
            if (!this.ncRecord.workOrder && !this.ncRecord.ncRecNum && !this.ncRecord.ncPo) {
                this.ncRecord.ncPnRev = this.ncRecord.ncPnRev ? this.ncRecord.ncPnRev : rec.partRevision;
            }
            this.ncRecord.ncCommodity = this.ncRecord.ncCommodity ? this.ncRecord.ncCommodity : rec.commRefNum;
            this.ncRecord.ncModelNumber = this.ncRecord.ncModelNumber ? this.ncRecord.ncModelNumber : rec.modelNumber;
            this.ncRecord.ncPartCriticality = this.ncRecord.ncPartCriticality ? this.ncRecord.ncPartCriticality : rec.partCriticalityCode;
            this.ncRecord.partFamily = this.ncRecord.partFamily ? this.ncRecord.partFamily : rec.partFamily;
            this.ncRecord.mslLevel = this.ncRecord.mslLevel ? this.ncRecord.mslLevel : rec.mslLevel;
            this.ncRecord.unitOfMeasure = this.ncRecord.unitOfMeasure ? this.ncRecord.unitOfMeasure : rec.unitOfMeasure;
            this.ncRecord.productGroup = this.ncRecord.productGroup ? this.ncRecord.productGroup : rec.prodGroup;
            this.ncRecord.productSubgroup = this.ncRecord.productSubgroup ? this.ncRecord.productSubgroup : rec.productSubgroup;
            this.ncRecord.ncEndItemSn = this.ncRecord.ncEndItemSn ? this.ncRecord.ncEndItemSn : rec.endingSerialNumber;
            this.loadedPn = this.ncRecord.ncPn;
            this.ncRecord.ncDrawNum = this.ncRecord.ncDrawNum ? this.ncRecord.ncDrawNum : rec.drawingNumber;
            this.ncRecord.ncPnCost = this.ncRecord.ncPnCost ? this.ncRecord.ncPnCost : rec.partStdCost;
        } else {
            this.ncRecord.ncPn = rec.partNumber;
            this.ncRecord.ncPnDesc = rec.partDesc;
            this.ncRecord.planner = rec.partPlanner;
            /**
             * Only if there is no workorder or receiver number or PO
             */
            if (!this.ncRecord.workOrder && !this.ncRecord.ncRecNum && !this.ncRecord.ncPo) {
                this.ncRecord.ncPnRev = rec.partRevision;
            }
            this.ncRecord.ncCommodity = rec.commRefNum;
            this.ncRecord.ncModelNumber = rec.modelNumber;
            this.ncRecord.ncPartCriticality = rec.partCriticalityCode;
            this.ncRecord.partFamily = rec.partFamily;
            this.ncRecord.mslLevel = rec.mslLevel;
            this.ncRecord.unitOfMeasure = rec.unitOfMeasure;
            this.ncRecord.productGroup = rec.prodGroup;
            this.ncRecord.productSubgroup = rec.productSubgroup;
            this.ncRecord.ncEndItemSn = rec.endingSerialNumber;
            this.loadedPn = this.ncRecord.ncPn;
            this.ncRecord.ncDrawNum = rec.drawingNumber;
            this.ncRecord.ncPnCost = rec.partStdCost;
        }
        if (this.ncRecord.ncQtyNc && this.ncRecord.ncPnCost) {
            this.ncRecord.partExtendedCost = this.roundDecimal(this.ncRecord.ncPnCost * this.ncRecord.ncQtyNc);
        } else {
            this.ncRecord.partExtendedCost = null;
        }
        this.serialPattern = rec.patternNumber ? rec.patternNumber : "";
        if (flowableCustomElements && flowableCustomElements.length > 0) {
            this.flowItemMasterCustomDataToNcRec(flowableCustomElements);
        }
        this.setFactoryCode(rec.factoryCode);
    }

    setFactoryCode(factoryCode) {
        if (!this.isNcPopulatedFromRI() && !this.isNcPopulatedFromIP() && this.isNullOrEmpty(this.ncRecord.ncFactoryCode)) {
            this.ncRecord.ncFactoryCode = factoryCode;
        }
    }

    flowItemMasterCustomDataToNcRec(flowableCustomElementsData) {
        flowableCustomElementsData = flowableCustomElementsData.filter(customElement => this.customDataDivArray.includes(customElement.elementId));
        this.assignCustomDataToElement(flowableCustomElementsData, false, "G", true);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.partInfoFromItemMaster(selectedRow[0]);
        }
        this.dataModified();
    }

    insertPoNumber() {
        this.domain.findFormLoaded.poNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#poNumberQuery').modal('show');
            openPoNumberFindForm(this, true);
        }, 0);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        this.ncRecord.ncPo = selectedRow[0].poNumber;
        this.ncRecord.ncLn = selectedRow[0].poLine;
        this.ncRecord.releaseNum = selectedRow[0].releaseNum;
        this.lookUpPO();
        this.ncRecord.ncPn = selectedRow[0].partNumber;
        this.ncRecord.ncSupplier = selectedRow[0].supplier;
        if (this.ncRecord.siteCodeList.length == 0) {
            this.ncRecord.siteCodeList.push("");
            this.ncRecord.siteCodeList.push(selectedRow[0].siteCode);
            this.ncRecord.siteCode = selectedRow[0].siteCode;
        }
        this.dataModified();
        this.loadPartNumberDetails(this.ncRecord.ncPn);
    }

    commodityFindForm() {
        this.domain.findFormLoaded.commodity = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#commodityQuery').modal('show');
            openCommodityFindForm(this, false);
        }, 0);
    }

    commodityFindFormGridClickOK(rows) {
        angular.element('#commodityQuery').modal('hide');
        this.ncRecord.ncCommodity = rows[0].commRefNum;
        this.dataModified();
    }

    modelNumberFindForm() {
        this.domain.findFormLoaded.model = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#modelNumberQuery').modal('show');
            openModelNumberFindForm(this);
        }, 0);
    }

    modelNumberFindFormGridClickOK(row) {
        angular.element('#modelNumberQuery').modal('hide');
        this.ncRecord.ncModelNumber = row.modelNumber;
        this.dataModified();
    }

    openCustomerFindForm() {
        this.domain.findFormLoaded.customer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        this.ncRecord.customerNumber = selectedRow[0].customer;
        this.dataModified();
    }

    openNcReceiverFindForm() {
        this.domain.findFormLoaded.receiver = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#receiverQuery').modal('show');
            openReceiverFindForm(this);
        }, 0);
    }

    receiverFindFormGridClickOK(selectedRow) {
        angular.element('#receiverQuery').modal('hide');
        if (!this.addNewReceiversFlag) {
            this.ncRecord.ncRecNum = selectedRow.receiverNum;
            this.ncRecord.ncLotQty = selectedRow.lotQty;
            this.ncRecord.ncPn = selectedRow.partNumber;
            this.ncRecord.ncPnRev = selectedRow.partRevision;
            this.ncRecord.ncLn = selectedRow.lineNumber;
            this.ncRecord.ncPo = selectedRow.poNumber ? selectedRow.poNumber.toUpperCase() : selectedRow.poNumber;
            this.ncRecord.releaseNum = selectedRow.releaseNum;
            this.ncRecord.ncProject = selectedRow.wdsProject;
            this.ncRecord.ncCommodity = selectedRow.commRefNum;
            this.ncRecord.ncSupplier = selectedRow.supplier;
            this.ncRecord.siteCode = selectedRow.siteCode;
            this.ncRecord.ncModelNumber = selectedRow.modelNumber;
            this.ncRecord.ncPartCriticality = selectedRow.partCriticalityCode;
            this.ncRecord.ncBuyer = selectedRow.partBuyer;
            this.ncRecord.planner = selectedRow.planner;
            this.ncRecord.ncPnDesc = selectedRow.partDesc;
            this.ncRecord.customerNumber = selectedRow.customerNumber;
            if (this.ncRecord.ncFactoryCode != selectedRow.factoryCode) {
                this.ncRecord.ncFactoryCode = selectedRow.factoryCode;
            }
            this.updateSiteCode();
            this.loadPartNumberDetails(this.ncRecord.ncPn);
            this.dataModified();
        } else {
            this.addNewAssociatedReceivers(selectedRow);
        }
    }

    lookUpReceiver () {
        if (this.ncRecord && this.ncRecord.ncRecNum) {
            let params = {
                "receiverNumber":  this.ncRecord.ncRecNum,
                "businessUnit":    this.ncRecord.businessUnit || this.userData.businessUnit,
                "isNotTraceble":   false,
                "isSerialized":    false,
                "isLotControlled": false
            };

            this.dataService.findReceiverList( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#warningMessNcIdent' ).modal( 'show' );
                } else {
                    let receiverData = data.data.receiverList ? data.data.receiverList[0] : {};
                    this.ncRecord.ncRecNum = receiverData.receiverNum;
                    this.ncRecord.ncLotQty = receiverData.lotQty;
                    this.ncRecord.ncPn = receiverData.partNumber;
                    this.ncRecord.ncPnRev = receiverData.partRevision;
                    this.ncRecord.ncLn = receiverData.lineNumber;
                    this.ncRecord.ncPo = receiverData.poNumber ? receiverData.poNumber.toUpperCase() : receiverData.poNumber;
                    this.ncRecord.releaseNum = receiverData.releaseNum;
                    this.ncRecord.ncProject = receiverData.wdsProject;
                    this.ncRecord.ncCommodity = receiverData.commRefNum;
                    this.ncRecord.ncSupplier = receiverData.supplier;
                    this.ncRecord.siteCode = receiverData.siteCode;
                    this.ncRecord.ncModelNumber = receiverData.modelNumber;
                    this.ncRecord.ncPartCriticality = receiverData.partCriticalityCode;
                    this.ncRecord.ncBuyer = receiverData.partBuyer;
                    this.ncRecord.planner = receiverData.planner;
                    this.ncRecord.ncPnDesc = receiverData.partDesc;
                    this.ncRecord.customerNumber = receiverData.customerNumber;
                    if (this.ncRecord.ncFactoryCode != receiverData.factoryCode) {
                        this.ncRecord.ncFactoryCode = receiverData.factoryCode;
                    }
                    this.updateSiteCode();
                    this.loadPartNumberDetails(this.ncRecord.ncPn);
                }
            } );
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
        this.domain.findFormLoaded.location = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#locationQuery').modal('show');
            this.locationFormFrom = "currentPhysAccountability";
            openLocationFindForm(this, this.enums.MODULE_NAME.NC);
        }, 0);
    }

    // locationFindFormGridClickOK(selectedRow) {
    //     this.currentPhysAccountability.ncLocation = selectedRow[0].locateCode;
    //     angular.element('#locationQuery').modal('hide');
    // }

    openWorkOrderFindForm() {
        this.domain.findFormLoaded.workOrder = true;
        this.addingAssociatedWO = false;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this);
        }, 0);
    }

    selectWorkOrderFind(selectedRow) {
        angular.element('#WorkOrderFind').modal('hide');
        if (this.addingAssociatedWO) {
            //this.addingAssociatedWO = false;
            this.addNewAssociatedWO(selectedRow);
        } else {
            this.ncRecord.workOrder = selectedRow.workOrder;
            this.ncRecord.ncPriority = selectedRow.priorityRating;
            this.ncRecord.dueDate = (selectedRow.schCompleteDate ? this.frmtDateToDate(selectedRow.schCompleteDate) : null);
            this.workOrderModified();
        }
    }

    openLoginIdFindForm() {
        this.domain.findFormLoaded.workSupervisor = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this);
        }, 0);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.domain.findFormLoaded.workSupervisor) {
            this.ncRecord.workSupervisor = rows[0].loginId;
            this.domain.findFormLoaded.workSupervisor = false;
        } else if (this.domain.findFormLoaded.owner) {
            this.ncRecord.owner = rows[0].loginId;
            this.domain.findFormLoaded.owner = false;
            this.isOwnerValid = true;
        }
        this.dataModified();
    }

    openLocationFindForm() {
        this.domain.findFormLoaded.location = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.locationFormFrom = "iden";
            let findFormParams = {};
            findFormParams.moduleType = "NC";
            findFormParams.useContractToLocation = this.ncType.useContractToLocation;
            findFormParams.contract = this.ncRecord.ncContract;
            angular.element('#locationQuery').modal('show');
            openLocationFindForm(this, findFormParams);
        }, 0);
    }

    locationFindFormGridClickOK(selectedRow) {
        angular.element('#locationQuery').modal('hide');
        if (this.locationFormFrom == "iden") {
            this.ncRecord.ncLocation = selectedRow[0].locateCode;
            this.dataModified();
        } else if (this.locationFormFrom == "currentPhysAccountability") {
            this.currentPhysAccountability.ncLocation = selectedRow[0].locateCode;
        }
        this.locationFormFrom = "";
    }

    openBinLocationFindForm() {
        this.domain.findFormLoaded.binLocation = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#binLocationQuery').modal('show');
            openBinLocationFindForm(this, this.ncRecord.ncLocation);
        }, 0);
    }

    binLocFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0]) {
            this.ncRecord.binLocationCode = selectedRows[0].binLocationCode;
            this.dataModified();
        }
        angular.element('#binLocationQuery').modal('hide');
    }

    openProcessCodeFindForm() {
        this.domain.findFormLoaded.processCode = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#processCodeQuery').modal('show');
            openProcessCodeFindForm(this);
        }, 0);
    }

    processCodeFindFormGridClickOK(selectedRow) {
        angular.element('#processCodeQuery').modal('hide');
        this.ncRecord.processCode = selectedRow[0].processCode;
        this.dataModified();
    }

    openProgramFindForm() {
        this.domain.findFormLoaded.program = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let findFormParams = {};
            findFormParams.moduleType = "NC";
            findFormParams.useContractToProgram = this.ncType.useContractToProgram;
            findFormParams.contract = this.ncRecord.ncContract;
            findFormParams.useProjectToProgram = this.ncType.useProjectToProgram;
            findFormParams.project = this.ncRecord.ncProject;
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this, findFormParams);
        }, 0);
    }

    programFindFormGridClickOK(selectedRow) {
        angular.element('#programQuery').modal('hide');
        this.ncRecord.ncProgramcode = selectedRow[0].programCode;
        this.dataModified();
    }

    openOperationFindForm() {
        //Operation Select Based on Type parameters
        if (this.ncType.filterOpcodeFindForm && this.ncType.filterOpcodeFindForm != 'T') {
            this.domain.findFormLoaded.operation = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                let findFormParams = {};
                findFormParams.appliesTo = [];
                findFormParams.unsetAll = true;
                findFormParams.useFactoryToOperation = this.ncType.useFactoryToOperation;
                findFormParams.factory = this.ncRecord.ncFactoryCode;
                findFormParams.workOrder = this.ncRecord.workOrder;
                findFormParams.filterOpcodeFindForm = this.ncType.filterOpcodeFindForm;
                findFormParams.appliesTo.push( "APPLIES_TO_NC" );
                openOperationFindForm(this, findFormParams);
                angular.element('#OperationFind').modal('show');
            }, 0);
        } else {
            this.domain.findFormLoaded.stepOrder = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                openStepOrderFindForm(this, this.ncRecord.workOrder, this.ncRecord.operationCode);
            }, 0);
        }
    }

    selectOperationFind(selectedRow) {
        angular.element('#OperationFind').modal('hide');
        if (selectedRow && selectedRow[0]) {
            if (selectedRow[0].appliesToNc == 'T') {
                this.ncRecord.operationCode = selectedRow[0].operationCode;
                this.dataModified();
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_NC'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    operationCodeBlurred () {
        if (this.ncRecord.operationCode && this.ncType.operValidate && this.ncType.operValidate != 'O') {
            let params = {
                "operation":    this.ncRecord.operationCode,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getOperation(params).then(result => result.data).then(data => {
                if (data && data.operationCode && data.appliesToNc != 'T') {
                    this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_NC'), this.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        $('#operationCode').focus();
                    });
                }
            });
        }
    }

    openSupPartFindForm() {
        this.domain.findFormLoaded.alternatePart = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.focusId = 'ncSupPn';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.ncRecord.ncPn);
        }, 0);
    }

    openMfgPartFindForm() {
        this.domain.findFormLoaded.alternatePart = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.focusId = 'mfgPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.ncRecord.ncPn);
        }, 0);
    }

    alternatePartGridClickOK(selectedRow) {
        angular.element('#alternatePartQuery').modal('hide');
        if (this.focusId == 'ncSupPn') {
            this.ncRecord.ncSupPn = selectedRow.supplierPartNumber;
            this.dataModified();
        } else if (this.focusId == 'mfgPartNumber') {
            this.ncRecord.mfgPartNumber = selectedRow.mfgPartNumber;
            this.dataModified();
        }
    }

    openFactoryFindForm() {
        this.domain.findFormLoaded.factory = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#factoryQuery').modal('show');
            openFactoryFindForm(this, "NC");
        }, 0);
    }

    factoryFindFormGridClickOK(selectedRow) {
        angular.element('#factoryQuery').modal('hide');
        this.ncRecord.ncFactoryCode = selectedRow[0].factoryCode;
        this.dataModified();
    }

    openProductGroupFindForm() {
        this.domain.findFormLoaded.productGroup = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#productGroupQuery').modal('show');
            openProductGroupFindForm(this);
        }, 0);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        this.ncRecord.productGroup = selectedRow[0].productGroup;
        this.dataModified();
    }

    openProductSubGroupFindForm() {
        this.domain.findFormLoaded.productSubGroup = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#productSubGroupQuery').modal('show');
            openProductSubGroupFindForm(this);
        }, 0);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        this.ncRecord.productSubgroup = selectedRow[0].productSubgroup;
        this.dataModified();
    }

    openWorkCenterFindForm() {
        this.domain.findFormLoaded.workCenter = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#workCenterQuery').modal('show');
            openWorkCenterFindForm(this);
        }, 0);
    }

    workCenterFindFormGridClickOK(selectedRow) {
        angular.element('#workCenterQuery').modal('hide');
        this.ncRecord.workCenter = selectedRow.workCenter;
        this.ncRecord.workCenterDesc = selectedRow.wcDesc;
        this.dataModified();
    }

    openProjectFindForm() {
        this.domain.findFormLoaded.project = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let findFormParams = {};
            findFormParams.useProgramToProject = this.ncType.useProgramToProject;
            findFormParams.programCode = this.ncRecord.ncProgramcode;
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this, findFormParams);
        }, 0);
    }

    projectFindFormGridClickOK(selectedRow) {
        angular.element('#projectQuery').modal('hide');
        this.populateProjectRelatedFields(selectedRow[0]);
    }

    lookUpProject() {
        let project = lodash.get(this, "ncRecord.ncProject", null);
        if (!this.isNullOrEmpty(project)) {
            let params = {
                "project":      project,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data =>{
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.projectList && data.data.projectList.length > 0) {
                    this.populateProjectRelatedFields(data.data.projectList[0]);
                } else {
                    this.populateProjectRelatedFields({});
                }
            });
        } else {
            this.populateProjectRelatedFields({});
        }
    }

    populateProjectRelatedFields(projectRecord) {
        if (this.ncRecord) {
            this.ncRecord.ncProject = projectRecord.project;
            this.ncRecord.ncProjectDesc = projectRecord.projectDesc;
            if (projectRecord.contract) {
                this.ncRecord.ncContract = projectRecord.contract;
                this.ncRecord.ncPriority = projectRecord.priorityRating;
            }
            this.dataModified();
        }
    }

    openContractFindForm() {
        this.domain.findFormLoaded.contract = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        this.ncRecord.ncContract = selectedRow[0].contract;
        if (selectedRow[0].project) {
            this.ncRecord.ncProject = selectedRow[0].project;
        }
        this.dataModified();
    }

    openStepOrderFindForm() {
        this.domain.findFormLoaded.stepOrder = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openStepOrderFindForm(this, this.ncRecord.workOrder, this.ncRecord.operationCode);
        }, 0);
    }

    stepOrderFindFormGridClickOK(selectedRow) {
        if (selectedRow.length > 0 && selectedRow[0].workOrder) {
            this.ncRecord.stepOrder = selectedRow[0].stepOrder;
            this.ncRecord.operationCode = selectedRow[0].operationCode;
            this.ncRecord.stepOrderSub = selectedRow[0].stepOrderSub;
            this.dataModified();
        }
    }

    drilldownAuthor() {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.ncRecord.ncInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }
    drilldownSupervisor() {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.ncRecord.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }
    drilldownBuyer() {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.ncRecord.ncBuyer, this.vari[0].PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
        }, 0);
    }
    drilldownPlanner() {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.ncRecord.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
        }, 0);
    }

    phyAccDrilldownCheckedInBy() {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            vm.viewInfoDrilldown(vm.currentPhysAccountability.checkedOutBy, vm.vari[0].CHECKED_OUT_BY, vm.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }
    phyAccDrilldownCheckOutBy() {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            vm.viewInfoDrilldown(vm.currentPhysAccountability.checkedInBy, vm.vari[0].CHECKED_IN_BY, vm.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }
    phyAccDrilldownReleaseBy() {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            vm.viewInfoDrilldown(vm.currentPhysAccountability.releasedBy, vm.vari[0].RELEASED_BY, vm.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    openAssociatedReceiverModal() {
        if (this.lookUpUIElementById.ncRecNum.isAddButtonEnable) {
            if (this.ncRecord && this.ncRecord.ncsn > 0 && this.ncRecord.businessUnit && this.ncRecord.ncRecNum) {
                this.currentAssocReceiver = {};
                angular.element("#associatedReceiverModal").modal("show");
                this.assocaitedReceiversGridConfig = this.getAssociatedReceiversGridConfig();
                this.getAssociatedReceivers();
            }
        }
    }

    getAssociatedReceivers() {
        let params = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.ncRecord.businessUnit
        };
        this.ncIdentificationService.getNcMutipleReceivers(params).then(data => {
            if (data.message) {
                angular.element("#associatedReceiverModal").modal("hide");
                this.warningMessage = data.message;
                angular.element("#warningMessNcIdent").modal("show");
            } else {
                if (data.ncMutipleReceiversList) {
                    this.assocaitedReceiversGridData = data.ncMutipleReceiversList;
                } else {
                    this.assocaitedReceiversGridData = [];
                }
            }
        });
    }

    getAssociatedReceiversGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncIdentificationService.getAssociatedReceiversGridColumns(this.vari[0], this.$scope, this.$compile);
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
        this.domain.findFormLoaded.receiver = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.addNewReceiversFlag = true;
            angular.element("#associatedReceiverModal").modal("hide");
            angular.element('#receiverQuery').modal('show');
            openReceiverFindForm(this);
        }, 0);
    }

    addNewAssociatedReceivers(selectedRowReceiver) {
        if (selectedRowReceiver) {
            if (!this.checkForDuplicateReceiverData(selectedRowReceiver)) {
                this.addNewReceiversFlag = false;
                angular.element('#receiverQuery').modal('hide');
                angular.element("#associatedReceiverModal").modal("show");
                let associatedGridRow = {};
                associatedGridRow.ncMultipleReceiversPk = 0;
                associatedGridRow.ncsn = this.ncRecord.ncsn;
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

                if (this.ncRecord.ncSerials == "F" && this.ncRecord.ncLotControlled == "F") {
                    if (this.ncType.adjustNcQtyToRiQty == "F") {
                        this.addRecQtyToNcMessage = this.vari[0].ADD_QTY_TO_NC;
                        this.recQty = 0;
                        angular.element("#addRecQtyModal").modal("show");
                    } else {
                        associatedGridRow.addedReceiverQty = associatedGridRow.lotQty;
                        this.saveReceiversData();
                    }
                } else {
                    if (this.ncType.autoAllocateRiSnTrace == "F") {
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
        let nonconform = angular.copy(this.ncRecord);
        this.changeDatesToDbCompatibleFormat(nonconform);
        let ncMultipleReceiverList = [];
        for (let i = 0; i < this.assocaitedReceiversGridData.length; i++) {
            let ncMutipleReceivers = {
                "ncMultipleReceiversPk": this.assocaitedReceiversGridData[i].ncMultipleReceiversPk,
                "ncsn":                  this.assocaitedReceiversGridData[i].ncsn,
                "receiverNum":           this.assocaitedReceiversGridData[i].receiverNum,
                "poNumber":              this.assocaitedReceiversGridData[i].poNumber,
                "lineNumber":            this.assocaitedReceiversGridData[i].lineNumber,
                "businessUnit":          this.assocaitedReceiversGridData[i].businessUnit,
                "addedReceiverQty":      this.assocaitedReceiversGridData[i].addedReceiverQty,
                "releaseNum":            this.assocaitedReceiversGridData[i].releaseNum,
                "lotQty":                this.assocaitedReceiversGridData[i].lotQty
            };
            ncMultipleReceiverList.push(ncMutipleReceivers);
        }
        let params = {
            "ncMultipleReceiverList": ncMultipleReceiverList,
            "ncsn":                   this.ncRecord.ncsn,
            "businessUnit":           this.ncRecord.businessUnit,
            "ncRecord":               nonconform
        };
        this.ncIdentificationService.saveNcMutipleReceivers(params).then(data => {
            this.refreshAssociatedReceiverGridData(data);
        });
    }

    addReceiverQtyToNcClickOk() {
        this.recQtyWarningShow = false;
        let dataGrid = getGridInstance(this.assocaitedReceiversGridContainer);
        dataGrid.selectRows(this.newlyAddedReceiverRow, false);
        let selectedRowData = dataGrid.getSelectedRowsData()[0];
        if (this.recQty > 0 && selectedRowData.lotQty >= this.recQty) {
            selectedRowData.addedReceiverQty = this.recQty;
            angular.element("#addRecQtyModal").modal("hide");
            this.saveReceiversData();
            // this.ncRecord.ncQtyNc = (this.ncRecord.ncQtyNc !=0 && this.ncRecord.ncQtyNc)? this.ncRecord.ncQtyNc + this.recQty: this.recQty;
            // this.ncRecord.ncLotQty = (this.ncRecord.ncLotQty !=0 && this.ncRecord.ncLotQty)? this.ncRecord.ncLotQty + this.recQty: this.recQty;
            // this.ncRecord.ncQtyInsp = (this.ncRecord.ncQtyInsp !=0 && this.ncRecord.ncQtyInsp)? this.ncRecord.ncQtyInsp + this.recQty: this.recQty;
        } else {
            this.recQtyWarningShow = true;
        }
    }

    openAllocateDeallocateReceiverModal() {
        if (this.newlyAddedReceiverRow.isLotControlled || this.newlyAddedReceiverRow.isSerialized || this.newlyAddedReceiverRow.isLotAndSerialized) {
            this.tracebilityMode = 'RI';
            let params = {
                "businessUnit":       this.newlyAddedReceiverRow.businessUnit,
                "receiverNum":        this.newlyAddedReceiverRow.receiverNum,
                "isLotControlled":    this.newlyAddedReceiverRow.isLotControlled,
                "isSerialized":       this.newlyAddedReceiverRow.isSerialized,
                "isLotAndSerialized": this.newlyAddedReceiverRow.isLotAndSerialized
            };
            this.ncIdentificationService.getReceiverTracebility(params).then(data => {
                if (data.message) {
                    //empty block linting fail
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
        var selectedOpts = $('#unassignedSerial option:enabled');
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
                for (let j = 0; j < fromGridData.length; j++) {
                    if (moveData[i] == fromGridData[j]) {
                        fromGridData.splice(j, 1);
                        break;
                    }
                }
            }
        }
    }
    //for RI modal

    getTraceableGridConfig(tracebilityMode) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        if (tracebilityMode == 'RI') {
            gridConfig.columns = this.ncIdentificationService.getTraceGridColumnsRI(this.vari[0]);
        } else {
            gridConfig.columns = this.ncIdentificationService.getTraceGridColumnsWO(this.vari[0]);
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

    getSelectNcLetterGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncIdentificationService.getSelectNcLetterGridColumns(this.vari[0]);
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
            if (this.ncData.nclines && this.ncData.nclines.length > 0) {
                angular.element("#selectNcLetterModal").modal("show");
                this.selectNcLetterGridConfig = this.getSelectNcLetterGridConfig();
                this.ncLetterListGridData = this.ncData.nclines;
            } else {
                this.saveAssociatedTracebility();
            }
        } else {
            this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_SN;
            angular.element("#warningMessNcIdent").modal("show");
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
        let nonconform = angular.copy(this.ncRecord);
        this.changeDatesToDbCompatibleFormat(nonconform);
        let selectedNcLetterLines = [];
        let dataGrid = getGridInstance(this.selectNcLetterContainer);
        let selectedNcLineRows = dataGrid.getSelectedRowsData();
        if (selectedNcLineRows && selectedNcLineRows.length > 0) {
            for (let i = 0; i < selectedNcLineRows.length; i++) {
                selectedNcLetterLines.push(selectedNcLineRows[i].ncLetter);
            }
        }
        let ncMultipleReceiverList = [];
        for (let i = 0; i < this.assocaitedReceiversGridData.length; i++) {
            let addedReceiverQty = null;
            if (this.newlyAddedReceiverRow.receiverNum == this.assocaitedReceiversGridData[i].receiverNum) {
                addedReceiverQty = this.assignGridData.length;
            }
            let ncMutipleReceivers = {
                "ncMultipleReceiversPk": this.assocaitedReceiversGridData[i].ncMultipleReceiversPk,
                "ncsn":                  this.assocaitedReceiversGridData[i].ncsn,
                "receiverNum":           this.assocaitedReceiversGridData[i].receiverNum,
                "poNumber":              this.assocaitedReceiversGridData[i].poNumber,
                "lineNumber":            this.assocaitedReceiversGridData[i].lineNumber,
                "businessUnit":          this.assocaitedReceiversGridData[i].businessUnit,
                "addedReceiverQty":      this.assocaitedReceiversGridData[i].addedReceiverQty ? this.assocaitedReceiversGridData[i].addedReceiverQty : addedReceiverQty,
                "releaseNum":            this.assocaitedReceiversGridData[i].releaseNum,
                "lotQty":                this.assocaitedReceiversGridData[i].lotQty
            };
            ncMultipleReceiverList.push(ncMutipleReceivers);
        }
        let params = {
            "isAutoAllocate":           false,
            "ncsn":                     this.ncRecord.ncsn,
            "modLinkFrom":              this.ncRecord.modLinkFrom,
            "businessUnit":             this.ncRecord.businessUnit,
            "ncMultipleReceiverList":   ncMultipleReceiverList,
            "receiverTraceabilityList": this.assignGridData,
            "selectedNcLetterLines":    selectedNcLetterLines,
            "ncRecord":                 nonconform
        };
        this.ncIdentificationService.saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(params).then(data => {
            this.refreshAssociatedReceiverGridData(data);
        });
    }

    autoAllocateReceiverTracebility() {
        if (this.newlyAddedReceiverRow.isLotControlled || this.newlyAddedReceiverRow.isSerialized || this.newlyAddedReceiverRow.isLotAndSerialized) {
            let nonconform = angular.copy(this.ncRecord);
            this.changeDatesToDbCompatibleFormat(nonconform);
            let ncMultipleReceiverList = [];
            for (let i = 0; i < this.assocaitedReceiversGridData.length; i++) {
                let ncMutipleReceivers = {
                    "ncMultipleReceiversPk": this.assocaitedReceiversGridData[i].ncMultipleReceiversPk,
                    "ncsn":                  this.assocaitedReceiversGridData[i].ncsn,
                    "receiverNum":           this.assocaitedReceiversGridData[i].receiverNum,
                    "poNumber":              this.assocaitedReceiversGridData[i].poNumber,
                    "lineNumber":            this.assocaitedReceiversGridData[i].lineNumber,
                    "businessUnit":          this.assocaitedReceiversGridData[i].businessUnit,
                    "addedReceiverQty":      this.assocaitedReceiversGridData[i].addedReceiverQty,
                    "releaseNum":            this.assocaitedReceiversGridData[i].releaseNum,
                    "lotQty":                this.assocaitedReceiversGridData[i].lotQty
                };
                ncMultipleReceiverList.push(ncMutipleReceivers);
            }
            let params = {
                "businessUnit":           this.newlyAddedReceiverRow.businessUnit,
                "receiverNum":            this.newlyAddedReceiverRow.receiverNum,
                "isLotControlled":        this.newlyAddedReceiverRow.isLotControlled,
                "isSerialized":           this.newlyAddedReceiverRow.isSerialized,
                "isLotAndSerialized":     this.newlyAddedReceiverRow.isLotAndSerialized,
                "ncsn":                   this.ncRecord.ncsn,
                "modLinkFrom":            this.ncRecord.modLinkFrom,
                "ncMultipleReceiverList": ncMultipleReceiverList,
                "ncRecord":               nonconform
            };
            this.ncIdentificationService.autoAllocateReceiverTracebility(params).then(data => {
                this.refreshAssociatedReceiverGridData(data);
            });
        }
    }

    refreshAssociatedReceiverGridData(data) {
        if (data.message) {
            // angular.element("#associatedReceiverModal").modal("hide")
            this.warningMessage = data.message;
            angular.element("#warningMessNcIdent").modal("show");
        } else {
            if (data.ncMutipleReceiversList) {
                this.assocaitedReceiversGridData = data.ncMutipleReceiversList;
            } else {
                this.assocaitedReceiversGridData = [];
            }
            this.isNcUpdating = true;
            this.getNcRecordInfo();
        }
    }

    // Multiple WorkOrders
    openAssociatedWorkOrdersForm() {
        //let self = this;
        if (!this.isNullOrEmpty(this.ncRecord.workOrder) && !this.domain.isNcCreating) {
            this.cleanupAssocWO();
            angular.element('#associatedWorkOrders').modal('show');
            this.getAssociatedWo();
        }
    }

    getAssociatedWo() {
        if (this.ncRecord && this.ncRecord.ncsn) {
            let params = {
                "ncsn":         this.ncRecord.ncsn,
                "businessUnit": this.ncRecord.businessUnit
            };

            this.dataService.getAssociatedWorkOrders(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessNcIdent').modal('show');
                } else {
                    this.associatedWoListGridConfig = this.getAssociatedWoGridConfig();
                    this.addingAssociatedWO = true;
                    this.associatedWoListGridData = data.data.workOrderList ? data.data.workOrderList : [];
                    this.assocWoCount = this.associatedWoListGridData.length;
                    this.assocWoIndex = 0;
                    self.repaintGrid = true;
                    // lock workorder field
                    if (this.lookUpUIElementById) {
                        if (this.associatedWoListGridData.length > 0) {
                            this.lookUpUIElementById.workOrder.isReadOnly = true;
                        } else {
                            if (!this.isStatusViewOnly) {
                                this.lookUpUIElementById.workOrder.isReadOnly = false;
                            }
                        }
                    }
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
            gridSelectRowsByIndexes(this.associatedWoListGridContainer, [ this.assocWoIndex ]);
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
        this.domain.findFormLoaded.workOrder = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this, this.ncRecord.ncSerials == 'T' ? "S" : "", null, this.ncRecord.ncPn);
        }, 0);
    }

    addNewAssociatedWO(workOrder) {
        let self = this;
        let alreadyExists = (workOrder.workOrder == self.ncRecord.workOrder);
        self.associatedWoListGridData.forEach(function (element) {
            $log.info(element.workOrder);
            if (element.workOrder == workOrder.workOrder) {
                alreadyExists = true;
            }
        });

        if (!alreadyExists) {
            self.assocWo = workOrder;
            self.woQtyToAdd = workOrder.orderQty;

            if (this.ncRecord.ncSerials == "F") {
                if (self.ncType.adjustNcQtyToWoQty == "T") {
                    self.appendAssocWO(self.assocWo);
                    this.updateAssociatedWO(null, null);
                } else {
                    self.woQtyMax = workOrder.orderQty;
                    angular.element('#assocWoQty').modal('show');
                }
            } else {
                if (this.ncType.autoAllocateWoSn == "F") {
                    this.openAllocateDeallocateWorkOrderModal(self.assocWo.workOrder, true);
                } else {
                    this.autoAllocateWorkOrderTracebility(this.assocWo.workOrder);
                }
            }
        }
    }

    assocWoQtyAccept() {
        angular.element('#assocWoQty').modal('hide');
        this.appendAssocWO(this.assocWo);
        this.updateAssociatedWO(null, null);
    }

    appendAssocWO(workOrder) {
        let element = {
            "workOrder":      workOrder.workOrder,
            "partNumber":     workOrder.partNumber,
            "partRevision":   workOrder.partRevision,
            "orderQty":       workOrder.orderQty,
            "project":        workOrder.project,
            "planner":        workOrder.planner,
            "subjobNum":      workOrder.subjobNum,
            "customerId":     workOrder.customerId,
            "acctClassCode":  workOrder.acctClassCode,
            "workOrderType":  workOrder.workOrderType,
            "woOffset":       workOrder.woOffset,
            "woPriority":     workOrder.woPriority,
            "workSupervisor": workOrder.workSupervisor,
            "businessUnit":   workOrder.businessUnit,
            "addedWoQty":     this.woQtyToAdd,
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
    }

    changeDatesToDbCompatibleFormat(ncRecord) {
        if (ncRecord.ncDateCreat) {
            ncRecord.ncDateCreat = this.dateToFrmtDateDetailed(ncRecord.ncDateCreat);
        } else {
            ncRecord.ncDateCreat = $('#ncDateCreat').val() ? $('#ncDateCreat').val() : null;
        }
        if (ncRecord.dueDate) {
            ncRecord.dueDate = this.dateToFrmtDate(ncRecord.dueDate);
        } else {
            ncRecord.dueDate = $('#dueDate').val() ? $('#dueDate').val() : null;
        }
    }

    openAllocateDeallocateWorkOrderModal(workOrder, defaultAssigned) {
        this.tracebilityMode = 'WO';

        let params = {
            "partNumber":   this.ncRecord.ncPn,
            "workOrder":    workOrder,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.findSerialAssignList(params).then(data => {
            $log.info("findSerialAssignList: ", data);
            if (data.data.message) {
                this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                angular.element('#warningMessNcIdent').modal('show');
            } else {
                this.traceGridConfig = this.getTraceableGridConfig(this.tracebilityMode);
                this.assignGridConfig = this.getTraceableGridConfig(this.tracebilityMode);
                if (defaultAssigned) {
                    //Keep scrapped serial at left side
                    this.traceGridData = [];
                    this.traceGridData = data.data.serialAssignList.filter(function (x) {
                        return x.isScrapped == true;
                    });
                    this.traceGridDataIndexMap = this.traceGridData.map(function (x) {
                        return x.serialnum;
                    });
                    //Keep rest serials to the right
                    this.assignGridData = data.data.serialAssignList.filter(function (x) {
                        return x.isScrapped == false;
                    });
                    this.assignGridDataIndexMap = this.assignGridData.map(function (x) {
                        return x.serialnum;
                    });
                    angular.element("#allocateDeallocateTraceableModal").modal("show");
                } else {
                    this.traceGridData = data.data.serialAssignList;
                    this.traceGridDataIndexMap = this.traceGridData.map(function (x) {
                        return x.serialnum;
                    });
                    this.assignGridData = [];
                    //Autoselect serial if only 1 is available
                    if (this.traceGridData && this.traceGridData.length == 1 && this.traceGridData[0].isScrapped == false && this.assignGridData.length == 0) {
                        this.assignGridData = data.data.serialAssignList;
                        this.assignGridDataIndexMap = this.assignGridData.map(function (x) {
                            return x.serialnum;
                        });
                        this.traceGridData = [];
                        this.traceGridDataIndexMap = [];
                        this.saveAllocateDeallocateTraceable();
                    } else {
                        angular.element("#allocateDeallocateTraceableModal").modal("show");
                    }
                }
            }
        });
    }

    saveWorkOrderTracebility() {
        $log.info("saveWorkOrderTracebility");
        let selectedNcLetterLines = [];
        let dataGrid = getGridInstance(this.selectNcLetterContainer);
        let selectedNcLineRows = dataGrid.getSelectedRowsData();
        if (selectedNcLineRows && selectedNcLineRows.length > 0) {
            for (let i = 0; i < selectedNcLineRows.length; i++) {
                selectedNcLetterLines.push(selectedNcLineRows[i].ncLetter);
            }
        }

        let serialNumbers = [];
        if (this.assignGridData && this.assignGridData.length > 0) {
            for (let i = 0; i < this.assignGridData.length; i++) {
                serialNumbers.push(this.assignGridData[i].serialnum);
            }
        }

        if (this.domain.isNcCreating && this.isSfeLinkedSerializedNc()) {
            this.addLinkedSerials(serialNumbers);
        } else {
            this.woQtyToAdd = this.assignGridData.length;
            if ( this.assocWo ) {
                this.assocWo.addedWoQty = this.woQtyToAdd;
                this.appendAssocWO(this.assocWo);
            }
            this.updateAssociatedWO(selectedNcLetterLines, serialNumbers);
        }
    }

    autoAllocateWorkOrderTracebility(workOrder) {
        $log.info("autoAllocateWorkOrderTracebility");
        let params = {
            "partNumber":   this.ncRecord.ncPn,
            "workOrder":    workOrder,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.findSerialAssignList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessNcIdent').modal('show');
            } else {
                let serials = data.data.serialAssignList;
                let serialNumbers = [];
                for (let i = 0; i < serials.length; i++) {
                    serialNumbers.push(serials[i].serialnum);
                }
                if (this.isSfeLinkedSerializedNc()) {
                    this.addLinkedSerials(serialNumbers);
                } else {
                    let selectedNcLetterLines = [];
                    if (this.ncData.nclines && this.ncData.nclines.length > 0) {
                        selectedNcLetterLines.push(this.ncData.nclines[0].ncLetter);
                    }
                    this.appendAssocWO(this.assocWo);
                    this.updateAssociatedWO(selectedNcLetterLines, serialNumbers);
                }
            }
        });
    }

    addLinkedSerials(serialNumbers) {
        let qty = serialNumbers.length;
        this.ncRecord.ncQtyNc = qty;
        this.serialsAlreadyAssigned = (qty > 0);
        this.isTraceBySerial = true;
        for (let i = 0; i < serialNumbers.length; i++) {
            this.createAndUpdateNcSerialMasterList( serialNumbers[i], null, null, null, 1, 0);
        }
    }

    updateAssociatedWO(selectedNcLetterLines, serialNumbers) {
        let params = {
            "ncsn":                  this.ncRecord.ncsn,
            "businessUnit":          this.userData.businessUnit,
            "workOrder":             this.assocWo.workOrder,
            "workOrderList":         this.associatedWoListGridData,
            "selectedNcLetterLines": selectedNcLetterLines,
            "traceabilityList":      serialNumbers,
            "isSerialized":          (this.ncRecord.ncSerials == 'T')
        };

        this.ncIdentificationService.updateAssociatedWorkOrders(params).then(data => {
            if (data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessNcIdent').modal('show');
            } else {
                this.associatedWoListGridData = data.workOrderList ? data.workOrderList : [];

                if (this.lookUpUIElementById) {
                    if (this.associatedWoListGridData.length > 0) {
                        this.lookUpUIElementById.workOrder.isReadOnly = true;
                    } else {
                        if (!this.isStatusViewOnly) {
                            this.lookUpUIElementById.workOrder.isReadOnly = false;
                        }
                    }
                }

                let reqParams = {
                    "ncnumber":       this.ncRecord.ncnumber,
                    "loginId":        this.userData.loginId,
                    "businessUnit":   this.userData.businessUnit,
                    "ncsn":           this.ncRecord.ncsn,
                    "siteCode":       this.ncRecord.siteCode,
                    "supplierNumber": this.ncRecord.ncSupplier,
                    "securityGroups": this.userData.securityGroups
                };
                this.ncIdentificationService.getNcRecord(reqParams).then(ncData => {
                    if (ncData.message) {
                        this.warningMessage = ncData.message;
                        angular.element('#warningMessNcIdent').modal('show');
                    } else {
                        let self = this;
                        self.dataLoading = true;
                        if (ncData) {
                            this.domain.setNcData(ncData);
                            this.ncData = this.domain.getNcData();
                            this.ncRecord = ncData.ncRecord;
                            this.setHoldRelData();
                            this.updateWithNcRecord(this.ncRecord);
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

    disableNcQtyFld() {
        if (this.ncRecord && this.ncRecord.ncsn > 0 &&
                (this.ncRecord.ncSerials == "T" ||
                    (this.ncRecord.ncStatus == "NEW"
                    && this.ncRecord.modLinkFrom
                    && this.ncRecord.modLinkFrom != "INT"
                    && this.ncRecord.modLinkFrom != "NC")
                )
        ) {
            this.lookUpUIElementById.ncQtyNc.isReadOnly = true;
        }
    }

    openManufacturerFindForm() {
        this.domain.findFormLoaded.manufacturer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#manufacturerQuery').modal('show');
            openManufacturerFindForm(this);
        }, 0);
    }

    manufacturerFindFormGridClickOK(selectedRow) {
        angular.element('#manufacturerQuery').modal('hide');
        this.ncRecord.manufacturer = selectedRow[0].manufacturer;
    }

    displayErrorMessage(message) {
        this.warningMessage = message;
        angular.element('#warningMessNcIdent').modal('show');
    }

    openNcTypeChangeModal() {
        // let parentScope = this.$scope.$parent.$parent.vm;
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs( this.ncTypeUpdateListGridContainer );
        this.ncTypeListGridConfig.onRowClick = ( e ) => {
            if ( gridDoubleClick( e ) ) {
                this.changeDocumentType();
            }
        };
        let typeSrClass = this.domain.isShopFloorNc ? "P" : "";
        let modLinkFrom = (this.ncRecord.modLinkFrom && this.ncRecord.modLinkFrom.length > 0) ? this.ncRecord.modLinkFrom : "NC";

        this.ncIdentificationService.getNcTypeList( modLinkFrom, typeSrClass )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.ncTypeListGridData = data.ncTypeList;
                    for (let i = 0; i < this.ncTypeListGridData.length; i++) {
                        if (this.ncTypeListGridData[i].typeCode == this.ncRecord.ncType) {
                            this.ncTypeListGridData.splice(i, 1);
                            break;
                        }
                    }
                    angular.element( '#NcTypeChange' ).modal( 'show' );
                    // this.updateNcType = true;
                }
            } );
    }

    changeDocumentType( confirm ) {
        angular.element( '#NcTypeChange' ).modal( 'hide' );
        angular.element( '#warningMessYesNoNcTypeChangeWarning' ).modal( 'hide' );
        if ( confirm ) {
            let dataGrid = getGridInstance( this.ncTypeUpdateListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData( 0 );
            if ( selectedRows.length > 0 ) {
                let ncType = selectedRows[0];
                this.domain.setNcType( ncType );
                this.domain.ncTypeObject = ncType;
                this.domain.ncTypeModified = true;
                // this.navigateToIdentification( null, true);
                this.ncRecord.ncnumber = this.ncRecord.ncnumber.replace(this.ncRecord.ncType, ncType.typeCode);
                this.ncRecord.ncType = ncType.typeCode;
                this.ncRecord.ncTypeRev = ncType.typeRev;
                this.ncType = this.domain.getNcType();
                super.setHeaderInfo(this.ncRecord, this.parentScope);
                this.dataModified();
                this.loadUILayout();
            }
        } else {
            this.warningMessage = this.vari[0].NC_TYPE_CHANGE_WARNING;
            angular.element( '#warningMessYesNoNcTypeChangeWarning' ).modal( 'show' );
        }
    }

    findPartNumberDetails () {
        //angular.element( '#fpnumResult' ).trigger( 'click' );
        if (this.loadedPn !== this.ncRecord.ncPn) {
            if (this.ncRecord.ncPn) {
                this.partNumberQueryData = [];
                let params = {
                    "partNumber":                  this.ncRecord.ncPn ? ( this.ncRecord.ncPn ).toUpperCase() : this.ncRecord.ncPn,
                    "businessUnit":                this.userData.businessUnit,
                    "fetchFlowableCustomElements": true
                };
                this.dataService.getItemMaster( params ).then( data =>{
                    if (data.data.itemMaster) {
                        this.partInfoFromItemMaster(data.data.itemMaster, null, data.data.flowableCustomElements);
                    }
                } );
            } else {
                this.partInfoFromItemMaster({});
            }
        }
    }

    holdNc() {
        this.warningMessage = this.vari[0].YES_NO_SELECTED_NC_HOLD;
        angular.element( '#warningMessYesNoNcHoldWarning' ).modal( 'show' );
    }

    yesHoldNc() {
        let ncHoldRelParams = {};
        ncHoldRelParams.ncsn = this.ncRecord.ncsn;
        ncHoldRelParams.isOnHold = 'T';
        ncHoldRelParams.whoModified = this.userData.loginId;
        ncHoldRelParams.businessUnit = this.userData.businessUnit;
        this.dataService.getCurrentDBTime().then( result => {
            let currentDate = new Date( result.data.currentDate );
            ncHoldRelParams.dateModified = this.dateToFrmtDateDetailed(currentDate);
            this.holdOrrelNc(ncHoldRelParams);
            angular.element( '#warningMessYesNoNcHoldWarning' ).modal( 'hide' );
        } );
    }

    releaseHoldNc() {
        this.warningMessage = this.vari[0].YES_NO_SELECTED_RELEASE_NC_HOLD;
        angular.element( '#warningMessYesNoReleaseNcHoldWarning' ).modal( 'show' );
    }

    yesReleaseHoldNc() {
        let ncHoldRelParams = {};
        ncHoldRelParams.ncsn = this.ncRecord.ncsn;
        ncHoldRelParams.isOnHold = 'F';
        ncHoldRelParams.whoModified = this.userData.loginId;
        ncHoldRelParams.businessUnit = this.userData.businessUnit;
        this.dataService.getCurrentDBTime().then( result => {
            let currentDate = new Date( result.data.currentDate );
            ncHoldRelParams.dateModified = this.dateToFrmtDateDetailed(currentDate);
            this.holdOrrelNc(ncHoldRelParams);
            angular.element( '#warningMessYesNoReleaseNcHoldWarning' ).modal( 'hide' );
        } );
    }

    holdOrrelNc(req) {
        let params = {};
        params.ncHoldRel = req;
        this.ncIdentificationService.holdOrRelNc(params)
            .then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    this.handleValidationErrors(message);
                } else {
                    this.isNcUpdating = true;
                    this.domain.isNcUpdating = true;
                    this.domain.isNcHoldOrRelUpdating = true;
                    this.saveNcDataToDb();
                }
            });
    }

    changeWorkCenter() {
        this.dataModified();
        if (this.ncRecord.workCenter && this.ncRecord.workCenter != "" && this.ncRecord.workCenter != null) {
            let params = {
                "workCenter":   this.ncRecord.workCenter,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findWorkCenterList(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    if (data.data.workCenterList && data.data.workCenterList.length > 0) {
                        this.ncRecord.workCenterDesc = data.data.workCenterList[0].wcDesc;
                    } else {
                        this.ncRecord.workCenterDesc = "";
                    }
                }
            });
        } else {
            this.ncRecord.workCenterDesc = "";
        }
    }

    // Handle creating NC from other mods

    handleIncomingDataFromOtherModule() {
        switch (this.stateParams.fromModule) {
            case "RI":
            case "SN":
            case "GT_PROCESS":
            case "GT_REPAIR":
            case "DM":
            case "IP":
                this.initializeDataToCreateNcFromRI();
                break;
            default:
                break;
        }
    }

    handleCreatedNcRecordFromOtherMods() {
        switch (this.stateParams.fromModule) {
            case "RI":
                this.handleCreatedNcRecordFromRI(this.ncRecord);
                break;
            case "GT_PROCESS":
            case "GT_REPAIR":
                this.handleCreatedNcRecordFromGTRepair(this.ncRecord);
                break;
            case "DM":
                this.handleCreatedNcRecordFromRI(this.ncRecord, true);
                break;
            case "SN":
                this.handleCreatedNcRecordFromSNTraceableElemTrans(this.ncRecord);
                break;
            default:
                break;
        }
    }

    initializeDataToCreateNcFromRI() {
        this.domain.isNcCreating = true;
        this.domain.isNcCreateInit = true;
        this.domain.isNcUpdating = false;
        this.domain.ncTypeModified = false;
        if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn) {
            this.unlockNc(this.domain.getNcData().ncRecord.ncsn);
        }
        if (this.domain.getPwadmin().allowViewWdPriorToWcl == 'F') {
            $('#ncDisposition').hide();
        }
        this.domain.setSelectedListRow(null);
        this.domain.clear();
        this.domain.setNcType(this.stateParams.ncType);
        this.domain.ncTypeObject = this.stateParams.ncType;
    }

    assignDatafromOtherModToNc() {
        switch (this.stateParams.fromModule) {
            case "RI":
            case "GT_PROCESS":
            case "GT_REPAIR":
            case "SN":
            case "DM":
            case "IP":
                this.setRiDataToNc();
                break;
            default:
                break;
        }
    }

    setRiDataToNc() {
        this.ncRecord = this.stateParams.ncDataInfo.ncRecordParams.nonconformance;
        this.isTraceBySerial = this.stateParams.ncDataInfo.ncRecordParams.isSerialized;
        this.isTraceByLotDateHeat = this.stateParams.ncDataInfo.ncRecordParams.isLotControlled;
        this.serialMasterList = this.stateParams.ncDataInfo.ncRecordParams.serialMaster;
        this.serialCreateList = this.stateParams.ncDataInfo.ncRecordParams.serialCreate;
        this.ncLineList = this.stateParams.ncDataInfo.ncRecordParams.ncLineList;
        this.loadCustomDataFromOtherModule = true;
        this.saveCustomDataFromOtherModule = true;
        this.loadPartNumberDetails(this.ncRecord.ncPn, true);

        if (this.stateParams.fromModule == "GT_REPAIR" && this.ncRecord.ncToolNum ) {
            this.getGtMasterRecord(this.ncRecord.ncToolNum);
        }

        if (this.stateParams.fromModule == "RI" && (this.isTraceBySerial || this.isTraceByLotDateHeat)) {
            this.traceByLotGridData = [];
            this.traceBySerialGridData = [];
            for (let i = 0; i < this.serialMasterList.length; i++) {
                let element = {
                    "serialNumber": this.serialMasterList[i].serialNumber,
                    "lotCode":      this.serialMasterList[i].lotCode  || null,
                    "dateCode":     this.serialMasterList[i].dateCode || null,
                    "heatCode":     this.serialMasterList[i].heatCode || null,
                    "quantity":     this.serialMasterList[i].quantity || 1,
                    "transactSn":   0
                };
                this.traceByLotGridData.push(element);
                this.traceBySerialGridData.push(element);
            }
        }

        if (this.stateParams.fromModule == "SN" && (this.isTraceBySerial)) {
            this.traceBySerialGridData = [];
            for (let i = 0; i < this.serialMasterList.length; i++) {
                let element = {
                    "serialNumber": this.serialMasterList[i].serialNumber,
                    "lotCode":      this.serialMasterList[i].lotCode  || null,
                    "dateCode":     this.serialMasterList[i].dateCode || null,
                    "heatCode":     this.serialMasterList[i].heatCode || null,
                    "quantity":     this.serialMasterList[i].quantity || 1,
                    "transactSn":   0
                };
                this.traceBySerialGridData.push(element);
            }
        }
    }

    handleCreatedNcRecordFromRI(ncRecord, isFromDM) {
        let letterFieldName = this.stateParams.ncDataInfo.letterFieldName;
        let selectLinesNotSerialNumbers = this.stateParams.ncDataInfo.selectLinesNotSerialNumbers;
        let selectedLetters = this.stateParams.ncDataInfo.selectedLetters;
        let parentLines = this.stateParams.ncDataInfo.parentLines;
        let ncLineList = [];
        for (let j = 0; j < parentLines.length; j++) {
            if (selectLinesNotSerialNumbers ||
               (selectedLetters[0] && parentLines[j][letterFieldName] == selectedLetters[0][letterFieldName])) {
                ncLineList.push(this.getNcLineItem(ncRecord.ncsn, j, this.userData.businessUnit,
                    parentLines[j].processCode, parentLines[j].defectLocation, parentLines[j].defectCode,
                    parentLines[j].ncDesc, parentLines[j].ncInvestigation, parentLines[j].attachmentGrp)); //TODO
            }
        }
        if (ncLineList.length > 0) {
            let param_B = {
                "ncLineList":   ncLineList,
                "ncsn":         ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            return this.dataService.saveNcDiscrepancy(param_B)
                .then(data1 => {
                    data1 = data1.data;
                    $log.info('Received: ', data1);
                    let message = data1.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        }
                        angular.element('#warningMessNcIdent').modal('show');
                    } else {
                        if (!isFromDM) {
                            this.createLinkedNcFromRICallback(ncRecord);
                        }
                        // parentScope.createLinkedNcCallback(ncRecord, this.selectedLetters);
                    }
                });
        } else {
            if (!isFromDM) {
                this.createLinkedNcFromRICallback(ncRecord);
            }
            // parentScope.createLinkedNcCallback(ncRecord, this.selectedLetters);
        }
    }

    handleCreatedNcRecordFromGTRepair(ncRecord) {
        let letterFieldName = this.stateParams.ncDataInfo.letterFieldName;
        let selectLinesNotSerialNumbers = this.stateParams.ncDataInfo.selectLinesNotSerialNumbers;
        let selectedLetters = this.stateParams.ncDataInfo.selectedLetters;
        let parentLines = this.stateParams.ncDataInfo.parentLines;
        let ncLineList = [];
        for (let j = 0; j < parentLines.length; j++) {
            if (selectLinesNotSerialNumbers ||
               (selectedLetters[0] && parentLines[j][letterFieldName] == selectedLetters[0][letterFieldName])) {
                ncLineList.push(this.getNcLineItem(ncRecord.ncsn, j, this.userData.businessUnit,
                    parentLines[j].processCode, parentLines[j].defectLocation, parentLines[j].defectCode,
                    parentLines[j].ncDesc, parentLines[j].ncInvestigation, parentLines[j].attachmentGrp)); //TODO
            }
        }
        if (ncLineList.length > 0) {
            let param_B = {
                "ncLineList":   ncLineList,
                "ncsn":         ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            return this.dataService.saveNcDiscrepancy(param_B)
                .then(data1 => {
                    data1 = data1.data;
                    $log.info('Received: ', data1);
                    let message = data1.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        }
                        angular.element('#warningMessNcIdent').modal('show');
                    } else {
                        this.createLinkedNcFromGTRepairCallback(ncRecord);
                        // parentScope.createLinkedNcCallback(ncRecord, this.selectedLetters);
                    }
                });
        } else {
            this.createLinkedNcFromGTRepairCallback(ncRecord);
            // parentScope.createLinkedNcCallback(ncRecord, this.selectedLetters);
        }
    }

    handleCreatedNcRecordFromSNTraceableElemTrans(ncRecord) {
        let letterFieldName = this.stateParams.ncDataInfo.letterFieldName;
        let selectLinesNotSerialNumbers = this.stateParams.ncDataInfo.selectLinesNotSerialNumbers;
        let selectedLetters = this.stateParams.ncDataInfo.selectedLetters;
        let parentLines = this.stateParams.ncDataInfo.parentLines;
        let ncLineList = [];
        for (let j = 0; j < parentLines.length; j++) {
            if (selectLinesNotSerialNumbers ||
               (selectedLetters[0] && parentLines[j][letterFieldName] == selectedLetters[0][letterFieldName])) {
                ncLineList.push(this.getNcLineItem(ncRecord.ncsn, j, this.userData.businessUnit,
                    parentLines[j].processCode, parentLines[j].defectLocation, parentLines[j].defectCode,
                    parentLines[j].ncDesc, parentLines[j].ncInvestigation, parentLines[j].attachmentGrp)); //TODO
            }
        }
        if (ncLineList.length > 0) {
            let param_B = {
                "ncLineList":   ncLineList,
                "ncsn":         ncRecord.ncsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            return this.dataService.saveNcDiscrepancy(param_B)
                .then(data1 => {
                    data1 = data1.data;
                    $log.info('Received: ', data1);
                    let message = data1.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        }
                        angular.element('#warningMessNcIdent').modal('show');
                    } else {
                        this.createLinkedNcFromSNTraceableElemTransCallback(ncRecord);
                        // parentScope.createLinkedNcCallback(ncRecord, this.selectedLetters);
                    }
                });
        } else {
            this.createLinkedNcFromSNTraceableElemTransCallback(ncRecord);
            // parentScope.createLinkedNcCallback(ncRecord, this.selectedLetters);
        }
    }

    getNcLineItem(ncsn, currentNumber, businessUnit, processCode, defectLocation, defectCode, ncDesc, ncInvestigation, attachmentGrp) {
        let ncLineItem = {
            "attachmentGrp":              attachmentGrp ? attachmentGrp : 0,
            "attachmentGrpInvestigation": 0,
            "businessUnit":               businessUnit,
            "canumber":                   "",
            "causeCode":                  "",
            "causeCodeDescription":       "",
            "childDocNcsn":               0,
            "complainCode":               "",
            "defectCode":                 defectCode ? defectCode : '',
            "defectCodeDescription":      "",
            "defectLocation":             defectLocation ? defectLocation : '',
            "defectQty":                  0,
            "detailTaskPlanReq":          "F",
            "dispPn":                     "",
            "dispPnSn":                   "",
            "disposition":                "",
            "investigationMtsn":          0,
            "isAttachmentRevised":        "F",
            "isInvestAttachmentRevised":  "F",
            "isInvestTextRevised":        ncInvestigation ? 'T' : 'F',
            "isLetterDeleted":            "F",
            "isPopupRevised":             "F",
            "isTextRevised":              ncDesc ? 'T' : 'F',
            "lineQty":                    0,
            "loginid":                    null,
            "modLinkFrom":                null,
            "modLinkSn":                  0,
            "ncDesc":                     ncDesc ? ncDesc : '',
            "ncInvestigation":            ncInvestigation ? ncInvestigation : '',
            "ncLetter":                   this.getLetterFromNumber(currentNumber),
            "ncLetterOrd":                0,
            "nclineMtsn":                 0,
            "ncsn":                       ncsn,
            "ndate":                      null,
            "popupComplete":              "F",
            "preDispCodeDescription":     "",
            "processCode":                processCode ? processCode : '',
            "processCodeDescription":     "",
            "referenceDesignator":        null,
            "revision":                   1
        };
        return ncLineItem;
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

    createLinkedNcFromRICallback(ncRecord) {
        let selectedFailedCriteria = this.stateParams.ncDataInfo.selectedFailedCriteria;
        for (let criterion of selectedFailedCriteria) {
            criterion.childNcsn = ncRecord.ncsn;
        }
        this.saveMultiRow(selectedFailedCriteria);
        this.saveRiTransactForTraceable();
        this.getNcRecordInfoAfterDescrpCreation();
    }

    createLinkedNcFromSNTraceableElemTransCallback() {
        this.getNcRecordInfoAfterDescrpCreation();
    }

    createLinkedNcFromGTRepairCallback() {
        this.getNcRecordInfoAfterDescrpCreation();
    }

    navigateToParentDoc() {
        if (this.ncRecord && this.ncRecord.modLinkSn && this.ncRecord.modLinkFrom) {
            switch (this.ncRecord.modLinkFrom) {
                case "NC":
                    this.navigateToChildNc();
                    break;
                case "RI"://Or any other module
                    //TODO
                    break;
                default:
                    break;
            }
        }
    }

    navigateToChildNc() {
        if (this.ncRecord.modLinkSn) {
            this.$state.go('app.nonconformance.ncidentification', { "ncsn": this.ncRecord.modLinkSn, "stateToReturn": this.$state.current.name });
        }
    }

    saveRiTransactForTraceable() {
        // let serialNumberArray = this.stateParams.ncDataInfo.ncRecordParams.serialMaster.map(row=> row.serialNumber);
        let tranactList = this.stateParams.ncDataInfo.transactionList;
        if (tranactList && tranactList.length > 0 ) {
            for (let transRec of  tranactList) {
                transRec.riNcsn = this.ncRecord.ncsn;
            }
            let parentRecord = this.stateParams.ncDataInfo.parentRecord;
            let updateRiTransactList = {
                "transactList": tranactList,
                "businessUnit": parentRecord.businessUnit,
                "risn":         parentRecord.risn
            };
            this.dataService.saveRiTransactListFromNC(updateRiTransactList);
        }
    }

    saveMultiRow(rowData) {
        let parentRecord = this.stateParams.ncDataInfo.parentRecord;
        let deferred = this.$q.defer();

        if (!rowData || rowData.length == 0) {
            deferred.resolve([]);
            return deferred;
        }

        let saveInspectionRowRequestDTO = {
            "risn":                 parentRecord.risn,
            "businessUnit":         parentRecord.businessUnit,
            "riCriteriaRecords":    [],
            "userAcceptedWarnings": []
        };
        let saveChecks = {
            "isNewCriteriaRow":             false,
            "isNewMeasurement":             false,
            "isTextRevised":                false,
            "isBlankInstRevised":           false,
            "isSuppressedCriteriaClearing": false
        };
        for (let i = 0; i < rowData.length; i++) {
            if (rowData[i]) {
                if (!rowData[i].isNewCriteriaRow) {
                    rowData[i].isNewCriteriaRow = false;
                }
                if (!rowData[i].isNewMeasurement) {
                    rowData[i].isNewMeasurement = false;
                }
                if (!rowData[i].isTextRevised) {
                    rowData[i].isTextRevised = false;
                }
                if (!rowData[i].isBlankInstRevised) {
                    rowData[i].isBlankInstRevised = false;
                }
                if (!rowData[i].isSuppressedCriteriaClearing) {
                    rowData[i].isSuppressedCriteriaClearing = false;
                }
            }
        }
        for (let i = 0; i < rowData.length; i++) {
            if (rowData[i]) {
                saveInspectionRowRequestDTO.isCriteriaRowSaving = true;

                // rowData[i] = lodash.merge({}, saveChecks, rowData[i]); //set some defaults.
                saveInspectionRowRequestDTO.riCriteriaRecords.push(lodash.merge({}, saveChecks, rowData[i]));
            }
            $log.info('this.saveInspectionRowRequestDTO', saveInspectionRowRequestDTO);
            //$log.info('this.rowDelta', this.rowDelta); //could be useful
        }

        this.dataService.riSaveRiCriteriaList(saveInspectionRowRequestDTO).then(data => {
            let result = data.data;
            if (!result.message) {
                deferred.resolve(true);
            }
        });
        return deferred.promise;
    }

    getNcRecordInfoAfterDescrpCreation(ncNumber, ncsn) {
        let reqParams = {
            "ncnumber":       ncNumber ? ncNumber : this.ncRecord.ncnumber,
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "ncsn":           ncsn ? ncsn : this.ncRecord.ncsn,
            "siteCode":       this.ncRecord.siteCode,
            "supplierNumber": this.ncRecord.ncSupplier,
            "securityGroups": this.userData.securityGroups
        };

        return this.ncIdentificationService.getNcRecord(reqParams)
            .then(ncData => {
                $log.info("getNcRecord: ", ncData);
                if (ncData.message) {
                    this.warningMessage = ncData.message;
                    angular.element('#warningMessNcIdent').modal('show');
                } else {
                    //let self = this;
                    if (this.ncRecord.ncsn || ncsn) {
                        this.domain.setNcData(ncData);
                        this.ncData = this.domain.getNcData();
                    }
                    super.navigateToPage('ncdiscrepancy');
                }
            });
    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.ncRecord.ncSupplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.ncRecord.siteCode);
    }

    partNumberDrillDownOpen() {
        this.showInfoDrilldownFrom(this.ncRecord.ncPn, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    drillDownOwner() {
        this.showInfoDrilldownFrom(this.ncRecord.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            this.domain.findFormLoaded.infoDrillDown = true;
            this.timeout(() => {
                showInfoDrilldown(this, caption, params);
            }, 0);
        }
    }

    showHideQtySection() {
        setTimeout(()=>{
            this.isQtySectionVisible = this.quantityView && this.quantityView.length > 0;
        });
    }

    isPriorityReadOnly() {
        let result = false;
        if (this.isShopFloorNcViewOnly() || this.getIsStatusViewOnly()) {
            result = true;
        } else if (this.ncRecord && this.ncType) {
            if (this.ncPwAdmin && this.ncPwAdmin.allowMaintainPriority == "T" ) {
                result = true;
            }
            if (this.checkEditableAccess(this.ncType.editNcPriorityWoReverse, allStatusList) == "T") {
                result = true;
            }
        } else {
            result = true;
        }
        return result;
    }

    isDueDateReadOnly() {
        if (this.isShopFloorNcViewOnly() || this.getIsStatusViewOnly()) {
            return true;
        } else if (this.ncRecord && this.ncType) {
            if (this.ncType.editDateDueWoReverse == "F" && this.ncRecord.ncStatus != "NEW" && this.ncRecord.ncStatus != "SPR" && this.ncRecord.ncStatus != "WPD") {
                return true;
            } else if (this.ncType.editDateDueWoReverse == "T" && this.ncRecord.ncStatus != "CLS" && this.ncRecord.ncStatus != "NEW" && this.ncPwAdmin.alwEditWoRev == "F") {
                return true;
            } else if (this.ncType.editDateDueWoReverse == "T" && this.ncRecord.ncStatus == "CLS" && this.ncPwAdmin.alwEditWoRevCls == "F") {
                return true;
            } else {
                return false;
            }
        } else {
            return true;
        }
    }

    isFieldReadOnly(field) {
        if (this.isShopFloorNcViewOnly() || this.getIsStatusViewOnly()) {
            return true;
        } else if (this.ncRecord && this.ncType && this.ncPwAdmin) {
            if (this.ncRecord.ncStatus === 'NEW') return false;
            let pwadminFlag = this.ncRecord.ncStatus == 'CLS' ? this.ncPwAdmin.alwEditWoRevCls : this.ncPwAdmin.alwEditWoRev;
            return this.domain.isNcCreating ? false : !(pwadminFlag == 'T' && this.ncType[field] == 'T');
        } else {
            return true;
        }
    }

    openOwnerFindForm() {
        this.domain.findFormLoaded.owner = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this);
        }, 0);
    }

    isNcPopulatedFromRI() {
        return this.ncRecord.modLinkFrom == "RI" && !this.isNullOrEmpty(this.ncRecord.modLinkSn);
    }

    isNcPopulatedFromIP() {
        return this.ncRecord.modLinkFrom == "IP" && !this.isNullOrEmpty(this.ncRecord.modLinkSn);
    }
    getNcSerialListGridConfigs(containerName) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncIdentificationService.getNcSerialListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        return gridConfig;
    }

    openToolNumberFindForm() {
        this.domain.findFormLoaded.toolNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#assetNumberQuery').modal('show');
            openAssetNumberFindForm(this);
        }, 0);
    }

    assetNumberFindFormGridClickOK(selectedRow) {
        angular.element('#assetNumberQuery').modal('hide');
        this.ncRecord.ncToolNum = selectedRow[0].toolNum;
        this.ncRecord.ncToolDesc = selectedRow[0].toolNumDesc;
        this.dataModified();
    }

    getPartcriticalityList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rstatus":      'A'
        };

        return this.dataService.listPartCriticalities(params).then(result => result.data).then(data => {
            if (data.partCriticalityList) {
                data.partCriticalityList.forEach(code => {
                    let item = {
                        "id":   code.partCriticalityCode,
                        "name": `${code.partCriticalityCode} - ${code.partCriticalityDesc}`
                    };
                    this.partCriticalityList.push(item);
                });
                return this.partCriticalityList.sort((a, b) => (a.name > b.name) ? 1 : -1);
            }
        });
    }
}

export default NcIdentificationController;
