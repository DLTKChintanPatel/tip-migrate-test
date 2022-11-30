// LINT_TAG 980D40DF0ED91E644012F32AD2A17612513C4E6B20B956D027606C820A2CF9B7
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
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';

class GtProcessCaliResultsController extends GtResultController {
    constructor(gtProcessCaliResultsService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout, gtprocessservice, $compile, messageDialogBoxService, notificationService) {
        super("gtProcessCaliResults", dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $timeout, gtprocessservice, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.gtProcessCaliResultsService = gtProcessCaliResultsService;
        this.$compile = $compile;
        this.messageDialogBoxService = messageDialogBoxService;
        // this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtprocessdomain;
        this.stdToolNumGridContainer = this.enums.GT_STD_TOOL_NUM_CONTAINER;
        this.stdToolNumGenericName = this.enums.GT_STD_TOOL_NUM_GENERIC_NAME;
        this.stdToolNumGridData = [];

        this.historyListGridContainer = this.enums.GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GENERIC_NAME;
        this.historyList = [];
        this.findFormLoaded = {};
        this.$stateParams = $stateParams;
        this.loadDataFlag = true;
        let self = this;
        this.userData =  this.dataService.getUser().getUserData();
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
        if ( this.vari ) {
            this.stdToolNumGridConfig = this.getListGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.stdToolNumGridConfig = self.getListGridConfig( self );
            } );
        }

        $scope.$on( 'SAVE_DATA', function () {
            self.performSave();
        } );

        $scope.$on( 'CANCEL_DATA', function () {
            self.initializeData();
        } );

        $scope.$on( 'GT_PROCESS_CHANGED', function () {
            self.$state.go(self.$state.current, {}, { "reload": self.$state.current });
        } );

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "gtProcessCaliResults tip:logout", event );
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
        this.calibResultDataModified = false;
        this.calibResultDataModified = false;
        this.domain.recordEdited = false;
        this.completeLabel = this.domain.gtType.calScreenDesc ?  (this.domain.gtType.calScreenDesc + " " + this.vari[0].COMPLETE) : this.vari[0].COMPLETE;
        this.loadData();
        this.getStandardToolNumbers();
        this.getAttachmentSettings();
    }

    covertDateFieldsForUI() {
        if (this.currentCalibRec) {
            this.currentCalibRec.dateModifiedString = this.dateToFrmtDateDetailed(this.currentCalibRec.dateModified);
            this.currentCalibRec.completeDate = this.frmtDateToDate(this.currentCalibRec.completeDate);
            this.currentCalibRec.calDueDate = this.frmtDateToDate(this.currentCalibRec.calDueDate);
            this.currentCalibRec.nextCalDate = this.frmtDateToDate(this.currentCalibRec.nextCalDate);
            this.currentCalibRec.startDate = this.frmtDateToDate(this.currentCalibRec.startDate);
        }
    }

    covertDateFieldsForDB(currentCalibRec) {
        if (currentCalibRec) {
            // currentCalibRec.dateModifiedString = this.dateToFrmtDateDetailed(currentCalibRec.dateModified);
            currentCalibRec.completeDate = this.dateToFrmtDate(currentCalibRec.completeDate);
            currentCalibRec.calDueDate = this.dateToFrmtDate(currentCalibRec.calDueDate);
            currentCalibRec.nextCalDate = this.dateToFrmtDate(currentCalibRec.nextCalDate);
            currentCalibRec.startDate = this.dateToFrmtDate(currentCalibRec.startDate);
        }
    }

    loadData() {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0 && this.domain.gtSelectRow.businessUnit) {
            let params = {};
            params.gtsn = this.domain.gtSelectRow.gtsn;
            params.businessUnit = this.domain.gtSelectRow.businessUnit;
            params.toolNum = this.domain.gtSelectRow.toolNum;
            this.gtProcessCaliResultsService.getGtCalibrationRecord(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#gtCalibResultsWarningModal").modal("show");
                } else {
                    this.currentCalibRec = data;
                    this.currentCalibRec.siteCodeList = [];
                    this.orignalCalibRec = angular.copy(data);
                    this.gtMaster = data.gtMasterRec ? data.gtMasterRec : {};
                    this.checkSupplier();
                    this.inspectorsRemarksSettings.attachmentGrp = this.currentCalibRec ? this.currentCalibRec.attachmentGrp : 0;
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
            this.currentCalibRec = {};
            this.orignalCalibRec = {};
            this.loadUILayout();
        }
    }

    getStandardToolNumbers() {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0 && this.domain.gtSelectRow.businessUnit) {
            let params = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": this.domain.gtSelectRow.businessUnit
            };
            this.gtProcessCaliResultsService.getGtStdToolsUsed(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#gtCalibResultsWarningModal").modal("show");
                } else {
                    this.stdToolNumGridData = data.standardToolUsedList || [];
                    this.origStdToolNumGridData = angular.copy(this.stdToolNumGridData);
                    this.gridDataModified = false;
                }
            });
        }
    }

    loadCalResults() {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
            let bu = this.domain.gtSelectRow.businessUnit ? this.domain.gtSelectRow.businessUnit : this.userData.businessUnit;
            let params = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": bu
            };
            this.gtProcessCaliResultsService.getGtCalResultList(params).then(data => {
                $log.info("getGtCalResultList result: ", data);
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
        if (!this.objectIsEmpty(this.currentCalibRec) && !this.objectIsEmpty(this.domain.gtSelectRow)) {
            uiView.forEach(view => {
                this.assignUILayoutDataSources(view);
            });
        }
        this.lookUpUIElementById = super.createAndLoadLookUpMap( uiView );
        if (!this.currentCalibRec.gtMasterRec) {
            this.currentCalibRec.gtMasterRec = {};
        }
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
            if (!this.screenIsReadOnly()) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.domain.gtSelectRow.gtsn).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            angular.element('#gtCalibResultsWarningModal').modal('show');
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                angular.element('#gtCalibResultsWarningModal').modal('show');
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.domain.gtSelectRow);
                        }
                    }
                });
            }
        }
        this.enableDisableShowHideFields(this.lookUpUIElementById, this.currentCalibRec.gtMasterRec, "C");
        if (this.domain.viewOnlyUser) {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly() {
        let uiView = this.getUILayoutView();
        super.setScreenViewOnly(uiView);
    }

    screenIsReadOnly() {
        return this.domain.viewOnlyUser || !this.domain.gtSelectRow || !this.domain.gtSelectRow.gtsn || this.domain.gtSelectRow.inspStatus == "W" || this.domain.lockedByOther;
    }

    isReadOnlyOrNoEditClsAccess() {
        return this.screenIsReadOnly() || !this.hasEditClsAccess();
    }

    hasEditClsAccess() {
        return self.domain.gtSelectRow.inspStatus != 'C' || (self.domain.gtSelectRow.inspStatus == 'C' && self.userData.gtData.gtPwadmin.editClosedCal == 'T');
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
            "helpdoc_key":         "INSPECTORS_REMARKS"
        };
        this.setupAttachBars(this.inspectorsRemarksSettings);
        this.domain.allAttachmentBarSettings = [ this.inspectorsRemarksSettings ];
    }

    loadResultRemarks() {
        let self = this;
        this.currentCalibRec.isRemarkRevised = 'F';
        this.getMemoText(this.currentCalibRec.calRecMtsn).then(data => {
            self.timeout(function() {
                self.currentCalibRec.remarkText = data;
                self.orignalCalibRec.remarkText = data;
            });
        }).catch(err => {
            // self.showWarningMessages(err);
            this.warningMessage = err;
            angular.element("#gtCalibResultsWarningModal").modal("show");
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
                    this.gtProcessCaliResultsService.getMemoText(gtMemoTextRequestDTO).then(data => {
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
        this.currentCalibRec.attachmentGrp = attachmentGrp;
        this.screenDataModified();
    }

    // loadGridData() {
    //     this.domain.RINonTraceableResultData = this.domain.modifiedRiIdentRec ? (this.domain.modifiedRiIdentRec.linkedNcRecords ? this.domain.modifiedRiIdentRec.linkedNcRecords : []) : [];
    //     this.mapSource = new DevExpress.data.DataSource({
    //         store: this.domain.RINonTraceableResultData,
    //         paginate: false
    //     });
    //     this.RINonTraceableResultGridConfig = this.getListGridConfig(this);
    // }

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
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.viewOnlyUser && self.hasEditClsAccess()) {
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
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.viewOnlyUser && self.hasEditClsAccess()) {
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
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnlyUser || !self.hasEditClsAccess() ) {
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
            "dataSourceName":    "currentCalibRec",
            "bindValue":         "startDate",
            "ngChangeEventName": "screenDataModified",
            "helpdoc_key":       "DATE_STARTED"
        },
        {
            "id":                      "supplier",
            "elementType":             "searchableinput",
            "displayLabelID":          "SUPPLIER",
            "isVisible":               true,
            "isReadOnly":              true,
            "dataSourceName":          "currentCalibRec",
            "bindValue":               "supplier",
            "ngClickEventName":        "handleSupplierFindForm",
            "isRequiredIconVisible":   false,
            "ngChangeEventName":       "screenDataModified",
            "ngBlurEventName":         "checkSupplier",
            "isDrilldown":             true,
            "drilldownClickEventName": "supplierDrillDownOpen",
            "maxlength":               "30",
            "helpdoc_key":             "SUPPLIER"

        },
        {
            "id":                    "siteCode",
            "elementType":           "dropdown",
            "displayLabelID":        "SITE_CODE",
            "isVisible":             true,
            "isReadOnly":            true,
            "dataSourceName":        "currentCalibRec",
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
            "dataSourceName":    "currentCalibRec",
            "bindValue":         "cirtificateNumber",
            "ngChangeEventName": "screenDataModified",
            "maxlength":         "30",
            "helpdocc_key":      "CERTIFICATE_NUMBER"

        },
        {
            "id":                "completeDate",
            "elementType":       "date",
            "displayLabelID":    "DATE_CALIBRATION_COMPLETED",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "currentCalibRec",
            "bindValue":         "completeDate",
            "ngBlurEventName":   "",
            "ngChangeEventName": "screenDataModified",
            "helpdoc_key":       "DATE_COMPLETED"

        },
        {
            "id":                "endLogin",
            "elementType":       "mixedcasesearchableinput",
            "displayLabelID":    "COMPLETED_BY",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "currentCalibRec",
            "bindValue":         "endLogin",
            "ngChangeEventName": "screenDataModified",
            "ngClickEventName":  "openAssignedToFindForm",
            "maxlength":         "8",
            "helpdoc_key":       "COMPLETED_BY"
        },
        {
            "id":                "calDueDate",
            "elementType":       "date",
            "displayLabelID":    "DATE_CURRENT_CALIBRATION_DUE",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "currentCalibRec",
            "bindValue":         "calDueDate",
            "ngChangeEventName": "screenDataModified",
            "helpdoc_key":       "DATE_DUE"
        },
        {
            "id":              "frequency",
            "elementType":     "number",
            "displayLabelID":  "FREQUENCY",
            "isVisible":       true,
            "isReadOnly":      true,
            "dataSourceName":  "currentCalibRec",
            "bindValue":       "frequency",
            "ngBlurEventName": "",
            "helpdoc_key":     "FREQUENCY"
        },
        {
            "id":             "frequencyType",
            "elementType":    "input",
            "displayLabelID": "FREQUENCY_TYPE",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "currentCalibRec",
            "bindValue":      "frequencyType",
            "maxlength":      "8",
            "helpdoc_key":    "FREQUENCY_TYPE"
        },
        {
            "id":                "nextCalDate",
            "elementType":       "date",
            "displayLabelID":    "NEXT_CALIBRATION_DATE",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "currentCalibRec",
            "bindValue":         "nextCalDate",
            "ngChangeEventName": "screenDataModified",
            "helpdoc_key":       "DUE_DATE"
        },
        {
            "id":                "passOrFail",
            "elementType":       "dropdown",
            "displayLabelID":    "PASS_OR_FAIL",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "currentCalibRec",
            "dropdownselection": [ 'P', 'F' ],
            "bindValue":         "passOrFail",
            "ngBlurEventName":   "",
            "ngChangeEventName": "screenDataModified",
            "isRequired":        this.domain.gtType.reqPassFail == 'P',
            "helpdoc_key":       "PASS_OR_FAIL_CODE"
        },
        {
            "id":                    "ncNumber",
            "elementType":           "input",
            "displayLabelID":        "NC_NUMBER",
            "isVisible":             true,
            "isReadOnly":            true,
            "dataSourceName":        "currentCalibRec",
            "bindValue":             "ncNumber",
            "maxlength":             "10",
            "externalLinkEventName": "navigateToNcRecordForCal",
            "showSearch":            false,
            "helpdoc_key":           "NC_NUMBER"
        },
        {
            "id":             "ncStatus",
            "elementType":    "input",
            "displayLabelID": "NC_STATUS",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "currentCalibRec",
            "bindValue":      "ncStatus",
            "maxlength":      "3",
            "helpdoc_key":    "NC_STATUS"
        },
        {
            "id":                "calibWithAdj",
            "elementType":       "checkbox",
            "displayLabelID":    "CALIBRATED_WITH_ADJUSTMENT",
            "isVisible":         true,
            "drawRedBorder":     false,
            "isReadOnly":        true,
            "dataSourceName":    "currentCalibRec",
            "bindValue":         "calibWithAdj",
            "ngChangeEventName": "screenDataModified",
            "helpdoc_key":       "CALIBRATED_WITH_ADJUSTMENTS"

        },
        {
            "id":              "startedBy",
            "elementType":     "input",
            "displayLabelID":  "STARTED_BY",
            "isVisible":       true,
            "isReadOnly":      true,
            "dataSourceName":  "currentCalibRec",
            "bindValue":       "startedBy",
            "ngBlurEventName": "",
            "maxlength":       "8",
            "helpdoc_key":     "STARTED_BY"
        },
        {
            "id":             "whoModified",
            "elementType":    "input",
            "displayLabelID": "REVISED_BY",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "currentCalibRec",
            "bindValue":      "whoModified",
            "helpdoc_key":    "REVISED_BY_OR_REVIEWED_BY"
        },
        {
            "id":             "dateModifiedString",
            "elementType":    "input",
            "displayLabelID": "DATE_REVISED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "currentCalibRec",
            "bindValue":      "dateModifiedString",
            "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
        },
        {
            "id":                "calibrationCost",
            "elementType":       "number",
            "displayLabelID":    "CALIBRATION_COST",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "currentCalibRec",
            "bindValue":         "calibrationCost",
            "ngBlurEventName":   "",
            "ngChangeEventName": "screenDataModified",
            "helpdoc_key":       "CALIBRATION_COST",
            "numMaxValue":       99999999999.9999,
            "numMinValue":       0
        },
        {
            "id":                      "toolStatus",
            "elementType":             "codeWithDescription",
            "displayLabelID":          "TOOL_STATUS",
            "isVisible":               true,
            "isReadOnly":              true,
            "dataSourceName":          "currentCalibRec",
            "dropdownselection":       "statusList",
            "bindValue":               "toolStatus",
            "codePropertyName":        "gtStatusCode",
            "descriptionPropertyName": "statusDesc",
            "helpdoc_key":             "ASSET_STATUS"
        },
        {
            "id":                    "locationCode",
            "elementType":           "searchableinput",
            "displayLabelID":        "LOCATION_CODE",
            "isVisible":             true,
            "isReadOnly":            true,
            "dataSourceName":        "currentCalibRec",
            "bindValue":             "locationCode",
            // "ngChangeEventName": "handleCaChange",
            "ngClickEventName":      "openLocationFind",
            // "showSearch":        false,
            "isRequiredIconVisible": false,
            "ngChangeEventName":     "screenDataModified",
            "maxlength":             "60",
            "helpdoc_key":           "LOCATION_CODE"
        },
        ];
    }

    checkSupplier() {
        if (this.currentCalibRec && this.currentCalibRec.gtsn > 0 && this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0 && this.domain.gtSelectRow.businessUnit && this.currentCalibRec.supplier && this.currentCalibRec.gtMasterRec && this.currentCalibRec.gtMasterRec.calIntOrExt == "E") {
            this.commonValidateSupplierAndGetSiteCodes(this.currentCalibRec, this.currentCalibRec.supplier, this.domain.gtSelectRow.businessUnit);
        }
    }

    handleSupplierFindForm() {
        let params = {
            "mfgOnly": this.domain.gtType.toolMfgOnly == 'T'
        };
        this.findFormLoaded.supplierFindForm = true;
        this.timeout(() => {
            angular.element("#supplierQuery").modal("show");
            openSupplierFindForm(this, params);
        }, 0);
    }

    supplierFindFormGridClickOK(selectedRow) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow.supplierNumber) {
            this.currentCalibRec.supplier = selectedRow.supplierNumber;
            this.screenDataModified();
        }
    }

    validateSupplierAndGetSiteCodes() {
        this.checkSupplier();
    }

    openLocationFind() {
        this.findFormLoaded.locationFindForm = true;
        this.timeout(() => {
            angular.element( '#locationQuery' ).modal( 'show' );
            let lookupParams = {
                "moduleType": "GT"
            };
            openLocationFindForm(this, lookupParams, false);
        }, 0);
    }

    locationFindFormGridClickOK ( row ) {
        angular.element( '#locationQuery' ).modal( 'hide' );
        if (row && row[0].locateCode) {
            this.currentCalibRec.locationCode = row[0].locateCode;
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
            angular.element( '#standardTextQuery' ).modal( 'show' );
            openStandardTextFindForm( this, this.userData.businessUnit, "appliesToGtResult", copyToAttachmentDTO );
        }, 0);
    }

    standardTextFindFormGridClickOK ( memo, attachmentGrp, attachmentGrpUpdated ) {
        angular.element( '#standardTextQuery' ).modal( 'hide' );
        if ( this.currentCalibRec.remarkText ) {
            this.remarkText = this.currentCalibRec.remarkText + "\n" + memo;
            this.currentCalibRec.remarkText = this.remarkText;
        } else {
            this.remarkText = memo;
            this.currentCalibRec.remarkText = this.remarkText;
        }
        if (attachmentGrpUpdated) {
            this.inspectorsRemarksSettings.attachmentGrp = attachmentGrp;
            this.currentCalibRec.attachmentGrp = attachmentGrp;
        }
        this.currentCalibRec.isRemarkRevised = 'T';
        this.screenDataModified();
    }

    openStdToolNumAuditTrail() {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.toolNum) {
            let params = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": this.domain.gtSelectRow.businessUnit
            };
            this.gtProcessCaliResultsService.getGtStdToolsUsedHistoryList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#gtCalibResultsWarningModal").modal("show");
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
        if (this.domain.gtType.supValidate == 'V' && !this.currentCalibRec.supplier && this.currentCalibRec.gtMasterRec.calIntOrExt == "E") {
            this.warningMessage = this.vari[0].ENTER_VALID_SUPPLIER;
            angular.element("#gtCalibResultsWarningModal").modal("show");
            return false;
        }
        // if (this.currentCalibRec.startDate && this.currentCalibRec.completeDate &&
        //     (this.currentCalibRec.startDate > this.currentCalibRec.completeDate)) {
        //     this.warningMessage = this.vari[0].COMPLETION_DATE_CANNOT_PRECEDE_START_DATE;
        //     angular.element("#gtCalibResultsWarningModal").modal("show");
        //     return false;
        // }
        return true;
    }

    validateBeforeCompletion(ignoreReqToolValidation) {
        if (!this.validateBeforeSave()) {
            return;
        } else if (!this.currentCalibRec.passOrFail) {
            if (this.domain.gtType.reqPassFail == "P") {
                this.warningMessage = this.vari[0].ENTER_PASS_FAIL_VALUE_ON_REUSLTS_TAB;
                angular.element("#gtCalibResultsWarningModal").modal("show");
                return;
            } else if (this.domain.gtType.reqPassFail == "M" && !this.skipPassFailValidation) {
                this.warningYesNoMessage = this.vari[0].CONTINUE_PASS_FAIL_VALUE_ON_RESULTS_TAB;
                angular.element("#gtCalibResultsYesNoWarningModal").modal("show");
                return;
            }
        }
        if (this.domain.gtType.reqNcCalComplete == 'T' && this.currentCalibRec.passOrFail == 'F' && !this.currentCalibRec.ncNumber) {
            this.warningMessage = this.vari[0].FAILED_INSP_CANNOT_BE_COMPLETED_WITH_NO_LINKED_NC;
            angular.element("#gtCalibResultsWarningModal").modal("show");
            return;
        }
        if (this.domain.gtType.reqNcClsCalComplete == 'T' && this.currentCalibRec.ncStatus != 'CLS' && this.currentCalibRec.ncNumber && this.currentCalibRec.ncStatus) {
            this.warningMessage = this.vari[0].INSPECTION_CANNOT_BE_COMPLETED_WITH_AN_OPEN_LINKED_NC;
            angular.element("#gtCalibResultsWarningModal").modal("show");
            return;
        }
        // if (this.currentCalibRec.startDate && this.currentCalibRec.completeDate &&
        //     (this.currentCalibRec.startDate > this.currentCalibRec.completeDate)) {
        //     this.warningMessage = this.vari[0].COMPLETION_DATE_CANNOT_PRECEDE_START_DATE;
        //     angular.element("#gtCalibResultsWarningModal").modal("show");
        //     return false;
        // }
        // Criteria validation  gtType.statusRequired == 'T'

        if (this.validatePassFailValueForCriteria()) {
            return;
        }

        if (ignoreReqToolValidation || this.validateRequiredTools()) {
            this.saveOrCompleteCalibration(true);
        }
    }

    validatePassFailValueForCriteria() {
        let criteriaWithEmptyPassFail = this.domain.toolCriteria.filter(item => item.passFailRequired == 'T' && this.isNullOrEmpty(item.passFail));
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

    // Validate required tools usage
    validateRequiredTools() {
        let isValid = true;
        let gtToolUsageData = angular.copy(this.domain.gtToolUsageData);
        let gtCritRequiredTools = angular.copy(this.domain.gtCritRequiredTools);
        let gtCriteriaList = angular.copy(this.domain.toolCriteria);

        this.reqToolSatisfied(gtToolUsageData, gtCritRequiredTools, gtCriteriaList);

        let unSatisfiedRequiredTools = gtCritRequiredTools.filter(item => item.req_satisfied == false);
        if (unSatisfiedRequiredTools.length > 0) {
            let criteriaCodes = unSatisfiedRequiredTools.map(item => item.critCode).join(", ");
            if (this.domain.gtType.toolNumbersEntered == 'P') {
                let warningMessage = this.getVariMessage("NOT_ALL_REQUIRED_TOOLS_HAVE_BEEN_RECORDED_SOFT_WARN");
                warningMessage = warningMessage.replace("%1%", criteriaCodes);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (this.domain.gtType.toolNumbersEntered == 'M') {
                let warningMessage = this.getVariMessage("NOT_ALL_REQUIRED_TOOLS_HAVE_BEEN_RECORDED_PREVENT_WARN");
                warningMessage = warningMessage.replace("%1%", criteriaCodes);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.validateBeforeCompletion(true);
                        }
                    });
            }
            isValid = false;
        }
        return isValid;
    }

    reqToolSatisfied(toolUsageData, gtCritRequiredToolsData, gtCriteriaList) {
        this.normalizeAllReqAsset(gtCritRequiredToolsData);
        if (gtCriteriaList.length > 0 && toolUsageData.length > 0 && gtCritRequiredToolsData.length > 0) {
            gtCriteriaList.forEach(item => {
                let filteredToolUsageData = toolUsageData.filter(item2 => {
                    return ( item.critCode === item2.critCode ) && ( item.critSn === item2.critSn ) && ( item.critType === item2.critType );
                });
                let filteredCritRequiredToolsData = gtCritRequiredToolsData.filter(item2 => {
                    return (item.critCode === item2.critCode) && (item.critSn === item2.critSn) && (item.critRev === item2.critRev) && (item.businessUnit === item2.businessUnit);
                });
                this.compareToolNumAndAssetNum(filteredToolUsageData, filteredCritRequiredToolsData);
            });
        }
    }

    normalizeAllReqAsset(gtCritRequiredToolsData) {
        gtCritRequiredToolsData.forEach(item => {
            item.req_satisfied = false;
        });
    }

    compareToolNumAndAssetNum(toolUsageData, gtCritRequiredToolsData) {
        for (let item of toolUsageData) {
            let flag = false;
            for (let item2 of gtCritRequiredToolsData) {
                if (item.critSn == item2.critSn
                    && item.critCode == item2.critCode
                    && item.businessUnit == item2.businessUnit
                    && item.toolNum == item2.assetName
                    && item2.assetType === 'N'
                    && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamily(item, gtCritRequiredToolsData);
            }
        }
    }

    compareToolFamilyAndAssetFamily(element, gtCritRequiredToolsData) {
        for (let item of gtCritRequiredToolsData) {
            if (element.toolFamily != null
                && element.critSn == item.critSn
                && element.critCode == item.critCode
                && element.businessUnit == item.businessUnit
                && element.toolFamily == item.assetName
                && item.assetType === 'F'
                && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    saveOrCompleteCalibration(isComplete) {
        let currentCalibRec = angular.copy(this.currentCalibRec);
        this.covertDateFieldsForDB(currentCalibRec);
        currentCalibRec.remarkText = this.removeHeadAndBodyTagsFromHTML(currentCalibRec.remarkText);
        let params = {
            "isCompleting":             isComplete ? true : false,
            "isUpdating":               !isComplete,
            "gtCalRecordDTO":           currentCalibRec,
            "userAcceptedAllWarnings":  this.userAcceptedAllWarnings,
            "gtType":                   this.domain.gtType.gtype,
            "businessUnit":             this.domain.gtSelectRow.businessUnit,
            "gtsn":                     this.domain.gtSelectRow.gtsn,
            "toolValidWarningAccepted": this.toolValidWarningAccepted ? true : false,
            "recordType":               "CALIBRATION"
        };
        this.gtProcessCaliResultsService.updateGtCalibResultRecord(params).then(data =>{
            if (data.message && !data.message.includes("TOOL_VALID_FAILED=") && !this.hasCriteriaFailMessage(data)) {
                this.handleValidationErrors(data.message);
            } else if (data.message && data.message.includes("TOOL_VALID_FAILED=")) {
                this.handleFailedToolValidation(data);
            } else if (data.message && this.hasCriteriaFailMessage(data)) {
                this.handleFailedToolValidation(data);
            } else {
                this.userAcceptedAllWarnings = false;
                this.skipPassFailValidation = false;
                this.toolValidWarningAccepted = false;
                this.calibResultDataModified = false;
                this.domain.recordEdited = false;
                if (isComplete) {
                    this.domain.gtSelectRow.inspStatus = "C";
                }
                if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                    this.unlockRecord(this.domain.gtSelectRow.gtsn);
                }
                this.loadData();
            }
        });
    }

    hasCriteriaFailMessage(data) {
        return this.isResultDescFailedForCriteria(data) || data.message.includes("CRIT_STATUS_VALID_FAILED=");
    }

    isResultDescFailedForCriteria(data) {
        return data.critResultDescValidFailed && data.critResultDescFailedCriteriaList && data.critResultDescFailedCriteriaList.length > 0;
    }

    handleFailedToolValidation(data) {
        let message = data.message;
        this.critCodeString = message.split("=")[1];
        let errorMessage = "";
        let containPreventMessage = false;
        let confirmMessageList = [];
        if (message.includes("TOOL_VALID_FAILED=")) {
            if (this.domain.gtType.toolNumbersEntered == 'P') {
                errorMessage = this.vari[0].GT_COMPLETE_TOOL_VALIDATION_FAILED;
                errorMessage = errorMessage.replace("%1%", this.critCodeString);
                this.warningMessage = errorMessage;
                containPreventMessage = true;
                angular.element("#gtCalibResultsWarningModal").modal("show");
            } else if (this.domain.gtType.toolNumbersEntered == 'M') {
                errorMessage = this.vari[0].GT_COMPLETE_TOOL_VALIDATION_FAILED_YES_NO;
                errorMessage = errorMessage.replace("%1%", this.critCodeString);
                this.warningYesNoMessage = errorMessage;
                confirmMessageList.push(errorMessage);
            }
        } else if (message.includes("CRIT_STATUS_VALID_FAILED=")) {
            errorMessage = this.vari[0].GT_CRIT_STATUS_VALIDATION_FAILED;
            errorMessage = errorMessage.replace("%1%", this.critCodeString);
            this.warningMessage = errorMessage;
            containPreventMessage = true;
            angular.element("#gtCalibResultsWarningModal").modal("show");
        }  else if (!message.includes("CRIT_RESULT_VALID_FAILED")) {
            this.warningMessage = message;
            containPreventMessage = true;
            angular.element("#gtCalibResultsWarningModal").modal("show");
        }
        if (containPreventMessage == false && this.isResultDescFailedForCriteria(data)) {
            if (this.domain.gtType.reqResultText == 'P') {
                errorMessage = this.vari[0].GT_CRIT_RESULT_VALID_PREVENT;
                errorMessage = errorMessage.replace("%1%", data.critResultDescFailedCriteriaList.join(", "));
                this.warningMessage = errorMessage;
                this.messageDialogBoxService.show(errorMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                containPreventMessage = true;
            } else if (this.domain.gtType.reqResultText == 'M') {
                errorMessage = this.vari[0].GT_CRIT_RESULT_VALID_YES_NO;
                errorMessage = errorMessage.replace("%1%", data.critResultDescFailedCriteriaList.join(", "));
                this.warningYesNoMessage = errorMessage;
                confirmMessageList.push(errorMessage);
            }
        }
        if (containPreventMessage == false && confirmMessageList.length) {
            this.showConfirmationWarningsForToolCriteria(confirmMessageList, 0);
        }
    }

    showConfirmationWarningsForToolCriteria(messageList, index) {
        if (index == messageList.length) {
            this.toolValidWarningAccepted = true;
            this.validateBeforeCompletion();
        } else {
            this.messageDialogBoxService.show(messageList[index], this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(action => {
                    if (action == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.showConfirmationWarningsForToolCriteria(messageList, index + 1);
                    } else {
                        this.toolValidWarningAccepted = false;
                    }
                });
        }
    }

    handleFailedValidation(message, warningLangValue) {
        let failedValueString = message.split("=")[1];
        let errorMessage = "";
        errorMessage = warningLangValue;
        errorMessage = errorMessage.replace("%1%", failedValueString);
        this.warningMessage = errorMessage;
        angular.element("#gtCalibResultsWarningModal").modal("show");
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

        angular.element('#gtCalibResultsYesNoWarningModal2').modal('hide');
        this.showNextWarningMessage();
        // }
    }

    warningYesNoClickNo2() {
        angular.element('#gtCalibResultsYesNoWarningModal2').modal('hide');
        this.doFocus();
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0];

            this.focusId = key;
            this.warningYesNoMessage2 = this.vari[0].YES_NO_VARIABLE;
            this.warningYesNoMessage2 = this.warningYesNoMessage2.replace("%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID]);

            angular.element('#gtCalibResultsYesNoWarningModal2').modal('show');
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
            this.warningMessage = message;
            angular.element('#gtCalibResultsWarningModal').modal('show');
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
                angular.element('#gtCalibResultsWarningModal').modal('show');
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
        // let haveFail = false;
        // if (this.gtCalResultList) {
        //     for (let i = 0; i < this.gtCalResultList.length; i++) {
        //         let item = this.gtCalResultList[i];
        //         if (item.passFail == 'F') {
        //             haveFail = true;
        //         }
        //     }
        // }

        if (!this.currentCalibRec || /* this.currentCalibRec.passOrFail != 'F' || !this.currentCalibRec.passOrFail || */ !this.domain.gtSelectRow || this.domain.gtSelectRow.inspStatus == 'C' ||
                !this.domain.gtSelectRow.businessUnit || this.domain.gtType.usingNcTrace != 'T' || this.domain.ncPwadmin.allowDocumentCreation != 'T' /* || !haveFail */) {
            allowNcCreate = false;
        }
        return allowNcCreate;
    }

    generateNc() {
        this.findFormLoaded.linkedNcCreationPrompt = true;
        let record = Object.assign({}, this.currentCalibRec);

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
        return this.gtProcessCaliResultsService.getMemoText(params).then( data => {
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
        // this.info("createLinkedNcCallback ncRecord: ", ncRecord);
        this.currentCalibRec.ncsn = ncRecordInfo.ncsn;
        this.currentCalibRec.ncnumber = ncRecordInfo.ncNumber;
        this.currentCalibRec.ncStatus = ncRecordInfo.ncStatus;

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
            for (let i = 0;i < dataList.length;i++) {
                let existingTools = this.stdToolNumGridData ? this.stdToolNumGridData.map(row => row.toolNum) : [];
                if (existingTools.includes(dataList[i].toolNum)) {
                    this.warningMessage = this.vari[0].DUPLICATE_TOOL_NUMBER_EXIST;
                    this.warningMessage = this.warningMessage.replace("%1%", dataList[i].toolNum);
                    angular.element("#gtCalibResultsWarningModal").modal("show");
                    break;
                }
                this.addToolToGridDataSource(dataList[i]);
            }
        } else if (!multiSelect && dataList) {
            let existingTools = this.stdToolNumGridData ? this.stdToolNumGridData.map(row => row.toolNum) : [];
            if (existingTools.includes(dataList[0].toolNum)) {
                this.warningMessage = this.vari[0].DUPLICATE_TOOL_NUMBER_EXIST;
                this.warningMessage = this.warningMessage.replace("%1%", dataList[0].toolNum);
                angular.element("#gtCalibResultsWarningModal").modal("show");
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
        //Lock the record
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn && this.domain.lockedSn != this.domain.gtSelectRow.gtsn) {
            super.lockRecord(this.domain.gtSelectRow.gtsn);
        }
    }

    cancelToolGridEdit() {
        this.stdToolNumGridData = angular.copy( this.origStdToolNumGridData );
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
            angular.element("#gtCalibResultsWarningModal").modal("show");
            return;
        }
        let rIndex = gridGetRowIndexByKey(this.stdToolNumGridContainer, rowKeys[0]);
        dataGrid.deleteRow(rIndex);
        // this.toolGridDataModified();
    }

    saveToolGridData() {
        if (this.validateSavingToolData()) {
            let params = {
                "stdToolUsedList": this.stdToolNumGridData,
                "gtsn":            this.domain.gtSelectRow.gtsn,
                "businessUnit":    this.domain.gtSelectRow.businessUnit,
                "inspType":        "CALIBRATION"
            };
            this.gtProcessCaliResultsService.saveUpdateDeleteCalibStdTools(params).then(data =>{
                if (data.message && !data.message.includes("STD_TOOL_INVALID_FAILED=") && !data.message.includes("STD_TOOL_DUE_DATE_FAILED=")) {
                    this.warningMessage = data.message;
                    angular.element("#gtCalibResultsWarningModal").modal("show");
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
            for (let i = 0; i < this.stdToolNumGridData.length;i++) {
                if (!this.stdToolNumGridData[i].toolNum) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_TOOL_NUM_BEFORE_CONTI;
                    angular.element("#gtCalibResultsWarningModal").modal("show");
                    return false;
                }
            }
        }
        return true;
    }

    screenDataModified() {
        this.calibResultDataModified = true;
        this.domain.recordEdited = true;
        //Lock the record
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn && this.domain.lockedSn != this.domain.gtSelectRow.gtsn) {
            super.lockRecord(this.domain.gtSelectRow.gtsn);
        }
    }

    remarkChanged() {
        this.currentCalibRec.isRemarkRevised = 'T';
        this.screenDataModified();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordEdited) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#gtCalibResultsWarningModal' ).modal( 'show' );
                } else {
                    if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                        super.unlockRecord(this.domain.gtSelectRow.gtsn);
                        this.notificationService.unsubscribe("GT" + this.domain.gtSelectRow.gtsn + this.userData.businessUnit, this);
                    }
                    this.domain.lockedByOther = false;
                    if (!super.getGoingToState().includes("app.gtprocess")) {
                        this.clearStatusList();
                    }
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn > 0) {
                    super.unlockRecord(this.domain.gtSelectRow.gtsn);
                    this.notificationService.unsubscribe("GT" + this.domain.gtSelectRow.gtsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    printCert() {
        if (this.domain.gtSelectRow && this.domain.gtSelectRow.gtsn && this.domain.gtSelectRow.businessUnit) {
            let params = {
                "gtsn":         this.domain.gtSelectRow.gtsn,
                "businessUnit": this.domain.gtSelectRow.businessUnit,
            };
            this.gtProcessCaliResultsService.getCalRecord(params)
                .then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#gtCalibResultsWarningModal').modal('show');
                    } else {
                        if (data.gtCalRecord && data.gtCalRecord.calComplete && data.gtCalRecord.calComplete == "T") {
                            this.downloadCertReport();
                        } else {
                            this.warningMessage = this.vari[0].ENTER_VALID_CLOSED_GTSN;
                            angular.element('#gtCalibResultsWarningModal').modal('show');
                        }
                    }
                });
        }
    }

    downloadCertReport () {
        let form = this.constructCertDownloadForm();
        form.submit();
        document.body.removeChild( form );
        return;
    }

    constructCertDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'gt/gtCertificationLetter';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadCertForm( form );

        document.body.appendChild( form );

        return form;
    }

    addFieldsToDownloadCertForm ( form ) {
        let params = this.prepParamsForCertReport();

        Object.keys( params ).forEach( function ( key ) {
            var value = params[key];

            var hiddenField = document.createElement( "input" );
            hiddenField.setAttribute( "type", "hidden" );
            hiddenField.setAttribute( "name", key );
            hiddenField.setAttribute( "value", value );

            form.appendChild( hiddenField );
        } );
    }

    prepParamsForCertReport () {
        let params = {
            "gtsn":         this.domain.gtSelectRow.gtsn,
            "showImage":    true,
            "businessUnit": this.domain.gtSelectRow.businessUnit,
        };
        return params;
    }

    handlePrintLabelOption() {
        if (this.userData.businessUnitObj.printCsvLblFile == 'C') {
            this.createCsv();
        } else if (this.userData.businessUnitObj.printCsvLblFile == 'P') {
            this.openCalibrationLabelOption();
        } else {
            this.saveLabelData();
        }
    }

    saveLabelData() {
        if (!this.validateRequestData()) {
            this.messageDialogBoxService.show(this.vari[0].INVALID_REQUEST, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let gtCalCSVData = this.prepParamsForCsv();
        let params = {
            "businessUnit": this.userData.businessUnit,
            "gtCalCSVData": gtCalCSVData
        };

        this.gtProcessCaliResultsService.saveLabelData(params).then(data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.messageDialogBoxService.show(this.vari[0].GT_CAL_LABEL_RECORD_SAVED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    prepParamsForCsv() {
        return {
            "toolNum":         this.domain.gtSelectRow.toolNum,
            "toolDesc":        this.domain.gtSelectRow.toolNumDesc,
            "partNumber":      this.gtMaster.partNumber,
            "calCompleteDate": this.frmtDateToDate(this.currentCalibRec.completeDate),
            "calDueDate":      this.frmtDateToDate(this.currentCalibRec.calDueDate),
            "passFail":        this.currentCalibRec.passOrFail,
            "certNumber":      this.currentCalibRec.cirtificateNumber
        };
    }

    createCsv () {
        let form = this.constructCsvDownloadForm();
        form.submit();
        document.body.removeChild( form );
    }

    constructCsvDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'gt/downloadGtCalCSV';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToCsvDownloadForm( form );

        document.body.appendChild( form );
        this.messageDialogBoxService.show(this.vari[0].CSV_CREATED, this.enums.MESSAGE_DIALOG_BOX.OK);
        return form;
    }

    addFieldsToCsvDownloadForm ( form ) {
        let data = JSON.stringify( this.prepParamsForCsv() );
        let hiddenField = document.createElement( "input" );
        hiddenField.setAttribute( "type", "hidden" );
        hiddenField.setAttribute( "name", "data" );
        hiddenField.setAttribute( "value", data );
        form.appendChild( hiddenField );
    }

    openCalibrationLabelOption() {
        angular.element('#calibrationLabel').modal('show');
        if (!this.labelType) {
            this.labelType = "v1";
        }
    }

    printLabel () {
        if (this.validateRequestData()) {
            angular.element('#calibrationLabel').modal('hide');
            let form = this.constructDownloadForm();
            form.submit();
            document.body.removeChild(form);
        }
        return;
    }

    validateRequestData() {
        let isValid = true;
        if (!this.domain.gtSelectRow.gtsn || !this.userData.businessUnit) {
            isValid = false;
        }
        return isValid;
    }

    constructDownloadForm() {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + "gt/getLabel";
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return form;
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
    }

    prepParamsForReport() {
        let params = {};
        params.gtsn = this.domain.gtSelectRow.gtsn;
        params.businessUnit = this.userData.businessUnit;
        params.labelType = this.labelType;
        return params;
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
            "value":    'vm.currentCalibRec.remarkText',
            "readOnly": 'vm.isReadOnlyOrNoEditClsAccess()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.currentCalibRec.supplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.currentCalibRec.siteCode);
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            this.findFormLoaded.infoDrillDown = true;
            this.timeout(() => {
                showInfoDrilldown(this, caption, params);
            }, 0);
        }
    }

    openAssignedToFindForm() {
        this.findFormLoaded.reassigneeFindForm = true;
        this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPersonApprovalGroupModal(this, "GT_PROCESS");
        }, 0);
    }

    setValueFromAssigneeFindForm(newWhoResp) {
        this.currentCalibRec.endLogin = newWhoResp;
        this.screenDataModified();
    }
}

export default GtProcessCaliResultsController;
