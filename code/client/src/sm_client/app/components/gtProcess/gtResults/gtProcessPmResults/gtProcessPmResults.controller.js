// LINT_TAG 3338E19B6F46CDB86ACFEC03557D2504C2BE5256DE468039130816A43E6CE69E
'use strict';
import $log from 'hlog';
import GtResultController from '../gtResults.controller';
import GridController, { gridDoubleClick } from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridGetRowIndexByKey,
    gridDeleteRow
} from '../../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openStandardTextFindForm } from '../../../common/standardTextFindForm/standardTextFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openLinkedNcCreationPrompt } from '../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt.controller';
import { openMaintenanceDetails } from '../../../gageAndTool/common/maintenanceDetails/maintenanceDetails.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';

class GtProcessPmResultsController extends GtResultController {
    constructor(gtProcessPmResultsService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout, gtprocessservice, $compile, messageDialogBoxService, notificationService) {
        super("gtProcessPmResults", dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $timeout, gtprocessservice, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.gtProcessPmResultsService = gtProcessPmResultsService;
        this.$compile = $compile;
        // this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtprocessdomain;
        this.stdToolNumGridContainer = this.enums.GT_STD_TOOL_NUM_CONTAINER;
        this.stdToolNumGenericName = this.enums.GT_STD_TOOL_NUM_GENERIC_NAME;
        this.stdToolNumGridData = [];

        this.maintSchedulingContainer = this.enums.MAINT_SCHEDULING_CONTAINER;
        this.maintSchedulingGenericName = this.enums.MAINT_SCHEDULING_GENERIC_NAME;
        this.maintSchedulingGridData = [];

        this.historyListGridContainer = this.enums.GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GENERIC_NAME;
        this.historyList = [];
        this.userData = this.dataService.getUser().getUserData();
        this.findFormLoaded = {};
        this.$stateParams = $stateParams;
        this.loadDataFlag = true;

        let self = this;
        //this.loadPmSchedulingGridData();
        // this.getAttachmentSettings();
        // this.quantities = {};
        // this.previousQuantity = {};
        // $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', () => {
        //     if (this.isTraceControlled()) {
        //         this.$state.go('app.receivinginspection.traceableresult');
        //     }
        // });
        // this.loadGridData();
        // this.defaultUiFields();

        this.initializeData();

        if (this.vari) {
            this.stdToolNumGridConfig = this.getListGridConfig(this);
            this.maintSchedulingGridConfig = this.getMaintScheGridConfig(this);
        } else {
            $scope.$on('LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.stdToolNumGridConfig = self.getListGridConfig(self);
                self.maintSchedulingGridConfig = self.getMaintScheGridConfig(self);
            });
        }

        $scope.$on('SAVE_DATA', function () {
            self.performSave();
        });

        $scope.$on('CANCEL_DATA', function () {
            self.initializeData();
        });

        $scope.$on( 'GT_PROCESS_CHANGED', function () {
            self.$state.go(self.$state.current, {}, { "reload": self.$state.current });
        } );

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "gtProcessPmResults tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }

    initializeData() {
        this.savedDataWarningMsgs = [];
        this.userAcceptedAllWarnings = false;
        this.skipPassFailValidation = false;
        this.toolValidWarningAccepted = false;
        this.pmResultDataModified = false;
        this.domain.recordEdited = false;
        this.getStandardToolNumbers();
        this.loadPmSchedulingGridData().then( () => {
            this.loadData();
        });
        this.getAttachmentSettings();
    }

    covertDateFieldsForUI() {
        if (this.currentPrevMaintRec) {
            this.currentPrevMaintRec.dateModifiedString = this.dateToFrmtDateDetailed(this.currentPrevMaintRec.dateModified);
            this.currentPrevMaintRec.completeDate = this.frmtDateToDate(this.currentPrevMaintRec.completeDate);
            this.currentPrevMaintRec.calDueDate = this.frmtDateToDate(this.currentPrevMaintRec.calDueDate);
            this.currentPrevMaintRec.nextCalDate = this.frmtDateToDate(this.currentPrevMaintRec.nextCalDate);
            this.currentPrevMaintRec.startDate = this.frmtDateToDate(this.currentPrevMaintRec.startDate);
        }
    }

    covertDateFieldsForDB(rec) {
        rec = angular.copy(rec);
        if (rec) {
            // rec.dateModifiedString = this.dateToFrmtDateDetailed(rec.dateModified);
            rec.completeDate = this.dateToFrmtDate(rec.completeDate);
            rec.calDueDate = this.dateToFrmtDate(rec.calDueDate);
            rec.nextCalDate = this.dateToFrmtDate(rec.nextCalDate);
            rec.startDate = this.dateToFrmtDate(rec.startDate);
        }
        return rec;
    }

    loadData() {
        if (this.domain.gtSelectRow.gtsn > 0 && this.domain.gtSelectRow.businessUnit) {
            let params = {};
            params.gtsn = this.domain.gtSelectRow.gtsn;
            params.businessUnit = this.domain.gtSelectRow.businessUnit;
            params.toolNum = this.domain.gtSelectRow.toolNum;
            this.gtProcessPmResultsService.getGtCalibrationRecord(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#gtPrevMaintResultsWarningModal").modal("show");
                } else {
                    this.currentPrevMaintRec = data;
                    this.currentPrevMaintRec.siteCodeList = [];
                    this.orignalPrevMaintRec = angular.copy(data);
                    this.gtMaster = this.currentPrevMaintRec.gtMasterRec ? this.currentPrevMaintRec.gtMasterRec : {};
                    this.checkSupplier();
                    this.inspectorsRemarksSettings.attachmentGrp = this.currentPrevMaintRec ? this.currentPrevMaintRec.attachmentGrp : 0;
                    this.covertDateFieldsForUI();
                    this.loadCalResults();
                    this.loadUILayout();
                    this.loadResultRemarks();
                    if (this.$stateParams.ncNumber && this.$stateParams.ncStatus && this.loadDataFlag) {
                        this.loadDataFlag = false;
                        this.createLinkedNcCallback({ "ncNumber": this.$stateParams.ncNumber, "ncStatus": this.$stateParams.ncStatus, "ncsn": this.$stateParams.ncsn });
                    }
                }
            });
        } else {
            this.currentPrevMaintRec = {};
            this.orignalPrevMaintRec = {};
            this.loadUILayout();
        }
    }

    getStandardToolNumbers() {
        if (this.domain.gtSelectRow.gtsn > 0 && this.domain.gtSelectRow.businessUnit) {
            let params = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": this.domain.gtSelectRow.businessUnit
            };
            this.gtProcessPmResultsService.getGtStdToolsUsed(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#gtPrevMaintResultsWarningModal").modal("show");
                } else {
                    this.stdToolNumGridData = data.standardToolUsedList || [];
                    this.origStdToolNumGridData = angular.copy(this.stdToolNumGridData);
                    this.gridDataModified = false;
                }
            });
        }
    }

    loadPmSchedulingGridData() {
        if (this.domain.gtSelectRow.gtsn > 0 && this.domain.gtSelectRow.businessUnit) {
            let params = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": this.domain.gtSelectRow.businessUnit,
                "toolNum":      this.domain.gtSelectRow.toolNum
            };
            return this.gtProcessPmResultsService.getGtPmSchedulingList(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#gtPrevMaintResultsWarningModal").modal("show");
                } else {
                    this.maintSchedulingGridData = data.gtPreventMaintenanceList || [];
                }
            });
        } else {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
    }

    loadCalResults() {
        if (this.domain.gtSelectRow.gtsn > 0) {
            let bu = this.domain.gtSelectRow.businessUnit ? this.domain.gtSelectRow.businessUnit : this.userData.businessUnit;
            let params = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": bu
            };
            this.gtProcessPmResultsService.getGtCalResultList(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#gtPrevMaintResultsWarningModal").modal("show");
                } else {
                    this.gtCalResultList = data.calResults || [];
                }
            });
        } else {
            this.gtCalResultList = [];
        }
    }

    loadUILayout() {
        this.defaultUiFields();
        let uiView = this.getUILayoutView();
        if (!this.objectIsEmpty(this.currentPrevMaintRec) && !this.objectIsEmpty(this.domain.gtSelectRow)) {
            uiView.forEach(view => {
                this.assignUILayoutDataSources(view);
            });
        }
        this.lookUpUIElementById = super.createAndLoadLookUpMap(uiView);
        if (!this.currentPrevMaintRec.gtMasterRec) {
            this.currentPrevMaintRec.gtMasterRec = {};
        }
        this.enableDisableShowHideFields(this.lookUpUIElementById, this.currentPrevMaintRec.gtMasterRec, "P", this.maintSchedulingGridData);
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
            if (!this.screenIsReadOnly()) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.domain.gtSelectRow.gtsn).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            angular.element('#gtPrevMaintResultsWarningModal').modal('show');
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                angular.element('#gtPrevMaintResultsWarningModal').modal('show');
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.domain.gtSelectRow);
                        }
                    }
                });
            }
        }
    }

    setScreenViewOnly() {
        let uiView = this.getUILayoutView();
        super.setScreenViewOnly(uiView);
    }

    getAttachmentSettings() {
        this.inspectorsRemarksSettings = {
            "isViewOnly":          this.isReadOnlyOrNoEditClsAccess(),
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };
        this.setupAttachBars(this.inspectorsRemarksSettings);
        this.domain.allAttachmentBarSettings = [ this.inspectorsRemarksSettings ];
    }

    loadResultRemarks() {
        let self = this;
        this.currentPrevMaintRec.isRemarkRevised = 'F';
        this.getMemoText(this.currentPrevMaintRec.calRecMtsn).then(data => {
            self.timeout(function () {
                self.currentPrevMaintRec.remarkText = data;
                self.orignalPrevMaintRec.remarkText = data;
            });
        }).catch(err => {
            // self.showWarningMessages(err);
            this.warningMessage = err;
            angular.element("#gtPrevMaintResultsWarningModal").modal("show");
        });
    }

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let gtMemoTextRequestDTO = {
                    "moduleType":   "GT",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                if (gtMemoTextRequestDTO.mtsn != null && gtMemoTextRequestDTO.mtsn != 0) {
                    this.gtProcessPmResultsService.getMemoText(gtMemoTextRequestDTO).then(data => {
                        if (data.message) {
                            rej(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                        } else {
                            res(data.memoHtml);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

    inspectorsRemarksSaveEvent(attachmentGrp) {
        this.currentPrevMaintRec.attachmentGrp = attachmentGrp;
        this.screenDataModified();
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e, true );
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'toolNum') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.toolNum) {
                            container.append(`${options.data.toolNum} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && self.hasEditClsAccess()) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openAssetNumberFindFormModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.toolNum,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.toolGridDataModified();
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnitb && self.hasEditClsAccess()) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openAssetNumberFindFormModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    // col.validationRules = [
                    //     {
                    //         type: "required",
                    //         message: self.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP
                    //     },
                    // ];
                }
            });
        };
        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || !self.hasEditClsAccess()) {
                e.component.columnOption("toolNum", "allowEditing", false);
            } else {
                e.component.columnOption("toolNum", "allowEditing", true);
            }
            e.component.selectRows([ e.data ], false);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.stdToolNumGridContainer, self.stdToolNumGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.stdToolNumGridContainer, self.stdToolNumGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowRemoved = (e) => {
            this.toolGridDataModified();
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "toolNum") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.toolNum = args.value;
            //         self.gridDataModified = true;
            //     };
            // }
        };

        return gridConfig;
    }

    getUILayoutView() {
        return [ this.generalFields ];
    }

    defaultUiFields() {
        this.generalFields = [ {
            "id":                "startDate",
            "elementType":       "date",
            "displayLabelID":    "DATE_STARTED",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "currentPrevMaintRec",
            "bindValue":         "startDate",
            "ngChangeEventName": "screenDataModified",
        },
        {
            "id":                      "supplier",
            "elementType":             "searchableinput",
            "displayLabelID":          "SUPPLIER",
            "isVisible":               true,
            "isReadOnly":              true,
            "dataSourceName":          "currentPrevMaintRec",
            "bindValue":               "supplier",
            "ngClickEventName":        "handleSupplierFindForm",
            "isRequiredIconVisible":   false,
            "ngChangeEventName":       "screenDataModified",
            "ngBlurEventName":         "checkSupplier",
            "isDrilldown":             true,
            "drilldownClickEventName": "supplierDrillDownOpen"

        },
        {
            "id":                    "siteCode",
            "elementType":           "dropdown",
            "displayLabelID":        "SITE_CODE",
            "isVisible":             true,
            "isReadOnly":            true,
            "dataSourceName":        "currentPrevMaintRec",
            "bindValue":             "siteCode",
            "isRequiredIconVisible": false,
            "ngChangeEventName":     "screenDataModified",
            "dropdownselection":     "siteCodeList",
            "helpdoc_key":           "SITE_CODE"
        },
        {
            "id":                "cirtificateNumber",
            "elementType":       "input",
            "displayLabelID":    "CERTIFICATE_NUMBER",
            "isVisible":         true,
            "isReadOnly":        true,
            "dataSourceName":    "currentPrevMaintRec",
            "bindValue":         "cirtificateNumber",
            "ngChangeEventName": "screenDataModified",
            "helpdoc_key":       "CERTIFICATE_NUMBER"
        },
        {
            "id":                "completeDate",
            "elementType":       "date",
            "displayLabelID":    "DATE_PM_COMPLETED",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "currentPrevMaintRec",
            "bindValue":         "completeDate",
            "ngBlurEventName":   "",
            "ngChangeEventName": "screenDataModified",
            "helpdoc_key":       "DATE_CALIBRATION_COMPLETED"
        },
        {
            "id":                "endLogin",
            "elementType":       "mixedcasesearchableinput",
            "displayLabelID":    "COMPLETED_BY",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "currentPrevMaintRec",
            "bindValue":         "endLogin",
            "ngChangeEventName": "screenDataModified",
            "ngClickEventName":  "openAssignedToFindForm",
            "helpdoc_key":       "COMPLETED_BY"
        },
        // {
        //     "id": "calDueDate",
        //     "elementType": "date",
        //     "displayLabelID": "DATE_CURRENT_CALIBRATION_DUE",
        //     "isVisible": true,
        //     "isReadOnly": false,
        //     "dataSourceName": "currentPrevMaintRec",
        //     "bindValue": "calDueDate",
        //     "ngChangeEventName": "calibDataModified",
        //        "helpdoc_key": "DATE_CURRENT_CALIBRATION_DUE"

        // },
        // {
        //     "id": "frequency",
        //     "elementType": "number",
        //     "displayLabelID": "FREQUENCY",
        //     "isVisible": true,
        //     "isReadOnly": true,
        //     "dataSourceName": "currentPrevMaintRec",
        //     "bindValue": "frequency",
        //     "ngBlurEventName": "",
        // },
        // {
        //     "id": "frequencyType",
        //     "elementType": "input",
        //     "displayLabelID": "FREQUENCY_TYPE",
        //     "isVisible": true,
        //     "isReadOnly": true,
        //     "dataSourceName": "currentPrevMaintRec",
        //     "bindValue": "frequencyType",
        // },
        // {
        //     "id": "nextCalDate",
        //     "elementType": "date",
        //     "displayLabelID": "NEXT_CALIBRATION_DATE",
        //     "isVisible": true,
        //     "isReadOnly": false,
        //     "dataSourceName": "currentPrevMaintRec",
        //     "bindValue": "nextCalDate",
        //     "ngChangeEventName": "calibDataModified",
        // },
        {
            "id":                "passOrFail",
            "elementType":       "dropdown",
            "displayLabelID":    "PASS_OR_FAIL",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "currentPrevMaintRec",
            "dropdownselection": [ 'P', 'F' ],
            "bindValue":         "passOrFail",
            "ngBlurEventName":   "",
            "ngChangeEventName": "screenDataModified",
            "isRequired":        this.domain.gtType.reqPassFail == 'P'
        },
        {
            "id":                    "ncNumber",
            "elementType":           "input",
            "displayLabelID":        "NC_NUMBER",
            "isVisible":             true,
            "isReadOnly":            true,
            "dataSourceName":        "currentPrevMaintRec",
            "bindValue":             "ncNumber",
            "externalLinkEventName": "navigateToNcRecordForPm",
            "showSearch":            false,
        },
        {
            "id":             "ncStatus",
            "elementType":    "input",
            "displayLabelID": "NC_STATUS",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "currentPrevMaintRec",
            "bindValue":      "ncStatus",
        },
        // {
        //     "id": "calibWithAdj",
        //     "elementType": "checkbox",
        //     "displayLabelID": "CALIBRATED_WITH_ADJUSTMENT",
        //     "isVisible": true,
        //     "drawRedBorder": false,
        //     "isReadOnly": true,
        //     "dataSourceName": "currentPrevMaintRec",
        //     "bindValue": "calibWithAdj",
        //     "ngChangeEventName": "",
        //     "ngChangeEventName": "calibDataModified",

        // },
        {
            "id":              "startedBy",
            "elementType":     "input",
            "displayLabelID":  "STARTED_BY",
            "isVisible":       true,
            "isReadOnly":      true,
            "dataSourceName":  "currentPrevMaintRec",
            "bindValue":       "startedBy",
            "ngBlurEventName": "",
        },
        {
            "id":             "whoModified",
            "elementType":    "input",
            "displayLabelID": "REVISED_BY",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "currentPrevMaintRec",
            "bindValue":      "whoModified",
        },
        {
            "id":             "dateModifiedString",
            "elementType":    "input",
            "displayLabelID": "DATE_REVISED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "currentPrevMaintRec",
            "bindValue":      "dateModifiedString",
        },
        // {
        //     "id": "calibrationCost",
        //     "elementType": "number",
        //     "displayLabelID": "CALIBRATION_COST",
        //     "isVisible": true,
        //     "isReadOnly": false,
        //     "dataSourceName": "currentPrevMaintRec",
        //     "bindValue": "calibrationCost",
        //     "ngBlurEventName": "",
        //     "ngChangeEventName": "calibDataModified",

        // },
        {
            "id":                      "toolStatus",
            "elementType":             "codeWithDescription",
            "displayLabelID":          "TOOL_STATUS",
            "isVisible":               true,
            "isReadOnly":              true,
            "dataSourceName":          "currentPrevMaintRec",
            "dropdownselection":       "statusList",
            "bindValue":               "toolStatus",
            "codePropertyName":        "gtStatusCode",
            "descriptionPropertyName": "statusDesc",

        },
        {
            "id":                    "locationCode",
            "elementType":           "searchableinput",
            "displayLabelID":        "LOCATION_CODE",
            "isVisible":             true,
            "isReadOnly":            true,
            "dataSourceName":        "currentPrevMaintRec",
            "bindValue":             "locationCode",
            //"ngChangeEventName": "screenDataModified",
            "ngClickEventName":      "openLocationFind",
            // "showSearch":        false,
            "isRequiredIconVisible": false,
            "ngChangeEventName":     "calibDataModified",

        },
        ];
    }

    checkSupplier() {
        if (this.currentPrevMaintRec && this.currentPrevMaintRec.gtsn > 0  && this.currentPrevMaintRec.supplier && this.currentPrevMaintRec.gtMasterRec && this.currentPrevMaintRec.gtMasterRec.businessUnit ) { //&& this.currentPrevMaintRec.gtMasterRec.calIntOrExt == "E"
            this.commonValidateSupplierAndGetSiteCodes(this.currentPrevMaintRec, this.currentPrevMaintRec.supplier, this.currentPrevMaintRec.gtMasterRec.businessUnit);
        }
    }

    handleSupplierFindForm() {
        this.findFormLoaded.supplierFindForm = true;
        this.timeout(() => {
            let params = {
                "mfgOnly": this.domain.gtType.toolMfgOnly == 'T'
            };
            angular.element("#supplierQuery").modal("show");
            openSupplierFindForm(this, params);
        }, 0);
    }

    supplierFindFormGridClickOK(selectedRow) {
        angular.element('#supplierQuery').modal('hide');
        if (selectedRow && selectedRow.supplierNumber) {
            this.currentPrevMaintRec.supplier = selectedRow.supplierNumber;
            this.screenDataModified();
        }
    }

    validateSupplierAndGetSiteCodes() {
        this.checkSupplier();
    }

    openLocationFind() {
        this.findFormLoaded.locationFindForm = true;
        this.timeout(() => {
            angular.element('#locationQuery').modal('show');
            let lookupParams = {
                "moduleType": "GT"
            };
            openLocationFindForm(this, lookupParams, false);
        }, 0);
    }

    locationFindFormGridClickOK(row) {
        angular.element('#locationQuery').modal('hide');
        if (row && row[0].locateCode) {
            this.currentPrevMaintRec.locationCode = row[0].locateCode;
            this.screenDataModified();
        }
    }

    openStandardRemarks() {
        this.findFormLoaded.standardTextFindForm = true;
        this.timeout(() => {
            let copyToAttachmentDTO = {
                "moduleType":    this.inspectorsRemarksSettings.moduleType,
                "rStatus":       "A",
                "businessUnit":  this.inspectorsRemarksSettings.businessUnit,
                "attachmentGrp": this.inspectorsRemarksSettings.attachmentGrp
            };
            angular.element('#standardTextQuery').modal('show');
            openStandardTextFindForm(this, this.userData.businessUnit, "appliesToGtResult", copyToAttachmentDTO);
        }, 0);
    }

    standardTextFindFormGridClickOK(memo, attachmentGrp, attachmentGrpUpdated) {
        angular.element('#standardTextQuery').modal('hide');
        if (this.currentPrevMaintRec.remarkText) {
            this.remarkText = this.currentPrevMaintRec.remarkText + "\n" + memo;
            this.currentPrevMaintRec.remarkText = this.remarkText;
        } else {
            this.remarkText = memo;
            this.currentPrevMaintRec.remarkText = this.remarkText;
        }
        if (attachmentGrpUpdated) {
            this.inspectorsRemarksSettings.attachmentGrp = attachmentGrp;
            this.currentPrevMaintRec.attachmentGrp = attachmentGrp;
        }
        this.currentPrevMaintRec.isRemarkRevised = 'T';
        this.screenDataModified();
    }

    openStdToolNumAuditTrail() {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.toolNum) {
            let params = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": this.domain.gtSelectRow.businessUnit
            };
            this.gtProcessPmResultsService.getGtStdToolsUsedHistoryList(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#gtPrevMaintResultsWarningModal").modal("show");
                } else {
                    this.historyList = data.standardToolUsedHistoryList || [];
                    angular.element("#stdToolUsageAuditModal").modal("show");
                    this.stdToolNumHistoryListGridConfig = this.getAuditListGridConfig(this);
                }
            });
        }
    }

    performSave() {
        if (!this.validateBeforeSave()) {
            return;
        }
        this.saveOrCompleteCalibration(false);
    }

    validateBeforeSave() {
        if (this.domain.gtType.supValidate == 'V' && !this.currentPrevMaintRec.supplier && this.isSupplierSiteCodeEditable(this.maintSchedulingGridData)) {
            this.warningMessage = this.vari[0].ENTER_VALID_SUPPLIER;
            angular.element("#gtPrevMaintResultsWarningModal").modal("show");
            return false;
        }
        // according to TQ-2935 date PM Complete is allowed to be prior day of start date
        // if (this.currentPrevMaintRec.startDate && this.currentPrevMaintRec.completeDate &&
        //     (this.currentPrevMaintRec.startDate > this.currentPrevMaintRec.completeDate)) {
        //     this.warningMessage = this.vari[0].COMPLETION_DATE_CANNOT_PRECEDE_START_DATE;
        //     angular.element("#gtPrevMaintResultsWarningModal").modal("show");
        //     return false;
        // }
        return true;
    }

    validateBeforeCompletion() {
        if (!this.validateBeforeSave()) {
            return;
        } else if (!this.currentPrevMaintRec.passOrFail) {
            if (this.domain.gtType.reqPassFail == "P") {
                this.warningMessage = this.vari[0].ENTER_PASS_FAIL_VALUE_ON_REUSLTS_TAB;
                angular.element("#gtPrevMaintResultsWarningModal").modal("show");
                return;
            } else if (this.domain.gtType.reqPassFail == "M" && !this.skipPassFailValidation) {
                this.warningYesNoMessage = this.vari[0].CONTINUE_PASS_FAIL_VALUE_ON_RESULTS_TAB;
                angular.element("#gtPmResultsYesNoWarningModal").modal("show");
                return;
            }
        }
        if (this.domain.gtType.reqNcCalComplete == 'T' && this.currentPrevMaintRec.passOrFail == 'F' && !this.currentPrevMaintRec.ncNumber) {
            this.warningMessage = this.vari[0].FAILED_INSP_CANNOT_BE_COMPLETED_WITH_NO_LINKED_NC;
            angular.element("#gtPrevMaintResultsWarningModal").modal("show");
            return;
        }
        if (this.domain.gtType.reqNcClsCalComplete == 'T' && this.currentPrevMaintRec.ncStatus != 'CLS' && this.currentPrevMaintRec.ncNumber && this.currentPrevMaintRec.ncStatus) {
            this.warningMessage = this.vari[0].INSPECTION_CANNOT_BE_COMPLETED_WITH_AN_OPEN_LINKED_NC;
            angular.element("#gtPrevMaintResultsWarningModal").modal("show");
            return;
        }
        // if (this.currentPrevMaintRec.startDate && this.currentPrevMaintRec.completeDate &&
        //     (this.currentPrevMaintRec.startDate > this.currentPrevMaintRec.completeDate)) {
        //     this.warningMessage = this.vari[0].COMPLETION_DATE_CANNOT_PRECEDE_START_DATE;
        //     angular.element("#gtPrevMaintResultsWarningModal").modal("show");
        //     return false;
        // }
        // Criteria validation  gtType.statusRequired == 'T'

        if (this.validatePassFailValueForCriteria()) {
            return;
        }

        this.saveOrCompleteCalibration(true);
    }

    validatePassFailValueForCriteria() {
        let criteriaWithEmptyPassFail = this.domain.toolCriteria.filter(item => {
            return item.passFailRequired == 'T' && this.isNullOrEmpty(item.passFail);
        });

        if (criteriaWithEmptyPassFail.length > 0) {
            let criteriaList = [];
            criteriaWithEmptyPassFail.forEach(item => criteriaList.push(item.critCode));
            let warning = this.getVariMessage('PASS_FAIL_VALUE_REQUIRED_ON_GT_CRITERIA_ROW');
            warning = warning.replace("%1%", criteriaList.join(", "));
            this.messageDialogBoxService.show(warning, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveOrCompleteCalibration(isComplete) {
        if (this.domain.gtSelectRow.gtsn && this.currentPrevMaintRec.gtsn) {
            let requireSupplierValidation = this.isSupplierSiteCodeEditable(this.maintSchedulingGridData);
            // this.covertDateFieldsForDB();
            this.currentPrevMaintRec.remarkText = this.removeHeadAndBodyTagsFromHTML(this.currentPrevMaintRec.remarkText);
            let params = {
                "isCompleting":   isComplete ? true : false,
                "isUpdating":     !isComplete,
                "gtCalRecordDTO": this.covertDateFieldsForDB(this.currentPrevMaintRec),

                "userAcceptedAllWarnings":   this.userAcceptedAllWarnings,
                "gtType":                    this.userData.gtData.gtype,
                "businessUnit":              this.domain.gtSelectRow.businessUnit,
                "gtsn":                      this.domain.gtSelectRow.gtsn,
                "toolValidWarningAccepted":  this.toolValidWarningAccepted ? true : false,
                "recordType":                "PREVENTIVE_MAINTENANCE",
                "requireSupplierValidation": requireSupplierValidation
            };
            this.gtProcessPmResultsService.updateGtCalibResultRecord(params).then(data => {
                if (data.message && !data.message.includes("TOOL_VALID_FAILED=") && !data.message.includes("CRIT_STATUS_VALID_FAILED=")) {
                    this.handleValidationErrors(data.message);
                } else if (data.message && data.message.includes("TOOL_VALID_FAILED=")) {
                    this.handleFailedToolValidation(data.message);
                } else if (data.message && data.message.includes("CRIT_STATUS_VALID_FAILED=")) {
                    this.handleFailedToolValidation(data.message, this.vari[0].GT_CRIT_STATUS_VALIDATION_FAILED);
                } else {
                    this.userAcceptedAllWarnings = false;
                    this.skipPassFailValidation = false;
                    this.toolValidWarningAccepted = false;
                    this.pmResultDataModified = false;
                    this.domain.recordEdited = false;
                    if (isComplete) {
                        this.domain.gtSelectRow.inspStatus = 'C';
                    }
                    if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                        this.unlockRecord(this.domain.gtSelectRow.gtsn);
                    }
                    this.loadPmSchedulingGridData().then( () => {
                        this.loadData();
                    });
                }
            });
        }
    }

    handleFailedToolValidation(message) {
        this.critCodeString = message.split("=")[1];
        let errorMessage = "";
        if (message.includes("TOOL_VALID_FAILED=")) {
            if (this.domain.gtType.toolNumbersEntered == 'P') {
                errorMessage = this.vari[0].GT_COMPLETE_TOOL_VALIDATION_FAILED;
                errorMessage = errorMessage.replace("%1%", this.critCodeString);
                this.warningMessage = errorMessage;
                angular.element("#gtPrevMaintResultsWarningModal").modal("show");
            } else if (this.domain.gtType.toolNumbersEntered == 'M') {
                errorMessage = this.vari[0].GT_COMPLETE_TOOL_VALIDATION_FAILED_YES_NO;
                errorMessage = errorMessage.replace("%1%", this.critCodeString);
                this.warningYesNoMessage = errorMessage;
                angular.element("#gtPmResultsYesNoWarningModal").modal("show");
            }
        } else if (message.includes("CRIT_STATUS_VALID_FAILED=")) {
            errorMessage = this.vari[0].GT_CRIT_STATUS_VALIDATION_FAILED;
            errorMessage = errorMessage.replace("%1%", this.critCodeString);
            this.warningMessage = errorMessage;
            angular.element("#gtPrevMaintResultsWarningModal").modal("show");
        } else {
            this.warningMessage = message;
            angular.element("#gtPrevMaintResultsWarningModal").modal("show");
        }
    }

    handleFailedValidation(message, warningLangValue) {
        let failedValueString = message.split("=")[1];
        let errorMessage = "";
        errorMessage = warningLangValue;
        errorMessage = errorMessage.replace("%1%", failedValueString);
        this.warningMessage = errorMessage;
        angular.element("#gtPrevMaintResultsWarningModal").modal("show");
    }

    warningYesNoClickYes() {
        switch (this.warningYesNoMessage) {
            case this.vari[0].CONTINUE_PASS_FAIL_VALUE_ON_RESULTS_TAB:
                this.skipPassFailValidation = true;
                this.validateBeforeCompletion();
                break;
            case this.vari[0].GT_COMPLETE_TOOL_VALIDATION_FAILED_YES_NO.replace("%1%", this.critCodeString):
                this.toolValidWarningAccepted = true;
                this.validateBeforeCompletion();
                break;
            default:
                break;
        }
    }

    warningYesNoClickNo() {
        switch (this.warningYesNoMessage) {
            case this.vari[0].CONTINUE_PASS_FAIL_VALUE_ON_RESULTS_TAB:
                this.skipPassFailValidation = false;
                setTimeout($("#passOrFail").focus(), 200);
                break;
            case this.vari[0].GT_COMPLETE_TOOL_VALIDATION_FAILED_YES_NO.replace("%1%", this.critCodeString):
                this.toolValidWarningAccepted = false;
                break;
            default:
                break;
        }
    }

    warningYesNoClickYes2() {
        // if (this.addingAssociatedWO) {
        //     this.deleteAssocWOClickYes();
        // } else {
        let index = this.savedDataWarningMsgs.indexOf(this.focusId);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }

        angular.element('#gtPmResultsYesNoWarningModal2').modal('hide');
        this.showNextWarningMessage();
        // }
    }

    warningYesNoClickNo2() {
        angular.element('#gtPmResultsYesNoWarningModal2').modal('hide');
        this.doFocus();
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0];

            this.focusId = key;
            this.warningYesNoMessage2 = this.vari[0].YES_NO_VARIABLE;
            this.warningYesNoMessage2 = this.warningYesNoMessage2.replace("%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID]);

            angular.element('#gtPmResultsYesNoWarningModal2').modal('show');
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            // this.saveNcDataToDb();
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
            this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
            angular.element('#gtPrevMaintResultsWarningModal').modal('show');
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
                    this.lookUpUIElementById[key].drawRedBorder = true;
                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID]) + '\n';
                    if (this.focusId == "") {
                        this.focusId = key;
                    }
                } else {
                    this.savedDataWarningMsgs.push(key);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#gtPrevMaintResultsWarningModal').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    allowGenerateNc() {
        let allowNcCreate = true;
        let haveFail = false;
        if (this.gtCalResultList) {
            for (let i = 0; i < this.gtCalResultList.length; i++) {
                let item = this.gtCalResultList[i];
                if (item.passFail == 'F') {
                    haveFail = true;
                }
            }
        }

        if (!this.currentPrevMaintRec || this.currentPrevMaintRec.passOrFail != 'F' || !this.currentPrevMaintRec.passOrFail || !this.domain.gtSelectRow ||
            !this.domain.gtSelectRow.businessUnit || this.domain.gtType.usingNcTrace != 'T' || this.domain.ncPwadmin.allowDocumentCreation != 'T' || !haveFail) {
            allowNcCreate = false;
        }

        return allowNcCreate;
    }

    generateNc() {
        this.findFormLoaded.linkedNcCreationPrompt = true;
        let record = Object.assign({}, this.currentPrevMaintRec);

        record.partNumber = this.gtMaster.partNumber;
        record.partRevision = this.gtMaster.partRevision;
        record.owningContract = this.gtMaster.owningContract;
        record.modelNum = this.gtMaster.modelNum;
        record.location = this.gtMaster.location;
        record.poNumber = this.gtMaster.poNumber;
        record.lineNumber = this.gtMaster.lineNumber;
        record.commRefNum = this.gtMaster.commRefNum;
        record.toolNumDesc = this.gtMaster.toolNumDesc;
        this.generateNcInfo(record);
    }

    getResultsText(calResult) {
        let params = {
            "moduleType":   'GT',
            "businessUnit": calResult.businessUnit,
            "rStatus":      'A',
            "mtsn":         calResult.calResultMtsn
        };
        return this.gtProcessPmResultsService.getMemoText(params).then(data => {
            $log.info("getMemoText result: ", data);
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#gtPrevMaintResultsWarningModal").modal("show");
            } else {
                calResult.memoText = data.text;
            }
        });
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

    generateNcInfo(record) {
        let propertyMap = {
            // "ncRecNum":      "toolNum",
            "ncPn":          "partNumber",
            "ncPnRev":       "partRevision",
            "ncSupplier":    "supplier",
            "siteCode":      "siteCode",
            "ncContract":    "owningContract",
            "ncModelNumber": "modelNum",
            "ncLocation":    "locationCode",
            "ncPo":          "poNumber",
            "ncLn":          "lineNumber",
            "modLinkSn":     "gtsn",
            "ncLotQty":      "1",
            "ncQtyNc":       "1",
            "ncQtyInsp":     "1",
            "ncToolNum":     "toolNum",
            "ncToolDesc":    "toolNumDesc",
            "gtCommRefNum":  "commRefNum"
        };

        let evaluations = [];
        let promises = [];
        for (let i = 0; i < this.gtCalResultList.length; i++) {
            if (this.gtCalResultList[i].passFail == 'F') {
                promises.push(this.getResultsText(this.gtCalResultList[i]));
            }
        }
        Promise.all(promises).then( () => {
            for (let i = 0; i < this.gtCalResultList.length; i++) {
                if (this.gtCalResultList[i].passFail == 'F') {
                    evaluations.push({
                        "letter":     this.getLetterFromNumber(i),
                        "defectCode": "",
                        "ncDesc":     this.gtCalResultList[i].memoText
                    });
                }
            }
            if (evaluations.length == 0) {
                evaluations.push({
                    "letter":     'A',
                    "defectCode": "",
                    "ncDesc":     ""
                });
            }
            if (evaluations.length == 1) {
                evaluations[0].letter = 'A';
            }

            let params = {
                "parentRecord":                record, //Object from where you want to copy data to NC identification
                "parentLines":                 evaluations, //Object(s) from where you want to copy data to NC Discrepancy
                "propertyMap":                 propertyMap, //Map which map properties of two module
                "currentModule":               'GT', //Module in which you are currently in
                "screenName":                  'GT_PROCESS',
                //letterFieldName: 'ncLetter',    //Filled name of letter eg: ncLetter, chLetter
                "allowLetterSelect":           false, //If you want to create CA using multiple letter then true, else false
                "defaultLine":                 evaluations[0], //allowLetterSelect is false than set the current line as default line
                "serialList":                  null,
                "ncDataField":                 'ncsn', //ncsn or ncnumber in defaultLine/serialList
                "isSerialized":                false,
                "selectLinesNotSerialNumbers": true
            };
            this.timeout(() => {
                openLinkedNcCreationPrompt(this, params);
            }, 0);
        });
    }

    createLinkedNcCallback(ncRecordInfo) {
        this.currentPrevMaintRec.ncsn = ncRecordInfo.ncsn;
        this.currentPrevMaintRec.ncnumer = ncRecordInfo.ncNumber;
        this.currentPrevMaintRec.ncStatus = ncRecordInfo.ncStatus;

        this.saveOrCompleteCalibration(false);
        // this.loadData();
    }

    openAssetNumberFindFormModal(index) {
        let datagrid = getGridInstance(this.stdToolNumGridContainer);
        this.gridKey = datagrid.getKeyByRowIndex(index);
        this.findFormLoaded.assetNumberFindForm = true;
        this.timeout(() => {
            angular.element('#assetNumberQuery').modal('show');
            let gtData = {
                "gtype":       this.userData.gtData.gtype,
                "stockRoom":   this.userData.gtData.stockRoom,
                "calStandard": true,
                "readOnly":    false
            };
            openAssetNumberFindForm(this, false, gtData, null);
        }, 0);
    }

    openAssetNumberFindFormModalMutiple() {
        this.findFormLoaded.assetNumberFindForm = true;
        this.timeout(() => {
            angular.element('#assetNumberQuery').modal('show');
            let gtData = {
                "gtype":       this.userData.gtData.gtype,
                "stockRoom":   this.userData.gtData.stockRoom,
                "calStandard": true,
                "readOnly":    false
            };
            openAssetNumberFindForm(this, true, gtData, null);
        }, 0);
    }

    assetNumberFindFormGridClickOK(dataList, multiSelect) {
        angular.element('#assetNumberQuery').modal('hide');
        if (multiSelect && dataList && dataList.length > 0) {
            for (let i = 0; i < dataList.length; i++) {
                let existingTools = this.stdToolNumGridData ? this.stdToolNumGridData.map(row => row.toolNum) : [];
                if (existingTools.includes(dataList[i].toolNum)) {
                    this.warningMessage = this.vari[0].DUPLICATE_TOOL_NUMBER_EXIST;
                    this.warningMessage = this.warningMessage.replace("%1%", dataList[i].toolNum);
                    angular.element("#gtPrevMaintResultsWarningModal").modal("show");
                    break;
                }
                this.addToolToGridDataSource(dataList[i]);
            }
        } else if (!multiSelect && dataList) {
            let existingTools = this.stdToolNumGridData ? this.stdToolNumGridData.map(row => row.toolNum) : [];
            if (existingTools.includes(dataList[0].toolNum)) {
                this.warningMessage = this.vari[0].DUPLICATE_TOOL_NUMBER_EXIST;
                this.warningMessage = this.warningMessage.replace("%1%", dataList[0].toolNum);
                angular.element("#gtPrevMaintResultsWarningModal").modal("show");
                return;
            }
            this.gridKey.toolNum = dataList[0].toolNum;
            this.gridKey.toolDesc = dataList[0].toolNumDesc;
            this.gridKey.businessUnit = dataList[0].businessUnit;
            this.toolGridDataModified();
        }
    }

    addToolToGridDataSource(record) {
        let row = {
            "gtCalStdUsedPk":      0,
            "gtsn":                this.domain.gtSelectRow.gtsn,
            "toolNum":             record ? record.toolNum : "",
            "businessUnit":        record ? record.businessUnit : this.userData.businessUnit,
            "dateUsed":            null,
            "autoLoad":            'F',
            "appliesToInspection": 'F',
            "whoModified":         this.userData.loginId,
            "dateModified":        null,
            "toolDesc":            record ? record.toolNumDesc : ""
        };
        this.stdToolNumGridData.push(row);
        this.toolGridDataModified();
    }

    toolGridDataModified() {
        this.gridDataModified = true;
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn && this.domain.lockedSn != this.domain.gtSelectRow.gtsn) {
            super.lockRecord(this.domain.gtSelectRow.gtsn);
        }
    }

    cancelToolGridEdit() {
        this.stdToolNumGridData = angular.copy(this.origStdToolNumGridData);
        this.gridDataModified = false;
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
            super.unlockRecord(this.domain.gtSelectRow.gtsn);
        }
    }

    addSingleToolRecord() {
        this.addToolToGridDataSource();
        this.selectedRelationIndex = this.stdToolNumGridData.length - 1;
        let dataGrid = getGridInstance(this.stdToolNumGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteTool() {
        let dataGrid = getGridInstance(this.stdToolNumGridContainer);
        let rowKeys = dataGrid.getSelectedRowKeys();
        if (!rowKeys || !rowKeys[0]) {
            this.warningMessage = this.vari[0].PLEASE_SELECT_A_ROW_TO_PERFORM_DELETE;
            angular.element("#gtPrevMaintResultsWarningModal").modal("show");
            return;
        }
        let rIndex = gridGetRowIndexByKey(this.stdToolNumGridContainer, rowKeys[0]);
        dataGrid.deleteRow(rIndex);
    }

    saveToolGridData() {
        if (this.validateSavingToolData()) {
            let params = {
                "stdToolUsedList": this.stdToolNumGridData,
                "gtsn":            this.domain.gtSelectRow.gtsn,
                "businessUnit":    this.domain.gtSelectRow.businessUnit,
                "inspType":        "PREVENTIVE_MAINTENANCE"
            };
            this.gtProcessPmResultsService.saveUpdateDeleteCalibStdTools(params).then(data => {
                if (data.message && !data.message.includes("STD_TOOL_INVALID_FAILED=") && !data.message.includes("STD_TOOL_DUE_DATE_FAILED=")) {
                    this.warningMessage = data.message;
                    angular.element("#gtPrevMaintResultsWarningModal").modal("show");
                } else if (data.message && data.message.includes("STD_TOOL_INVALID_FAILED=")) {
                    this.handleFailedValidation(data.message, this.vari[0].FOLLOWING_TOOLS_ARE_INVALID_PLEASE_ENTER_VALID_TOOL_NUM);
                } else if (data.message && data.message.includes("STD_TOOL_DUE_DATE_FAILED=")) {
                    this.handleFailedValidation(data.message, this.vari[0].STD_TOOL_OVERDUEW_OR_ASSET_STATUS_MARKED_PREVENT_USAGE);
                } else {
                    this.getStandardToolNumbers();
                }
            });
        }
    }

    validateSavingToolData() {
        if (this.stdToolNumGridData) {
            for (let i = 0; i < this.stdToolNumGridData.length; i++) {
                if (!this.stdToolNumGridData[i].toolNum) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_TOOL_NUM_BEFORE_CONTI;
                    angular.element("#gtPrevMaintResultsWarningModal").modal("show");
                    return false;
                }
            }
        }
        return true;
    }

    //Maint Scheduling grid
    getMaintScheGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getMaintSchedulingListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e, true );
        };
        return gridConfig;
    }

    screenDataModified() {
        this.pmResultDataModified = true;
        this.domain.recordEdited = true;
        //Lock the record
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn && this.domain.lockedSn != this.domain.gtSelectRow.gtsn) {
            super.lockRecord(this.domain.gtSelectRow.gtsn);
        }
    }

    isIntervalRowSelected () {
        let dataGrid = getGridInstance(this.maintSchedulingContainer);
        if (dataGrid) {
            let selectedRows = dataGrid.getSelectedRowsData();
            return selectedRows && selectedRows[0] && selectedRows[0].pmType == "Interval";
        } else {
            return false;
        }
    }

    //Maintenance Detail Screen
    openMaintenanceDetails() {
        let dataGrid = getGridInstance(this.maintSchedulingContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        this.findFormLoaded.maintenanceDetails = true;
        this.timeout(() => {
            if (selectedRows && selectedRows[0] && selectedRows[0].pmType == "Interval") {
                openMaintenanceDetails(this, selectedRows[0]);
            }
        }, 0);
    }

    maintenanceDetailCallback(newInterval) {
        this.loadPmSchedulingGridData();
        // this.currentSelectedRecord.intervalsQtyToDate = newInterval;
    }

    remarkChanged() {
        this.currentPrevMaintRec.isRemarkRevised = 'T';
        this.screenDataModified();
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.domain.recordEdited) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#gtPrevMaintResultsWarningModal').modal('show');
                } else {
                    if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                        super.unlockRecord(this.domain.gtSelectRow.gtsn);
                    }
                    if (!super.getGoingToState().includes("app.gtprocess")) {
                        this.clearStatusList();
                    }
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
                if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                    super.unlockRecord(this.domain.gtSelectRow.gtsn);
                    this.notificationService.unsubscribe("GT" + this.domain.gtSelectRow.gtsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.remarkChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.isReadOnlyOrNoEditClsAccess()';
        editorConfig.bindingOptions = {
            "value":    'vm.currentPrevMaintRec.remarkText',
            "readOnly": 'vm.isReadOnlyOrNoEditClsAccess()',
            "disabled": 'false'
        };
        return editorConfig;
    }
    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.currentPrevMaintRec.supplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.currentPrevMaintRec.siteCode);
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            //this.findFormLoaded.infoDrillDown = true;
            // this.timeout(() => {
            showInfoDrilldown(this, caption, params);
            // }, 0);
        }
    }

    openAssignedToFindForm() {
        this.findFormLoaded.reassigneeFindForm = true;
        this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPersonApprovalGroupModal(this, "GT_PROCESS");
        }, 0);
    }

    setValueFromAssigneeFindForm(newWhoResp) {
        this.currentPrevMaintRec.endLogin = newWhoResp;
        this.screenDataModified();
    }

    isReadOnlyOrNoEditClsAccess() {
        return this.screenIsReadOnly() || !this.hasEditClsAccess();
    }

    hasEditClsAccess() {
        return self.domain.gtSelectRow.inspStatus != 'C' || (self.domain.gtSelectRow.inspStatus == 'C' && self.userData.gtData.gtPwadmin.allowEditClosedPm == 'T');
    }
}

export default GtProcessPmResultsController;
