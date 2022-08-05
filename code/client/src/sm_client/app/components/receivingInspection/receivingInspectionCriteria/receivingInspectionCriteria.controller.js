// LINT_TAG 63402B5C1B9B0A4B2DF7689AA100931E6B73B7667693E119308E6C55453A84DC
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import moment from 'moment';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openCommonCriteriaFindForm } from "../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller";
import { openMemoTextFindForm } from '../../common/memoTextFindForm/memoTextFindForm.controller';
import { checkSkillValidation } from '../../common/skillValidation/skillValidation.controller';
import { openSkillLevelOverride } from '../../common/skillLevelOverride/skillLevelOverride.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import GridController, { getGridInstance, getToolBarConfig, gridGetSelectedRowsDataAll, initGridStateStoring } from '../../grid/grid.controller';
import ReceivingInspectionController from '../receivingInspection.controller';
import { openCritRecMeasurementPopUp } from '../../common/critRecMeasurementsPopUp/critRecMeasurementsPopUp.controller';

var inputElem = null;

class ReceivingInspectionCriteriaController extends ReceivingInspectionController {
    constructor(receivingInspectionCriteriaService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, $compile, receivingInspectionService, messageDialogBoxService, notificationService, riParametersDomain) {
        super("receivingInspectionCriteria", receivingInspectionCriteriaService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, true, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$timeout = $timeout;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.receivingInspectionCriteriaService = receivingInspectionCriteriaService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.RICriteriaGridContainer = this.enums.RECEIVING_INSPECTION_CRITERIA_LIST_GRID_CONTAINER;
        this.RICriteriaGenericName = this.enums.RECEIVING_INSPECTION_CRITERIA_LIST_GENERIC_NAME;
        this.RIToolUsageGridContainer = this.enums.RECEIVING_INSPECTION_CRITERIA_RECORD_TOOL_GRID_CONTAINER;
        this.riFaiDetailGridContainer = this.enums.RECEIVING_INSPECTION_CRITERIA_FAI_GRID_CONTAINER;
        this.RIToolListingGridContainer = this.enums.RI_TOOL_USAGE_GRID_CONTAINER;
        this.RIToolUsageGridGenericName = this.RI_TOOL_USAGE_GRID_GENERIC_NAME;
        this.$q = $q;
        this.transparentImage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
        this.inspectionImage = this.transparentImage;
        this.inspectionData = {};
        this.loading = false;
        this.loadingFirstArticle = false;
        this.editingField = false;
        this.showCriteiaText = true;
        this.validationData = null;
        this.validationMap = new Map();
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSkillLevelValueSn = null;
        this.reqToolListingData = [];
        this.findFormLoaded = {};
        this.toolNumEntry = {
            "toolNum":            "",
            "toolNumDesc":        "",
            "toolBeingValidated": false
        }; //Tool entered on record tools dialog
        this.criteriaToolUsageData = []; //Dataset used by the record tools grid.
        let self = this;
        this.firstLoad = true;
        this.riParametersDomain = riParametersDomain;
        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', (event, arg) => {
            this.firstLoad = true;
            self.setEditingStatus();
            self.loadData();
        });

        if (!this.domain.RICriteriaListData) {
            this.domain.RICriteriaListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.RICriteriaListData,
            "paginate": false
        });
        this.fieldReadOnly = true;
        this.canEditCriteriaGridAndResults = false;
        this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI) && this.domain.currentSelectedRI.startedBy == this.userData.loginId);
        this.getAttachmentSettings();
        if (!this.objectIsEmpty(this.domain.currentSelectedRI) && !this.domain.previewCriteria) {
            this.setEditingStatus();
            this.loadData();
        }

        if (this.domain.previewCriteria) {
            this.loadCriteriaFromDomain();
        }

        if (!this.domain.riFirstArticle || this.domain.riFirstArticle.risn !== this.domain.currentSelectedRI.risn) {
            this.loadFirstArticle();
        }

        this.faiPartTypes = [ {
            "id":   'D',
            "name": this.vari[0].DETAIL
        }, {
            "id":   'A',
            "name": this.vari[0].ASSEMBLY
        } ];

        this.faiFaiTypes = [ {
            "id":   'P',
            "name": this.vari[0].PARTIAL
        }, {
            "id":   'F',
            "name": this.vari[0].FULL
        } ];

        $scope.$on('RELOAD_CRITERIA_TAB', () => {
            this.firstLoad = true;
            self.setEditingStatus();
            self.loadData();
        });

        $scope.$on('RELOAD_PREVIEW_CRITERIA_TAB', () => {
            this.firstLoad = true;
            self.loadCriteriaFromDomain();
        });

        $scope.$on('SAVE_RECEIVING_INSPECTION_CHANGES', () => {
            let rows = [];
            for (let i = 0; i < self.domain.RICriteriaListData.length; i++) {
                if (self.domain.RICriteriaListData[i].riResultPk == self.domain.currentSelectedRICriteria.riResultPk) {
                    rows.push(self.domain.RICriteriaListData[i]);
                }
            }
            if (self.isInAutoAcceptMode) {
                for (var j = 0 ; j < self.domain.RICriteriaListData.length ; j++) {
                    if (self.domain.RICriteriaListData[j].machineDataChanged) {
                        if (!rows.includes(self.domain.RICriteriaListData[j])) {
                            rows.push(self.domain.RICriteriaListData[j]);
                        }
                    }
                }
            }
            self.defer = $.Deferred();
            self.validateCriteria(rows);
            self.defer.done(data => {
                if (data == true) {
                    var saveDefer = self.saveMultiRow(rows);
                    saveDefer.then(() => {
                        self.loadInspectionData();
                    });
                }
            });
        });
        $scope.$on('CANCEL_RECEIVING_INSPECTION_CHANGES', function () {
            // self.dataModified();
            self.domain.RICriteriaListData = angular.copy(self.domain.actualCriteriaGridData);
            self.domain.currentSelectedRICriteria = self.domain.RICriteriaListData[0];
            self.domain.currentRICriteriaIndex = 0;
            self.changeSelectedRow();
            self.loadInspectionData();
        });

        this.retrievalMethods = [
            {
                "Method": "Entry"
            },
            {
                "Method": "Formula"
            },
            {
                "Method": "Polling"
            },
            {
                "Method": "Static"
            },
            {
                "Method": "Text"
            }
        ];
        this.customDataCalcGridContainer = "riInspectCustomDataCalcGridContainer";
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
        this.contractInstructions();
        this.loadFindings();
        this.loadActionCodes();
    }

    getRIToolListingGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getRIToolGridColumns( self.vari[0] );
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'req_satisfied') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.req_satisfied) {
                            container.append(self.$compile(`<i class="glyphicon glyphicon-ok
                         noMargin pull-right" style="color:green"></i>`)(self.scope));
                        } else {
                            container.append(self.$compile(`<i class=" glyphicon glyphicon-remove
                            noMargin pull-right" style="color:red"></i>`)(self.scope));
                        }
                    };
                }
            });
        };
        gridConfig.height = 300;
        return gridConfig;
    }
    getRIToolGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang.ASSET_NUMBER_ASSET_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'req_satisfied',
                "caption":   "Req Satisfied"
            } ];
        return columns;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.faiTextArea',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    checkSkillValidation(params) {
        if (!this.validatingSkillLevel || params.value != this.validatingSkillLevelValue || params.valueSn != this.validatingSkillLevelValueSn) {
            this.validatingSkillLevel = true;
            this.validatingSkillLevelValue = params.value;
            this.validatingSkillLevelValueSn = params.valueSn;
            this.findFormLoaded.tipskillvalidation = true;
            this.timeout(() => {
                checkSkillValidation(this, params);
            }, 0);
        }
    }

    hasTriedValidation (critCode, riResultPk) {
        return this.validationMap.has(`${critCode}:${riResultPk}`);
    }

    hasValidationPassed (critCode, riResultPk) {
        let entry = this.validationMap.get(`${critCode}:${riResultPk}`);
        if (entry) {
            return entry.validated;
        } else {
            return false;
        }
    }

    hasValidationFailed (critCode, riResultPk) {
        let entry = this.validationMap.get(`${critCode}:${riResultPk}`);
        if (entry) {
            return !entry.validated;
        } else {
            return false;
        }
    }

    setEditingStatus() {
        this.fieldReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || !this.editAccessBasedOnModuleSetup || this.domain.readOnlyRiRecord ||
                            (this.domain.currentSelectedRI.inspStatus == "C" && this.domain.riPwAdmin.editClosedInsp == 'F');
        this.canEditCriteriaGridAndResults = !this.fieldReadOnly;
        this.fieldReadOnly = this.fieldReadOnly || this.getInspStatus() == 'W';
    }

    loadCriteriaFromDomain() {
        this.loading = true;
        if (this.domain.previewCriteria) {
            this.fieldReadOnly = true;
            this.canEditCriteriaGridAndResults = false;
        } else {
            this.setEditingStatus();
        }
        this.domain.RICriteriaListData = this.domain.RICriteriaListData ? this.domain.RICriteriaListData : [];
        this.setMeasurementFailed();
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.RICriteriaListData.slice(),
            "paginate": false
        });
        this.loadAuxillaryData().then(() => {
            this.domain.previewCriteria = false;
            this.domain.initiationCriteria = false;
            setTimeout(() => {
                this.loading = false;
            }, 300);
        });
    }

    loadFirstArticle() {
        this.loadingFirstArticle = true;
        let params = {
            "businessUnit": this.userData.businessUnit,
            "risn":         this.domain.currentSelectedRI.risn
        };
        this.receivingInspectionCriteriaService.riGetRiFirstArticle(params).then(data => {
            $log.info("riGetRiFirstArticle result: ", data);
            setTimeout(() => {
                this.loadingFirstArticle = false;
            }, 300);
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.domain.riFirstArticle = data.riFirstArticle;
                this.domain.riFirstArticleTransact = data.riFaTrans;
            }
        });
    }

    loadData() {
        this.loading = true;
        this.loadingFirstArticle = true;
        let params = {
            "businessUnit": this.userData.businessUnit,
            "risn":         this.domain.currentSelectedRI.risn
        };
        this.receivingInspectionCriteriaService.getRiCriteriaList(params).then(data => {
            $log.info("getRiCriteriaList result: ", data);
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.domain.currentRICriteriaIndex = 0;
                this.domain.currentSelectedRICriteria = {};
                this.domain.actualCriteriaGridData = data.riCriteriaRecords ? data.riCriteriaRecords : [];
                this.domain.RICriteriaListData = angular.copy(this.domain.actualCriteriaGridData);
                this.domain.currentSelectedRICriteria = this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex];
                this.changeSelectedRow();
                this.inspectionData.specificCriteriaDTOList = this.domain.RICriteriaListData;
                this.setMeasurementFailed();
                this.mapSource = new DevExpress.data.DataSource({
                    "store":    this.domain.RICriteriaListData.slice(),
                    "paginate": false
                });
                this.loadAuxillaryData().then(() => {
                    setTimeout(() => {
                        this.loading = false;
                        if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn > 0) {
                            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                            this.checkRecordLockStatus(this.domain.currentSelectedRI.risn).then( data => {
                                if (!this.objectIsEmpty(data)) {
                                    if (data.message) {
                                        this.ipInspectInspectMessage = this.getVariMessage(data.message);
                                        angular.element('#riInspectInspectWarn').modal('show');
                                    } else if ( data.isLocked && this.domain.lockedByOther) {
                                        //Only two fields are editable in screen
                                        this.setScreenViewOnly();
                                        if (data.lockedBy != this.userData.loginId) {
                                            this.ipInspectInspectMessage = this.generateRecordLockInfoMessage(data);
                                            angular.element('#riInspectInspectWarn').modal('show');
                                        }
                                    } else {
                                        this.subscribeRecordLockUpdate(this.domain.currentSelectedRI);
                                    }
                                }
                            });
                        }
                    }, 300);
                });
                this.loadFirstArticle();
            }
        });
    }

    loadAuxillaryData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "risn":         this.domain.currentSelectedRI.risn
        };
        let promise = new Promise((resolve1, reject1) => {
            let identPromise = new Promise((resolve, reject) => {
                if (!this.objectIsEmpty(this.domain.riIdentRec) && this.domain.riIdentRec.riRecord.risn == this.domain.currentSelectedRI.risn) {
                    this.setEditingStatus();
                    resolve(this.domain.riIdentRec);
                }
                this.dataService.getRIIdent(params).then(result => {
                    let data = result.data;
                    $log.info("getRIIdent results: ", data);
                    if (data.message) {
                        this.showWarningMessages(data.message);
                        reject();
                    } else {
                        data.riRecord.dateInsp = data.riRecord.dateInsp ? new Date(data.riRecord.dateInsp) : null;
                        this.domain.riIdentRec = data;
                        if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
                            this.domain.riIdentRec.calculatedShelfLifeExpirationDate = new Date(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
                        }
                        this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
                        this.setEditingStatus();
                        resolve(data);
                    }
                });
            });
            identPromise.then(riIdent => {
                this.receivingInspectionCriteriaService.getRiInspectAuxData(params).then(data => {
                    if (data.message) {
                        this.showWarningMessages(data.message);
                        resolve1([]);
                    } else {
                        this.inspectionData = {
                            ...riIdent,
                            ...data
                        };
                        this.inspectionData.operationStati = !this.inspectionData.operationStati ? [] : this.inspectionData.operationStati;
                        this.inspectionData.operationStati.push({
                            "statusCode": ''
                        });
                        this.riToolUsageData = this.inspectionData.toolList;
                        if (!this.RICriteriaGridConfig) {
                            this.RICriteriaGridConfig = this.getListGridConfig(this);
                        }
                        this.loadInspectionData();
                        resolve1([]);
                    }
                });
            });
        });
        return promise;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.RICriteriaGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRICriteria, false);
    }

    refreshGrid(container) {
        let dataGrid = getGridInstance(container);
        dataGrid.refresh();
    }

    getAttachmentSettings() {
        this.faiAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.currentSelectedRICriteria ? this.domain.currentSelectedRICriteria.originatingBusinessUnit : "",
            "attachmentGrp":       this.domain.currentSelectedRICriteria ? this.domain.currentSelectedRICriteria.instAttachmentGrp : 0,
            "viewingDoc":          false
        };
        this.resultAttachSettings = {
            "isViewOnly":          !this.validatedCriteria || !this.canEditCriteriaGridAndResults,
            "moduleType":          "RI",
            "canInsertAttachment": this.validatedCriteria,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.currentSelectedRICriteria ? this.domain.currentSelectedRICriteria.businessUnit : "",
            "attachmentGrp":       this.domain.currentSelectedRICriteria ? this.domain.currentSelectedRICriteria.resultAttachmentGrp : 0,
            "viewingDoc":          false
        };
        this.instructionEditAttachSettings = {
            "isViewOnly":          !this.validatedCriteria || (this.domain.riPwAdmin.insertCriteria == 'F' && this.domain.riIdentRec.riRecord && this.domain.riIdentRec.riRecord.inspStatus != 'W'),
            "moduleType":          "RI",
            "canInsertAttachment": this.validatedCriteria,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.faiAttachSettings);
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.instructionEditAttachSettings);
        this.setupAttachBars(this.resultAttachSettings);
        this.domain.allAttachmentBarSettings = [
            this.resultAttachSettings,
            this.instructionEditAttachSettings
        ];
    }

    criteriaStatusUpdate(row) {
        if (!row.operationStatus) {
            if (row.failQty > 0) {
                row.operationStatus = this.domain.riSetup.dfltCritStatus;
            } else if (row.failQty < 1 && row.passQty > 0) {
                row.operationStatus = this.domain.riSetup.dfltCritStatus;
            }
        } else if (row.operationStatus == this.domain.riSetup.dfltCritStatus && row.failQty == 0 && row.passQty == 0) {
            row.operationStatus = "";
        }
    }

    attributeUpdate (row) {
        if (row.measurementType == 'A' && row.sampleSize > 1 && this.countRIResultRows(row.riResultPk) == 1) {
            if (row.failQty && row.failQty > 0) {
                row.attribute = 'FAIL';
            } else if (row.passQty && row.passQty > 0) {
                row.attribute = 'PASS';
            } else {
                row.attribute = null;
            }
        }
    }

    loadInspectionData() {
        this.zoom = 1;
        // $('#resultRemarks').attr('contenteditable', (this.getInspStatus() != 'C') && !this.fieldReadOnly);
        // $('#instructions').attr('contenteditable', (this.domain.currentSelectedRICriteria && this.domain.currentSelectedRICriteria.critType == 'X') && !this.fieldReadOnly);
        //this.resultAttachSettings.attachmentGrp = this.domain.currentSelectedRICriteria.resultAttachmentGrp;
        this.getAttachmentImage(this.domain.currentSelectedRICriteria ? this.domain.currentSelectedRICriteria.attachmentGrpViewable : 0);
        // this.getAttachmentImage(6);
        this.loadMemoTexts();
        this.getAttachmentSettings();
        this.tryAutoExpandInstructions();
    }

    // on selection Changed
    reqSerialMeasurement() {
        var canContinue = true;
        if (this.inspectionData.riRecord.isLotControlled != 'T' && this.inspectionData.riRecord.isSerialized == 'T' && this.domain.riSetup.requireSerialMeasurements == 'T') {
            if (this.domain.currentSelectedRICriteria.measurementType == 'V' && (this.domain.currentSelectedRICriteria.serialNum === 'undefined' || this.domain.currentSelectedRICriteria.serialNum == null)) {
                if (this.domain.currentSelectedRICriteria.measure) {
                    canContinue = false;
                    this.messageDialogBoxService.show(this.vari[0].ENTER_SERIAL_FOR_VARIABLE_CRITERIA, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        }

        return canContinue;
    }

    getListGridConfig(self) {
        self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.receivingInspectionCriteriaService.getListGridColumns(this.vari[0], this.domain.riSetup, this.domain.currentSelectedRI, this.domain, this.canEditCriteriaGridAndResults, self);
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        /*gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };*/
        gridConfig.grouping = {
            "autoExpandAll": true,
            "expandMode":    "rowClick"
        },
        gridConfig.groupPanel = {
            "visible": true
        },
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        gridConfig.sorting = {
            "mode": 'none'
        };
        gridConfig.height = 300;

        // Drop Down
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'defectCode') {
                    let defectCodes = angular.copy(self.inspectionData.defectCodes);
                    defectCodes.push({ "defectCode": '' });
                    col.lookup = {
                        "dataSource": function (options) {
                            return {
                                "store": defectCodes
                            };
                        },
                        "valueExpr":   'defectCode',
                        "displayExpr": (item) => {
                            if (item) {
                                return item.defectCode + (item.defLongDesc ? " - " + item.defLongDesc : "");
                            }
                        }
                    };
                }
                if (col.dataField === 'serialNum') {
                    let transactList = angular.copy(self.inspectionData.transactList);
                    transactList.push({ "beginningSn": '' });
                    col.lookup = {
                        "dataSource":  transactList,
                        "valueExpr":   'beginningSn',
                        "displayExpr": 'beginningSn'
                    };
                }
                if (col.dataField === 'attribute') {
                    col.lookup = {
                        "dataSource": [ {
                            "key":   'PASS',
                            "value": 'PASS'
                        },
                        {
                            "key":   'FAIL',
                            "value": 'FAIL'
                        },
                        {
                            "key":   '',
                            "value": ''
                        }
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if (col.dataField === 'operationStatus') {
                    let operationStati = angular.copy(self.inspectionData.operationStati);
                    operationStati.push({ "statusCode": '' });
                    col.lookup = {
                        "dataSource": function (options) {
                            return {
                                "store": operationStati
                            };
                        },
                        "valueExpr":   'statusCode',
                        "displayExpr": 'statusCode'
                    };
                }
                if (col.dataField === 'actionCode') {
                    col.lookup = {
                        "dataSource": function (options) {
                            let dataSourceConfiguration = {
                                "store": self.actionList ? self.actionList : []
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'actionCode',
                        "displayExpr": 'actionCode'
                    };
                }
                if (col.dataField === 'findingCode') {
                    col.lookup = {
                        "dataSource": function (options) {
                            let dataSourceConfiguration = {
                                "store": self.findingList ? self.findingList : []
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'findingCode',
                        "displayExpr": 'findingCode'
                    };
                }
            });
        };

        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                if (self.domain.riSetup.activateFirstArticle == 'T' && e.data.firstarticle == 'T') {
                    $log.info('firstarticle', e);
                    e.rowElement.css('background', 'yellow');
                }
            }
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            this.gridInstance = getGridInstance(this.RICriteriaGridContainer);
            let keys = this.gridInstance.getSelectedRowKeys();
            if (keys.length == 0) {
                this.domain.currentRICriteriaIndex = 0;
                this.domain.currentSelectedRICriteria = this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex];
                e.component.selectRowsByIndexes(this.domain.currentRICriteriaIndex);
                this.validatedCriteria = false;
                if (this.domain.currentSelectedRICriteria && this.getInspStatus() != 'W') {
                    let params = {
                        "value":       this.domain.currentSelectedRICriteria.critCode,
                        "valueSn":     this.domain.currentSelectedRICriteria.riResultPk,
                        "valueType":   "riCriteria",
                        "modLinkFrom": "RI_RESULT",
                        "module":      "RI"
                    };
                    this.validationData = this.domain.currentSelectedRICriteria;
                    self.checkSkillValidation(params);
                }
                this.loadInspectionData();
            } else {
                e.component.selectRows(keys, false);
            }
            if (!this.loading && this.firstLoad && this.domain && this.domain.riSetup && this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
                e.component.columnOption('faiComplete', 'visible', (this.domain.riSetup.activateFirstArticle == 'T') && (this.domain.modifiedRiIdentRec.riRecord.iitype == 'F') ? true : false);
                e.component.refresh();
                this.firstLoad = false;
            }
            //  else {
            //     this.domain.currentSelectedRICriteria = this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex];
            //     e.component.selectRowsByIndexes(this.domain.currentRICriteriaIndex);
            // }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow') {
                $log.info('onEditorPreparing', e);
                if (e.dataField == 'defectCode' && e.parentType == 'dataRow' && !((e.row.data.sampleSize > 1 && e.row.data.measurementType == 'A' && self.countRIResultRows(e.row.data.riResultPk) == 1 && e.row.data.failQty > 0) || e.row.data.isMeasurementFailed || (e.row.data.measurementType == 'A' && e.row.data.attribute == 'FAIL'))) {
                    e.cancel = true;
                    return;
                }
                // if (e.dataField == 'operationStatus' && e.parentType == 'dataRow' && !((e.row.data.sampleSize > 1 && e.row.data.measurementType == 'A' && self.countRIResultRows(e.row.data.riResultPk) == 1 && (e.row.data.passQty > 0 || e.row.data.failQty > 0)) || e.row.data.attribute || (e.row.data.measure !== null && e.row.data.measure !== undefined))) {
                //     e.cancel = true;
                //     return;
                // }
                if (e.dataField == 'passQty' && e.parentType == 'dataRow' && !(e.row.data.sampleSize > 1 && e.row.data.measurementType == 'A' && self.countRIResultRows(e.row.data.riResultPk) == 1)) {
                    e.cancel = true;
                    return;
                }
                // if (e.dataField == 'failQty' && e.parentType == 'dataRow' && !(e.row.data.sampleSize > 1 && e.row.data.measurementType == 'A' && self.countRIResultRows(e.row.data.riResultPk) == 1)) {
                //     e.cancel = true;
                //     return;
                // }
                if (e.row && this.hasValidationFailed(e.row.data.critCode, e.row.data.riResultPk)) {
                    // e.editorOptions.disabled = true;
                    e.cancel = true;
                } else {
                    if (e.dataField == "attribute" || e.dataField == "operationStatus" || e.dataField == "defectCode") {
                        e.editorOptions.onFocusIn = function (e1) {
                            if (!(e1.component.option("opened")) && !self.hasValidationFailed(e.row.data.critCode, e.row.data.riResultPk)) {
                                e1.component.open();
                                if (self.getInspStatus() != 'W' && !self.hasTriedValidation(e.row.data.critCode, e.row.data.riResultPk)) {
                                    let params = {
                                        "value":       e.row.data.critCode,
                                        "valueSn":     e.row.data.riResultPk,
                                        "valueType":   "riCriteria",
                                        "modLinkFrom": "RI_RESULT",
                                        "module":      "RI"
                                    };
                                    self.validationData = e.row.data;
                                    self.checkSkillValidation(params);
                                }
                            }
                        };
                        if (e.dataField == "defectCode") {
                            e.editorOptions.onOpened = (f) => {
                                f.component._popup.option('width', 250);
                            };
                        }
                    } else if (e.dataField == "measure") {
                        e.editorOptions.onKeyDown = (args) => {
                            if (args.event.keyCode == 38 || args.event.keyCode == 40 || args.event.keyCode == 13) {
                                e.row.data.measure = parseFloat(args.event.target.value);
                                if (isNaN(e.row.data.measure)) {
                                    e.row.data.measure = null;
                                }
                                self.dataModified();
                                self.calculatePassFailQty(e.row.data);
                                self.handleKeys(e, args);
                            }
                        };
                    } else if (e.dataField == 'passQty' || e.dataField == 'failQty') {
                        e.editorOptions.onKeyDown = (args) => {
                            if (args.event.keyCode == 38 || args.event.keyCode == 40 || args.event.keyCode == 13) {
                                e.row.data[e.dataField] = args.event.target.value;
                                self.dataModified();
                                self.processRIResultFields(e.dataField, args.event.target.value, e);
                                for (let c = 0; c < self.domain.RICriteriaListData.length; c++) {
                                    if (self.domain.RICriteriaListData[c].riResultPk == e.row.data.riResultPk) {
                                        self.criteriaStatusUpdate(self.domain.RICriteriaListData[c]);
                                        self.attributeUpdate(self.domain.RICriteriaListData[c]);
                                    }
                                }
                                self.handleKeys(e, args);
                            }
                        };
                    } else if (e.dataField === 'actionCode') {
                        let selectedFinding = self.findingList.filter( item => {
                            return item.findingCode === self.domain.currentSelectedRICriteria.findingCode;
                        });
                        e.editorOptions.dataSource = {
                            "store":  self.actionList,
                            "filter": e.row.data.findingCode ? (selectedFinding[0].isReplacementFinding === "T" ?
                                [ [ "isReplacementAction", "=", "T" ] ] : null) : (e.row.data.findingCode === "" ?
                                [ [ "isReplacementAction", "<>", "F" ], "and", [ "isReplacementAction", "<>", "T" ] ] :
                                [ [ "isReplacementAction", "=", "F" ], "and", [ "isReplacementAction", "=", "T" ] ])
                        };
                    }
                    e.editorOptions.onValueChanged = function (args) {
                        if (self.hasValidationPassed(e.row.data.critCode, e.row.data.riResultPk)) {
                            if (e.dataField == "serialNum") {
                                $log.info('onValueChanged', args);
                                if (self.checkPieceSerialCombo(args.value, e.row.data.piece, e.row.data.critCode, e.row.data.critType)) {
                                    e.row.data.serialNum = args.value;
                                    self.dataModified();
                                }
                            }

                            if (e.dataField == "piece") {
                                $log.info('onValueChanged', args);
                                if (self.checkPieceSerialCombo(e.row.data.serialNum, args.value, e.row.data.critCode, e.row.data.critType)) {
                                    e.row.data.piece = args.value;
                                    self.dataModified();
                                }
                            }

                            if (e.dataField == "faiComplete") {
                                $log.info('onValueChanged', args);
                                e.row.data.faiComplete = args.value ? 'T' : 'F';
                                self.dataModified();
                                self.processRIResultFields('faiComplete', e.row.data.faiComplete, e);
                            }

                            if (e.dataField == "measure") {
                                $log.info('onValueChanged', args);
                                if (e.row.data.measurementType === 'A') {
                                    e.cancel = true;
                                }
                                e.row.data.measure = args.value;
                                self.dataModified();
                                self.calculatePassFailQty(e.row.data);
                            }

                            if (e.dataField == "attribute") {
                                $log.info('onValueChanged', args);
                                if (e.row.data.measurementType === 'V') {
                                    e.cancel = true;
                                }
                                e.row.data.attribute = args.value;
                                if (args.value != args.previousValue) {
                                    self.dataModified();
                                }
                                self.calculatePassFailQty(e.row.data);
                            }

                            if (e.dataField == "passQty") {
                                self.showWarningMessageAndUpdateValue(e, args, self, 'passQty');
                                // $log.info('onValueChanged', args);
                                // e.row.data.passQty = args.value;
                                // self.dataModified();
                                // self.processRIResultFields('passQty', args.value, e);
                                // for (let c = 0; c < self.domain.RICriteriaListData.length; c++) {
                                //     if (self.domain.RICriteriaListData[c].riResultPk == e.row.data.riResultPk) {
                                //         self.criteriaStatusUpdate(self.domain.RICriteriaListData[c]);
                                //         self.attributeUpdate(self.domain.RICriteriaListData[c]);
                                //     }
                                // }
                            }
                            if (e.dataField == "failQty") {
                                self.showWarningMessageAndUpdateValue(e, args, self, 'failQty');
                                // $log.info('onValueChanged', args);
                                // e.row.data.failQty = args.value;
                                // self.dataModified();
                                // self.processRIResultFields('failQty', args.value, e);
                                // for (let c = 0; c < self.domain.RICriteriaListData.length; c++) {
                                //     if (self.domain.RICriteriaListData[c].riResultPk == e.row.data.riResultPk) {
                                //         self.criteriaStatusUpdate(self.domain.RICriteriaListData[c]);
                                //         self.attributeUpdate(self.domain.RICriteriaListData[c]);
                                //     }
                                // }
                            }
                            if (e.dataField == "operationStatus") {
                                $log.info('onValueChanged', args);
                                e.row.data.operationStatus = args.value;
                                self.dataModified();
                                self.processRIResultFields('operationStatus', args.value, e);
                            }
                            if (e.dataField == "defectCode") {
                                $log.info('onValueChanged', args);
                                e.row.data.defectCode = args.value;
                                self.dataModified();
                                self.processRIResultFields('defectCode', args.value, e);
                            }
                            if (e.dataField == "actionCode") {
                                $log.info('onValueChanged', args);
                                e.row.data.actionCode = args.value;
                                self.dataModified();
                            }
                            if (e.dataField == "findingCode") {
                                $log.info('onValueChanged', args);
                                e.row.data.findingCode = args.value;
                                e.row.data.actionCode = null;
                                self.dataModified();
                            }
                        } else {
                            // e.component.cancelEditData();
                            if (self.getInspStatus() != 'W' && !self.hasTriedValidation(e.row.data.critCode, e.row.data.riResultPk)) {
                                let params = {
                                    "value":       e.row.data.critCode,
                                    "valueSn":     e.row.data.riResultPk,
                                    "valueType":   "riCriteria",
                                    "modLinkFrom": "RI_RESULT",
                                    "module":      "RI"
                                };
                                self.validationData = e.row.data;
                                self.checkSkillValidation(params);
                            }
                        }
                        e.component.selectRows([ e.row.data ], false);
                    };
                }
            }
        };

        gridConfig.onEditingStart = (e) => {
            if (this.hasValidationFailed(e.data.critCode, e.data.riResultPk)) {
                e.cancel = true;
            } else if (e.column.dataField === 'measure') {
                if (e.data.measurementType === 'A') {
                    e.cancel = true;
                }
                if (e.data.measurementType === 'V' && e.data.toleranceType === 'C') {
                    e.cancel = true;
                }
            } else if (e.column.dataField === 'attribute') {
                if (e.data.measurementType === 'V') {
                    e.cancel = true;
                }
            } else if (e.column.dataField === 'passQty' || e.column.dataField === 'failQty') {
                let overrideNoEdit = false;
                if (self.userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus == 'T') {
                    let statusCode = e.data.operationStatus;
                    let opStatus = self.inspectionData.operationStati.find( item => {
                        return item.statusCode == statusCode;
                    });
                    if (opStatus && opStatus.suppressCriteriaMeasureRi == 'T') {
                        overrideNoEdit = true;
                    }
                }
                if (e.data.measurementType === 'V' && !overrideNoEdit) {
                    e.cancel = true;
                }
            }
            if (e.column.dataField != 'faiComplete') {
                e.component.selectRows([ e.data ], false);
                if (e.cancel != true) {
                    if (e.component.hasEditData()) {
                        e.component.saveEditData();
                    }
                    if (!this.hasTriedValidation(e.data.critCode, e.data.riResultPk)) {
                        if (self.getInspStatus() != 'W') {
                            let params = {
                                "value":       e.data.critCode,
                                "valueSn":     e.data.riResultPk,
                                "valueType":   "riCriteria",
                                "modLinkFrom": "RI_RESULT",
                                "module":      "RI"
                            };
                            this.validationData = e.data;
                            self.checkSkillValidation(params);
                        }
                    }
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (e.rowIndex >= 0) {
                e.component.selectRowsByIndexes(e.rowIndex);
            }
            // if(!this.loading && !this.loadingFirstArticle) {
            //     let currentRow = this.domain.RICriteriaListData.indexOf(e.data);
            //     let selectedRowsData = e.component.getSelectedRowsData();
            //     if(!selectedRowsData.includes(currentRow)) {
            //         this.loading = true;
            //         e.component.selectRowsByIndexes(currentRow);
            //         setTimeout(() => { this.loading = false; }, 100);
            //     }
            // }
        };

        gridConfig.stateStoring = {
            "enabled":       true,
            "savingTimeout": 5000,
            "type":          'custom',
            "customLoad":    () => {
                return this.dataService.getGridLayout( this.getUser(), this.RICriteriaGenericName, null ).then(gridLayout => {
                    gridLayout.columns = gridLayout.columns.map(column => {
                        if (column.dataField == 'faiComplete') {
                            if (this.domain && this.domain.riSetup && this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
                                column.visible = (this.domain.riSetup.activateFirstArticle == 'T') && (this.domain.modifiedRiIdentRec.riRecord.iitype == 'F') ? true : false;
                            }
                        }
                        return column;
                    });
                    return gridLayout;
                });
            },
            "customSave": ( e ) => {
                return this.dataService.setGridLayout( this.getUser(), this.RICriteriaGenericName, null, e );
            }
        };
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e,
            this,
            this.RICriteriaGridContainer,
            this.RICriteriaGenericName,
            this.gridConfigList,
            this.vari[0]);

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            const selectedRowKeys = e.selectedRowKeys;
            this.$timeout(() => {
                this.handleSelection(selectedRowKeys);
            }, 100);
            // this.waitForEditingToFinishBeforeSelecting();
        };

        return gridConfig;
    }

    // waitForEditingToFinishBeforeSelecting() {
    //     // if(this.editingField) {
    //     //     this.$timeout(() => { this.waitForEditingToFinishBeforeSelecting() }, 100);
    //     // } else {
    //         this.handleSelection();
    //         // if (selectedRowsData[0]) {
    //         //     this.calculatePassFailQty(selectedRowsData[0]);
    //         // }
    //     // }

    // }

    checkPieceSerialCombo(serialNumber, piece, critCode, critType) {
        let result = true;
        if (this.inspectionData.riRecord.isSerialized === "T") {
            for (var i = 0; i < this.domain.RICriteriaListData.length; i++) {
                if (this.domain.RICriteriaListData[i].piece == piece && this.domain.RICriteriaListData[i].piece != null & this.domain.RICriteriaListData[i].piece != "" && this.domain.RICriteriaListData[i].critCode == critCode && this.domain.RICriteriaListData[i].serialNum == serialNumber && this.domain.RICriteriaListData[i].serialNum != "" && this.domain.RICriteriaListData[i].serialNum != null && this.domain.currentRICriteriaIndex != i && critType != "X" && critType != "I" && this.domain.RICriteriaListData[i].critType != "I" && this.domain.RICriteriaListData[i].critType != "X") {
                    result = false;
                    this.domain.RICriteriaListData[i].serialNum = "";
                    let message = this.vari[0].DUPLICATE_SN_PIECE_COMBO;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
                }
                if (this.domain.RICriteriaListData[i].piece == piece && this.domain.RICriteriaListData[i].piece != "" && this.domain.RICriteriaListData[i].piece != null && piece != "" && piece != null && this.domain.RICriteriaListData[i].serialNum != serialNumber && this.domain.RICriteriaListData[i].serialNum != "" && serialNumber != "") {
                    result = false;
                    let message = this.vari[0].INVALID_SN_PIECE_COMBO;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
                }
            }
        }
        return result;
    }

    handleSelection(forSelectedRowKeys) {
        let dxdatagrid = getGridInstance(this.RICriteriaGridContainer);
        let selectedRowsData = dxdatagrid.getSelectedRowsData();
        let currentSelectedRowKeys = dxdatagrid.getSelectedRowKeys();

        // handleSelection is being called inside timeout of 100ms and it appears that the grid selection can be changed within 100ms again
        // as a result when this function starts execution, it gets the latest selection and not the one for which it was called
        // E.g selection changed from 0 to 1 at 15 ms and handle selection is called,
        // and selection again get changed from 1 to 2 at 30ms and handle selection is called again
        // after 100ms both of the handleSelection will get the selected data as 2 and will do similar stuff again like saving same record two times
        if (forSelectedRowKeys && currentSelectedRowKeys) {
            const notSame = Boolean(forSelectedRowKeys.find(r => !currentSelectedRowKeys.includes(r)));
            if (notSame) {
                return;
            }
        }

        if (!this.canEditCriteriaGridAndResults) {
            if (this.domain.getFlagChange()) {
                // This case will never arise but just to be safe we added it if data was edited by any means.
                this.domain.cancelChanges();
                if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn > 0) {
                    this.unlockRecord(this.domain.currentSelectedRI.risn);
                }
            }
            this.domain.currentSelectedRICriteria = selectedRowsData[0];
            this.loadInspectionData();
        } else if (this.reqSerialMeasurement() && this.domain.getFlagChange() == false && selectedRowsData.length > 0) {
            let currentRow = this.domain.RICriteriaListData.indexOf(selectedRowsData[0]);
            if (currentRow != this.domain.currentRICriteriaIndex && currentRow != -1) {
                this.validatedCriteria = false;
                if (this.getInspStatus() != 'W' && !this.hasValidationPassed(selectedRowsData[0].critCode, selectedRowsData[0].riResultPk)) {
                    let params = {
                        "value":       selectedRowsData[0].critCode,
                        "valueSn":     selectedRowsData[0].riResultPk,
                        "valueType":   "riCriteria",
                        "modLinkFrom": "RI_RESULT",
                        "module":      "RI"
                    };
                    this.validationData = selectedRowsData[0];
                    this.checkSkillValidation(params);
                } else if (this.getInspStatus() != 'W' && this.hasValidationPassed(selectedRowsData[0].critCode, selectedRowsData[0].riResultPk)) {
                    // need to set validated flag back to true so user can edit criteria
                    this.validatedCriteria = true;
                }
                this.domain.currentSelectedRICriteria = this.domain.RICriteriaListData[currentRow];
                this.domain.currentRICriteriaIndex = currentRow;
                this.loadInspectionData();
            }
        } else if (selectedRowsData.length > 0) {
            //            dxdatagrid.selectRowsByIndexes(this.domain.currentRICriteriaIndex);
            let futureRowIndex = this.domain.RICriteriaListData.indexOf(selectedRowsData[0]);
            if (futureRowIndex != this.domain.currentRICriteriaIndex) {
                if (this.domain.currentSelectedRICriteria.riResultPk != this.domain.RICriteriaListData[futureRowIndex].riResultPk) {
                    let rows = [];
                    for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
                        if (this.domain.RICriteriaListData[i].riResultPk == this.domain.currentSelectedRICriteria.riResultPk) {
                            rows.push(this.domain.RICriteriaListData[i]);
                        }
                    }
                    this.defer = $.Deferred();
                    this.validateCriteria(rows);
                    this.defer.done(data => {
                        if (data == true) {
                            let saveDefer = this.saveMultiRow(rows);
                            saveDefer.then(() => {
                                let currentRow = this.domain.RICriteriaListData.indexOf(selectedRowsData[0]);
                                this.domain.currentSelectedRICriteria = this.domain.RICriteriaListData[currentRow];
                                this.domain.currentRICriteriaIndex = currentRow;
                                // dxdatagrid.selectRowsByIndexes(this.domain.currentRICriteriaIndex);
                                this.validatedCriteria = false;
                                if (this.getInspStatus() != 'W' && !this.hasValidationPassed(selectedRowsData[0].critCode, selectedRowsData[0].riResultPk)) {
                                    // Begin newly added code
                                    let params = {
                                        "value":       selectedRowsData[0].critCode,
                                        "valueSn":     selectedRowsData[0].riResultPk,
                                        "valueType":   "riCriteria",
                                        "modLinkFrom": "RI_RESULT",
                                        "module":      "RI"
                                    };
                                    this.validationData = selectedRowsData[0];
                                    this.checkSkillValidation(params);
                                    // End newly added code
                                } else if (this.getInspStatus() != 'W' && this.hasValidationPassed(selectedRowsData[0].critCode, selectedRowsData[0].riResultPk)) {
                                    // need to set validated flag back to true so user can edit criteria
                                    this.validatedCriteria = true;
                                }
                                this.loadInspectionData();
                            });
                        }
                    });
                } else {
                    this.defer = $.Deferred();
                    this.validateSingleRow(this.domain.currentSelectedRICriteria);
                    this.defer.done(data => {
                        if (data == true) {
                            let currentRow = this.domain.RICriteriaListData.indexOf(selectedRowsData[0]);
                            this.domain.currentSelectedRICriteria = this.domain.RICriteriaListData[currentRow];
                            if (currentRow != this.domain.currentRICriteriaIndex && currentRow != -1) {
                                this.domain.currentRICriteriaIndex = currentRow;
                                // dxdatagrid.selectRowsByIndexes(this.domain.currentRICriteriaIndex);
                                this.validatedCriteria = false;
                                this.loadInspectionData();
                            }
                        }
                    });
                }
            } else {
                this.loadInspectionData();
            }
        }
    }

    skillValidationDone(validation, overrideComments, attachmentGrp, whoApproved) {
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSKillLevelValueSn = null;
        this.validatedCriteria = validation;
        let key = `${this.validationData.critCode}:${this.validationData.riResultPk}`;
        let mapEntry = {
            "critCode":   this.validationData.critCode,
            "riResultPk": this.validationData.riResultPk,
            "validated":  this.validatedCriteria
        };
        this.validationMap.set(key, mapEntry);
        if (validation) {
            getGridInstance(this.RICriteriaGridContainer).selectRows([ this.validationData ], false);
            this.validationData.hasBeenOverridden = this.validationData.skillLevel ? (whoApproved ? true : false) : false;   //Set to true only if criteria require skill level
            if (this.validationData.hasBeenOverridden) {
                for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
                    if (this.domain.RICriteriaListData[i].riResultPk == this.validationData.riResultPk) {
                        this.domain.RICriteriaListData[i].hasBeenOverridden = true;
                        this.domain.RICriteriaListData[i].overrideComments = overrideComments;
                        this.domain.RICriteriaListData[i].overrideAttachmentGrp = attachmentGrp;
                        this.domain.RICriteriaListData[i].whoApprovedOverride =  whoApproved;
                    }
                }
            }
            // $('#resultRemarks').attr('contenteditable', (this.getInspStatus() != 'C') && !this.fieldReadOnly);
            // $('#instructions').attr('contenteditable', (this.domain.currentSelectedRICriteria && this.domain.currentSelectedRICriteria.critType == 'X') && !this.fieldReadOnly);
        } else {
            // $('#resultRemarks').attr('contenteditable', false);
            // $('#instructions').attr('contenteditable', false);
        }
        this.getAttachmentSettings();
    }

    processRIResultFields(field, value, e) {
        let self = this;
        for (let i = 0; i < self.domain.RICriteriaListData.length; i++) {
            if (self.domain.RICriteriaListData[i].riResultPk == e.row.data.riResultPk) {
                self.domain.RICriteriaListData[i][field] = value;
            }
        }
    }

    countRIResultRows(riResultPk) {
        let count = 0;
        let self = this;
        for (let i = 0; i < self.domain.RICriteriaListData.length; i++) {
            if (self.domain.RICriteriaListData[i].riResultPk == riResultPk) {
                count++;
            }
        }
        return count;
    }

    // Insert criteria
    openInsertCriteria() {
        this.insertCriteriaObj = [];
        if (this.domain.currentSelectedRICriteria && this.domain.currentSelectedRICriteria.critType == 'X' && this.domain.currentSelectedRICriteria.instMtsn) {
            this.getInstructionMemoText(this.domain.currentSelectedRICriteria.instMtsn, this.domain.currentSelectedRICriteria.critCode, this.domain.currentSelectedRICriteria.critRev, this.domain.currentSelectedRICriteria.critType, this.domain.currentSelectedRICriteria.critSn, this.domain.currentSelectedRICriteria.originatingBusinessUnit).then(data => {
                this.actualInstructionsEditMemo = data;
                this.instructionsEditMemo = data;
            }).catch(err => {
                this.showWarningMessages(err);
            });
        }
        angular.element("#riInsertCriteria").modal("show");
    }

    insertCriteriaType(common) {
        this.insertCriteriaObj = [];
        if (common == true) {
            this.insertCriteriaObj.insertCommon = true;
            this.insertCriteriaObj.insertBlank = false;
        } else {
            this.insertCriteriaObj.insertBlank = true;
            this.insertCriteriaObj.insertCommon = false;
        }
    }

    insertCriteriaDone() {
        if (this.insertCriteriaObj.commonCriteria != null) {
            let params = {
                "businessUnit": this.userData.businessUnit,
            };
            let newCrit = [];
            this.receivingInspectionCriteriaService.findCommonCriteriaRiList(params).then(data => {
                if (data.message) {
                    this.showWarningMessages(data.message);
                } else if (data.riCommCritList) {
                    data.riCommCritList = data.riCommCritList.filter(criteria => criteria.critCode == this.insertCriteriaObj.commonCriteria);
                    if (data.riCommCritList.length) {
                        newCrit = data.riCommCritList[0];
                        newCrit.critType = "I";

                        let insert = {
                            "risn":           this.inspectionData.riRecord.risn,
                            "commonCriteria": newCrit,
                            "businessUnit":   this.userData.businessUnit,
                        };
                        this.receivingInspectionCriteriaService.setInsertCommonCriteria(insert).then(data2 => {
                            if (data2.message) {
                                this.showWarningMessages(data2.message);
                            } else {
                                data2.riCriteriaRecords = data2.riCriteriaRecords ? data2.riCriteriaRecords : [];
                                data2.riCriteriaRecords.forEach(row => {
                                    row.passQty = 0;
                                    row.failQty = 0;
                                    this.domain.RICriteriaListData.splice(this.domain.currentRICriteriaIndex++, 0, row);
                                    this.domain.actualCriteriaGridData.splice(this.domain.currentRICriteriaIndex++, 0, row);
                                });
                                this.domain.currentSelectedRICriteria = this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex];
                                this.changeSelectedRow();
                                this.tryAutoExpandInstructions();
                                this.loadData();
                            }
                        });
                    }
                }
            });
        } else if (this.insertCriteriaObj.blankCriteria != null) {
            let blankCriteria = {
                "blankCritDesc":     this.insertCriteriaObj.blankCriteria,
                "blankInstText":     this.instructionsEditMemo,
                "risn":              this.domain.currentSelectedRI.risn,
                "businessUnit":      this.userData.businessUnit,
                "instAttachmentGrp": this.insertCriteriaObj.attachmentGrp,
                "addAfter":          this.domain.currentSelectedRICriteria ? this.domain.currentSelectedRICriteria.riResultPk : 0,
                "inspOrigin":        this.domain.currentSelectedRI.inspOrigin
            };
            this.receivingInspectionCriteriaService.riAddBlankCriteria(blankCriteria).then(data => {
                if (data.message) {
                    this.showWarningMessages(data.message);
                } else {
                    if (angular.isArray(data.riCriteriaRecords)) {
                        for (let i = 0; i < data.riCriteriaRecords.length; i++) {
                            this.domain.RICriteriaListData.splice(this.domain.currentRICriteriaIndex++, 0, data.riCriteriaRecords[i]);
                            this.domain.actualCriteriaGridData.splice(this.domain.currentRICriteriaIndex++, 0, angular.copy(data.riCriteriaRecords[i]));
                        }
                        this.domain.currentSelectedRICriteria = this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex];
                        this.changeSelectedRow();
                        this.loadData();
                    }
                }
            });
        } else {
            this.modifyBlankCriteria();
        }
    }

    modifyBlankCriteria() {
        let params = {
            "riResultPk":   this.domain.currentSelectedRICriteria.riResultPk,
            "businessUnit": this.userData.businessUnit
        };
        if (this.insertCriteriaObj.blankDescription) {
            params.blankCritDesc = this.insertCriteriaObj.blankDescription;
        }
        if (this.insertCriteriaObj.editInstructions && this.instructionsEditMemo != this.actualInstructionsEditMemo) {
            params.blankInstText = this.instructionsEditMemo;
            params.blankInstChanged = true;
        }
        if (this.insertCriteriaObj.editInstructions && this.insertCriteriaObj.attachmentGrp) {
            params.instAttachmentGrp = this.insertCriteriaObj.attachmentGrp;
        }
        this.receivingInspectionCriteriaService.modifyBlankCriteria(params).then(data => {
            if (data.message) {
                this.showWarningMessages(data.message);
            } else if (data.riCriteriaRecords) {
                this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex] = { ...this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex],
                    ...data.riCriteriaRecords[0]
                };
                this.domain.actualCriteriaGridData[this.domain.currentRICriteriaIndex] = { ...this.domain.actualCriteriaGridData[this.domain.currentRICriteriaIndex],
                    ...data.riCriteriaRecords[0]
                };
                this.domain.currentSelectedRICriteria = this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex];
                this.changeSelectedRow();
                this.refreshGrid(this.RICriteriaGridContainer);
                this.loadInspectionData();
            }
        });
    }

    editCriteria(description) {
        this.insertCriteriaObj = [];
        if (description == true) {
            this.insertCriteriaObj.editBlank = true;
        } else {
            this.insertCriteriaObj.editInstructions = true;
        }
    }

    findFormCommonCrit() {
        this.findFormLoaded.tipcommoncriteriafindform = true;
        this.timeout(() => {
            angular.element('#commonCriteriaQuery').modal('show');
            openCommonCriteriaFindForm(this, "RI");
        }, 0);
    }

    commonCriteriaFindFormGridClickOK(rowData) {
        angular.element('#commonCriteriaQuery').modal('hide');
        this.insertCriteriaObj.commonCriteria = rowData[0].critCode;
    }

    deleteCriteria() {
        let params = {
            "deleteCriteria": true,
            "businessUnit":   this.userData.businessUnit,
            "risn":           this.inspectionData.riRecord.risn,
            "riResultPk":     this.domain.currentSelectedRICriteria.riResultPk,
            "inspOrigin":     this.inspectionData.riRecord.inspOrigin
        };

        this.receivingInspectionCriteriaService.riDeleteCriteria(params).then(data => {
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.loadData();
            }
        });
    }

    resetSaveChecks() {
        for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
            let saveChecks = {
                "isNewCriteriaRow":             false,
                "isNewMeasurement":             false,
                "isTextRevised":                false,
                "isBlankInstRevised":           false,
                "isSuppressedCriteriaClearing": false
            };
            this.domain.RICriteriaListData[i] = angular.merge(this.domain.RICriteriaListData[i], saveChecks);
        }
    }

    saveRow(rowData) {
        $log.info('saveRow', rowData);
        return this.saveMultiRow([ rowData ]);
    }

    saveMultiRow(rowData) {
        let deferred = this.$q.defer();

        let findPopulatedWithoutAction = false;
        for (let i = 0; i < rowData.length; i++) {
            if (rowData[i]) {
                if (rowData[i].findingCode && rowData[i].findingCode !== "" && !rowData[i].actionCode) {
                    findPopulatedWithoutAction = true;
                    break;
                }
            }
        }

        if (findPopulatedWithoutAction) {
            let message = this.vari[0].PLEASE_ENTER_ACTION;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                if (!rowData || rowData.length == 0) {
                    deferred.resolve(false);
                    return;
                }

                //rowData = angular.copy(rowData);

                $log.info('saveMultiRow');

                let saveInspectionRowRequestDTO = {
                    "risn":                 this.inspectionData.riRecord.risn,
                    "businessUnit":         this.inspectionData.riRecord.businessUnit,
                    "riCriteriaRecords":    [],
                    "userAcceptedWarnings": this.userAcceptedWarnings ? this.userAcceptedWarnings : [],
                    "inspOrigin":           this.inspectionData.riRecord.inspOrigin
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

                        this.processResultsRemarks(rowData[i]);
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
                this.receivingInspectionCriteriaService.riInspectionSave(saveInspectionRowRequestDTO).then(result => {
                    $log.info("riInspectionSave result", result);
                    saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
                    if (result.message) {
                        this.saveFunction = this.saveMultiRow;
                        this.handleSaveCriteriaValidation(result.message, rowData, deferred);
                        return;
                    } else {
                        if (rowData) {
                            if (angular.isArray(result.riCriteriaRecords)) {
                                for (let i = 0; i < result.riCriteriaRecords.length; i++) {
                                    for (let j = 0; j < this.domain.RICriteriaListData.length; j++) {
                                        if (result.riCriteriaRecords[i].numResultSn) {
                                            if (this.domain.RICriteriaListData[j].numResultSn == result.riCriteriaRecords[i].numResultSn &&
                                                this.domain.RICriteriaListData[j].businessUnit == result.riCriteriaRecords[i].businessUnit) {
                                                this.domain.RICriteriaListData[j].resultMtsn = result.riCriteriaRecords[i].resultMtsn;
                                                this.domain.RICriteriaListData[j].resultAttachmentGrp = result.riCriteriaRecords[i].resultAttachmentGrp;
                                                this.domain.RICriteriaListData[j].kQualityIndex = result.riCriteriaRecords[i].kQualityIndex;
                                                this.domain.RICriteriaListData[j].fValue = result.riCriteriaRecords[i].fValue;
                                                this.domain.RICriteriaListData[j].critIs100PctRequired = result.riCriteriaRecords[i].critIs100PctRequired;
                                            }
                                        } else {
                                            if (this.domain.RICriteriaListData[j].riResultPk == result.riCriteriaRecords[i].riResultPk) {
                                                this.domain.RICriteriaListData[j].resultMtsn = result.riCriteriaRecords[i].resultMtsn;
                                                this.domain.RICriteriaListData[j].resultAttachmentGrp = result.riCriteriaRecords[i].resultAttachmentGrp;
                                                this.domain.RICriteriaListData[j].kQualityIndex = result.riCriteriaRecords[i].kQualityIndex;
                                                this.domain.RICriteriaListData[j].fValue = result.riCriteriaRecords[i].fValue;
                                                this.domain.RICriteriaListData[j].critIs100PctRequired = result.riCriteriaRecords[i].critIs100PctRequired;
                                            }
                                        }
                                    }
                                }
                                // for (let i = 0; i < rowData.length; i++) {
                                //     lodash.merge(rowData[i], saveChecks); //Reset criteria save state.
                                // }
                                this.domain.actualCriteriaGridData = angular.copy(this.domain.RICriteriaListData);
                            }
                            let milStd1916Message = "";
                            if (result.criterionFailedCritList && result.criterionFailedCritList.length > 0) {
                                milStd1916Message = (this.vari[0].K_OR_F_FAILURE_1916.replace("%1%", result.criterionFailedCritList.toString()).concat("\n"));
                            }
                            if (result.failedCritList && result.failedCritList.length > 0) {
                                if (milStd1916Message.length > 0) {
                                    milStd1916Message = milStd1916Message.concat(this.vari[0].FAILED_CRITERIA_1916.replace("%1%", result.failedCritList.toString()).concat("\n"));
                                } else {
                                    milStd1916Message = (this.vari[0].FAILED_CRITERIA_1916.replace("%1%", result.failedCritList.toString()).concat("\n"));
                                }
                            }
                            if (result.passedCritList && result.passedCritList.length > 0) {
                                if (milStd1916Message.length > 0) {
                                    milStd1916Message = milStd1916Message.concat(this.vari[0].FAILED_CRITERIA_UNDONE_1916.replace("%1%", result.passedCritList.toString()).concat("\n"));
                                } else {
                                    milStd1916Message = (this.vari[0].FAILED_CRITERIA_UNDONE_1916.replace("%1%", result.passedCritList.toString()).concat("\n"));
                                }
                            }
                            if (milStd1916Message.length > 0) {
                                this.messageDialogBoxService.show(milStd1916Message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        }
                        this.domain.setFlagChange(false);
                        if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn > 0) {
                            this.unlockRecord(this.domain.currentSelectedRI.risn);
                        }
                        this.isInAutoAcceptMode = false;
                        // this.resetSaveChecks();
                        deferred.resolve(true);
                    }
                });
            });
        }
        return deferred.promise;
    }

    // Standard Remarks
    openStandardRemarks() {
        this.findFormLoaded.tipmemotextfindform = true;
        this.timeout(() => {
            angular.element('#memoTextQuery').modal('show');
            openMemoTextFindForm(this, "appliesToRiCriteria");
        }, 0);
    }

    memoTextFindFormGridClickOK(data, attachmentGrp) {
        angular.element("#memoTextQuery").modal("hide");
        if (this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex].resultText) {
            this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex].resultText = data + this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex].resultText;
        } else {
            this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex].resultText = data;
        }
        $('#resultRemarks').html(this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex].resultText);
        this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex].resultAttachmentGrp = attachmentGrp;
        this.processResultsRemarks(this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex]);
        this.processResultsAttachment(this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex]);
        this.dataModified();
        this.getAttachmentSettings();
    }

    // Record Tools

    riRecordToolsClick() {
        this.getRIRecordToolsGridSettings();
        //JPC 8/18/16 ID#31946
        //Filter by current criteria.
        let rows = getGridInstance(this.RICriteriaGridContainer).getSelectedRowsData();
        let currRow = rows[0];
        this.criteriaToolUsageData = this.riToolUsageData.filter(row => {
            return (row.critCode === currRow.critCode) && (row.critSn === currRow.critSn) && (row.critType === currRow.critType);
        });
        this.newToolUsageData = [];
        this.deletedToolUsageData = [];
        $log.info("criteriaToolUsageData", this.criteriaToolUsageData);
        this.getRequiredToolsGridList(currRow);
        $log.info( "criteriaToolUsageData", this.criteriaToolUsageData );
        //modal is already launched by button click.
        //this.reqToolSatisfied();
    }

    reqToolSatisfied() {
        this.normalizeAllReqAsset();
        if (this.criteriaToolUsageData.length > 0 && this.reqToolListingData.length > 0) {
            this.compareToolNumAndAssetNum();
        }
    }

    normalizeAllReqAsset() {
        this.reqToolListingData.forEach(item => {
            item.req_satisfied = false;
        });
    }

    compareToolNumAndAssetNum() {
        for (let item of this.criteriaToolUsageData) {
            let flag = false;
            for (let item2 of this.reqToolListingData) {
                if (item.toolNum == item2.assetName && item2.assetType === 'N' && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamily(item);
            }
        }
    }

    compareToolFamilyAndAssetFamily(element) {
        for (let item of this.reqToolListingData) {
            if (element.toolFamily != null && element.toolFamily == item.assetName && item.assetType === 'F' && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    getRIRecordToolsGridSettings() {
        $log.info('IpInspectionDetailController.getRIRecordToolsGridSettings()');

        this.riToolUsageGridConfiguration = this.getRiToolUsageGridConfig(this.vari[0]);
        this.RIToolListingGridConfiguration = this.getRIToolListingGridConfig(this);
        // 4/15/2016 #31946 - auto focus does not work in modal windows, so we need to set
        //focus on the window is shown instead of using auto focus in the html
        $('#riRecordTools').on('shown.bs.modal', function () {
            $('#txtToolNumber').focus();
        });
        // 4/15/2016 #31946 - if we are in the tool number text box, we want to tab (keyCode 9) and enter (keyCode 13)
        //keys to process the tool number entered in the text box
        $(document).delegate('#txtToolNumber', 'keydown', (e) => {
            var keyCode = e.keyCode || e.which;
            if (keyCode == 9 || keyCode == 13) {
                e.preventDefault(); //stops the tab key from moving to the next field
                this.addTool();
            }
        });
    }

    getRiToolUsageGridConfig(lang) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.receivingInspectionCriteriaService.getRIToolUsageColumns(lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            this.gridInstance = getGridInstance(this.RIToolUsageGridContainer);
            var keys = this.gridInstance.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        return gridConfig;
    }

    addTool() { //Validate entered Tool Number and save.
        if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
            this.toolNumEntry.toolNum = lodash.toUpper(this.toolNumEntry.toolNum);
            this.validateAndSaveToolNumberEntry();
            this.reqToolSatisfied();
        }
    }

    validateAndSaveToolNumberEntry() {
        //Check for duplicate entry for this criteria.
        this.toolNumEntry.toolBeingValidated = true;
        this.receivingInspectionCriteriaService.validateToolNumber(this.toolNumEntry.toolNum, this.domain.currentSelectedRICriteria, this.riToolUsageData, this.inspectionData.gSkillsToEmpList, this.domain.riSetup.gageValidate).then(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            $('#txtToolNumber').focus();
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                this.warningMessage = this.getVariMessage(validation.message).replace('%1%', this.vari[0].TOOL_NUMBER + " " + this.toolNumEntry.toolNum);
                if (validation.askToContinue) {
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(clickedButton => {
                        if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveToolNumEntered();
                        }
                        this.domain.suffixFocusId = "";
                        this.doFocus();
                    });
                } else {
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered();
            }
        });
    }

    saveToolNumEntered() {
        this.saveToolNumUsage(this.toolNumEntry, this.domain.currentSelectedRICriteria, this.inspectionData.riRecord.risn, this.inspectionData.riRecord.businessUnit, this.userData.loginId, this.riToolUsageData, this.criteriaToolUsageData, this.newToolUsageData).then(() => {
            let dataGrid = getGridInstance(this.RIToolUsageGridContainer);
            dataGrid.refresh();
            this.toolNumEntry.toolBeingValidated = false;
            $('#txtToolNumber').focus();
        });
        this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
        this.toolNumEntry.toolNumDesc = "";
    }

    saveToolNumUsage(toolNum, currentCriteriaRow, risn, businessUnit, loginId, riToolUsageData, criteriaToolUsageData, newToolUsageData) {
        //add tool to grid.
        let newTool = {
            "usageSn":        0,
            "risn":           risn,
            "toolNum":        toolNum.toolNum,
            "toolNumDesc":    toolNum.toolNumDesc,
            "critCode":       currentCriteriaRow.critCode,
            "critType":       currentCriteriaRow.critType,
            "critSn":         currentCriteriaRow.critSn,
            "loginid":        loginId,
            "dateUsed":       0,
            "businessUnit":   businessUnit,
            "revision":       1,
            "reasonModified": "I",
        };
        //Save to database
        return this.receivingInspectionCriteriaService.riSaveToolUsage(newTool).then(result => {
            if (result.message) {
                this.showWarningMessages(result.message);
            }
            if (result.riToolUsage) {
                riToolUsageData.push(result.riToolUsage);
                criteriaToolUsageData.push(result.riToolUsage);
                let deletedRows = this.deletedToolUsageData.filter(row => row.toolNum == result.riToolUsage.toolNum);
                if (deletedRows.length == 0) {
                    newToolUsageData.push(result.riToolUsage);
                } else {
                    deletedToolUsageData.splice(deletedToolUsageData.indexOf(deletedRows[0]), 1);
                }
            }
        });
    }

    deleteTool() {
        let rows = getGridInstance(this.RIToolUsageGridContainer).getSelectedRowsData();
        let toolRow = rows[0];
        if (toolRow) {
            this.receivingInspectionCriteriaService.riDeleteToolUsage(toolRow.toolNum, this.criteriaToolUsageData, this.riToolUsageData).then(data => {
                if (data.message) {
                    this.showWarningMessages(data.message);
                } else {
                    let newRows = this.newToolUsageData.filter(row => row.toolNum == toolRow.toolNum);
                    if (newRows.length == 0) {
                        this.deletedToolUsageData.push(toolRow);
                    } else {
                        this.newToolUsageData.splice(this.newToolUsageData.indexOf(newRows[0]), 1);
                    }

                    this.reqToolSatisfied();
                }
            });
        }
    }

    cancelNewToolUsage(i) {
        if (i < this.newToolUsageData.length) {
            this.receivingInspectionCriteriaService.riDeleteToolUsage(this.newToolUsageData[i].toolNum, this.criteriaToolUsageData, this.riToolUsageData).then(data => {
                this.cancelNewToolUsage(i + 1);
            });
        } else {
            this.cancelDeletedToolUsage(0);
        }
    }

    cancelDeletedToolUsage(i) {
        if (i < this.deletedToolUsageData.length) {
            //add tool to grid.
            let newTool = {
                "usageSn":        0,
                "risn":           this.inspectionData.riRecord.risn,
                "toolNum":        this.deletedToolUsageData[i].toolNum,
                "toolNumDesc":    this.deletedToolUsageData[i].toolNumDesc,
                "critCode":       this.domain.currentSelectedRICriteria.critCode,
                "critType":       this.domain.currentSelectedRICriteria.critType,
                "critSn":         this.domain.currentSelectedRICriteria.critSn,
                "loginid":        this.userData.loginId,
                "dateUsed":       0,
                "businessUnit":   this.inspectionData.riRecord.businessUnit,
                "revision":       1,
                "reasonModified": "I",
            };
            //Save to database
            this.receivingInspectionCriteriaService.riSaveToolUsage(newTool).then(result => {
                if (result.message) {
                    this.showWarningMessages(result.message);
                }
                if (result.riToolUsage) {
                    this.riToolUsageData.push(result.riToolUsage);
                    this.criteriaToolUsageData.push(result.riToolUsage);
                }
                this.cancelDeletedToolUsage(i + 1);
            });
        }
    }

    cancelToolUsage () {
        this.cancelNewToolUsage(0);
    }

    manageRows () {
        if (this.domain.currentSelectedRICriteria.critIs100PctRequired == "T") {
            let message = this.vari[0].MANAGE_ROWS_FAILED_CRITERIA_1916.replace( "%1%", this.domain.currentSelectedRICriteria.critCode );
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.addRemainingMeasureRows();
                }
            });
        } else {
            angular.element( '#riInspectManageRows' ).modal( 'show' );
        }
    }

    addMeasurement() {
        //Find current row
        let row = gridGetSelectedRowsDataAll(this.RICriteriaGridContainer);
        // let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let insertCopyRow = row[0];
        let rowIndex = this.domain.RICriteriaListData.indexOf(insertCopyRow);
        //copy the values from the current row.
        $log.info("Insert row.  Previous row is:", insertCopyRow);
        let params = {
            "businessUnit":         this.userData.businessUnit,
            "risn":                 this.domain.currentSelectedRI.risn,
            "riCriteriaRecords":    [ insertCopyRow ],
            "userAcceptedWarnings": this.userAcceptedWarnings ? this.userAcceptedWarnings : []
        };
        this.receivingInspectionCriteriaService.riAddCriteriaRow(params).then(data => {
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.domain.RICriteriaListData.splice(rowIndex + 1, 0, data.riCriteriaRecords[0]);
                this.recalculateRowOrder();
            }
        });
    }

    addRemainingMeasureRows() {
        //Find current row
        let row = gridGetSelectedRowsDataAll(this.RICriteriaGridContainer);
        // let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let insertCopyRow = row[0];
        let rowIndex = this.domain.RICriteriaListData.indexOf(insertCopyRow);
        //copy the values from the current row.
        $log.info("Insert row.  Previous row is:", insertCopyRow);
        let params = {
            "businessUnit":         this.userData.businessUnit,
            "risn":                 this.domain.currentSelectedRI.risn,
            "riCriteriaRecords":    [ insertCopyRow ],
            "userAcceptedWarnings": this.userAcceptedWarnings ? this.userAcceptedWarnings : []
        };
        this.receivingInspectionCriteriaService.riAddRemainingCriteriaRows(params).then(data => {
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.domain.RICriteriaListData.splice(rowIndex + 1, 0, ...data.riCriteriaRecords);
                this.recalculateRowOrder();
            }
        });
    }

    appendMeasurement(newRow, rowIndex) {
        newRow.numResultSn = 0; // this will be added at the server
        newRow.attribute = "";
        newRow.measure = null;
        newRow.passQty = 0;
        newRow.failQty = 0;
        newRow.serialNum = null;
        newRow.piece = null;
        //newRow.serialNum = "";
        //Auto fill serial number if serial count = 1.
        if (this.inspectionData.transactList) {
            if (this.inspectionData.transactList.length === 1 && this.domain.riSetup.requireSerialMeasurements === 'T') {
                newRow.serialNum = this.inspectionData.transactList[0].beginningSn;
            }
        }
        this.domain.RICriteriaListData.splice(rowIndex + 1, 0, newRow); //Insert row into the grid after the selected row.
        this.recalculateRowOrder();
    }

    deleteMeasurement() {
        //Calculate the minium number of rows for this currently selected criteria. if serialized skip preload type 1.
        //Find current row
        let rows = gridGetSelectedRowsDataAll(this.RICriteriaGridContainer); //dataGrid.getSelectedRowsData();
        let selectedRow = rows[0];
        let rowIndex = this.domain.RICriteriaListData.indexOf(selectedRow);
        let numRows = this.getMeasurementQtyRows(selectedRow).numRows;
        let measurementRows = 0;
        this.domain.RICriteriaListData.forEach(c => {
            if ((c.riResultPk === selectedRow.riResultPk) && (c.critSn === selectedRow.critSn) && (c.critType === selectedRow.critType)) {
                measurementRows++;
            }
        });
        //Allow delete if the number of rows for the criteria is above the minimum requirement.
        if (measurementRows > numRows) {
            let params = {
                "businessUnit":         this.userData.businessUnit,
                "risn":                 this.domain.currentSelectedRI.risn,
                "riCriteriaRecords":    [ selectedRow ],
                "userAcceptedWarnings": this.userAcceptedWarnings ? this.userAcceptedWarnings : []
            };
            this.receivingInspectionCriteriaService.riDeleteCriteriaRow(params).then(data => {
                if (data.message) {
                    this.showWarningMessages(data.message);
                } else {
                    this.domain.RICriteriaListData.splice(rowIndex, 1);
                    this.recalculateRowOrder();
                    if (this.domain.RICriteriaListData.length == 0) {
                        this.domain.currentSelectedRICriteria = {};
                        this.domain.currentRICriteriaIndex = 0;
                        return;
                    }
                    if (rowIndex == this.domain.RICriteriaListData.length) {
                        rowIndex = this.domain.RICriteriaListData.length - 1;
                    }
                    this.domain.currentRICriteriaIndex = rowIndex;
                    this.domain.currentSelectedRICriteria = this.domain.RICriteriaListData[rowIndex];
                    this.changeSelectedRow();
                    this.tryAutoExpandInstructions();
                }
            });
        } else {
            this.showWarningMessages("THE_ROW_CANNOT_BE_DELETED");
        }
    }

    getMeasurementQtyRows(criteria) {
        let preLoad = "";
        if (criteria.preloadQtyType) {
            preLoad = criteria.preloadQtyType.toUpperCase();
        }
        let sampleSize = criteria.sampleSize < 1 ? 1 : criteria.sampleSize;
        let rowsPerPiece = criteria.numberRowsPerPiece ? criteria.numberRowsPerPiece : 0;
        let numRows = 0;
        let rpp = 1;
        switch (preLoad) {
            case "1":
                numRows = (this.inspectionData.riRecord.isSerialized === 'T') ? sampleSize : 1;
                break;
            case "M":
                numRows = sampleSize;
                break;
            case "S":
                numRows = sampleSize * rowsPerPiece;
                rpp = rowsPerPiece;
                break;
            default:
                $log.warn("Unknown preloadQtyType value when evaluating deletion of measurement row.");
        }
        if (numRows < 1) {
            numRows = 1;
        }
        let response = {
            "numRows":      numRows,
            "rowsPerPiece": rpp //For looping, to count pieces.
        };
        return response;
    }

    recalculateRowOrder() {
        for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
            this.domain.RICriteriaListData[i].rowOrder = i + 1;
        }
    }

    // TimeStamp

    createTimeStamp () {
        $log.info( 'createTimeStamp()' );
        let currentTime = moment().format( "MMM DD, YYYY" ) + " at " + moment().format( "h:mm:ss A" );

        let userData = this.userData;
        let timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime;
        let input = document.getElementById( "resultRemarksContainer" );

        if (!input) {
            return;
        }
        // if ( this.domain.currentSelectedRICriteria && !this.domain.currentSelectedRICriteria.resultText ) {
        //     return;
        // }
        let scrollPos = input.scrollTop;
        let pos = 0; // holds current cursor position
        let browser = ( ( input.selectionStart || input.selectionStart == "0" ) ?
            "ff" : ( document.selection ? "ie" : false ) );
        if ( browser == "ie" ) { // pre IE9
            input.focus();
            let range = document.selection.createRange();
            range.moveStart( "character", -input.value.length );
            pos = range.text.length;
        } else {
            pos = input.selectionStart;
        }

        // if the text in this.resultRemarks does not have a line break
        // at the end, put one there.
        let remarks = this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex].resultText;
        if ( remarks && remarks.indexOf( '\n' ) < remarks.length - 1 ) {
            remarks = remarks + '\n';
            if ( pos != 0 ) {
                pos++; // add 1 to the cursor position for the line break
            }
        }
        let front = remarks ? remarks.substring( 0, pos ) : ''; // text before the cursor (plus \n)
        let back = remarks ? remarks.substring( pos, remarks.length ) : ''; // text after the cursor
        input.value = front + timeStamp + "\n" + back; // new text with time stamp

        pos = pos + timeStamp.length;
        if ( browser == "ie" ) { // pre IE9
            input.focus();
            range = document.selection.createRange();
            range.moveStart( "character", -input.value.length );
            range.moveStart( "character", pos );
            range.moveEnd( "character", 0 );
            range.select();
        } else {
            // put cursor at next position after time stamp
            input.selectionStart = pos + 1;
            input.selectionEnd = pos + 1;
            input.focus();
        }
        input.scrollTop = scrollPos;
        $log.info( angular.element( input ).val() );
        this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex].resultText = input.value || '';
        this.processResultsRemarks( this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex]);
        this.dataModified();
    }

    // FAI Details
    faiDetailOpen() {
        this.riFaiDetailGridConfig = this.getFaiGridConfig(this.vari[0]);

        this.getFaiTextArea(this.domain.riFirstArticle);

        angular.element('#faiDetailModal').modal('show');
    }

    getFaiTextArea(fai) {
        this.faiAttachSettings.attachmentGrp = fai.faiScopeAttachGrp;

        this.getMemoText(fai.faiScopeMtsn).then(data => {
            this.faiTextArea = data;
        }).catch(message => {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        });
    }

    getFaiGridConfig(lang) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.receivingInspectionCriteriaService.getRiFaiColumns(lang, this.$scope, this.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.paging = {
            "pageSize": 5
        };
        gridConfig.height = 200;
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getFaiTextArea(e);
            }
        };
        return gridConfig;
    }

    // memo
    changedMemotext() {
        this.dataModified();
        this.processResultsRemarks(this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex]);
    }

    changedInstructionsMemotext() {
        this.dataModified();
        this.processInstructionsRemarks(this.domain.RICriteriaListData[this.domain.currentRICriteriaIndex]);
    }

    dataModified() {
        this.domain.setFlagChange(true);
        if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn && this.domain.lockedSn != this.domain.currentSelectedRI.risn) {
            super.lockRecord(this.domain.currentSelectedRI.risn);
        }
    }

    processResultsRemarks(rowData) {
        if (!this.loading && !this.loadingFirstArticle) {
            rowData.isTextRevised = true;
            let critList = this.domain.RICriteriaListData.filter(c => {
                return (c.riResultPk === rowData.riResultPk);
            });
            critList.forEach(e => {
                e.isTextRevised = true;
                e.resultText = rowData.resultText;
            });
        }
    }

    processInstructionsRemarks(rowData) {
        if (!this.loading && !this.loadingFirstArticle) {
            rowData.isTextRevised = true;
            let critList = this.domain.RICriteriaListData.filter(c => {
                return (c.riResultPk === rowData.riResultPk);
            });
            critList.forEach(e => {
                e.isTextRevised = true;
                e.instructionsText = rowData.instructionsText;
                this.tryAutoExpandInstructions();
            });
        }
    }

    tryAutoExpandInstructions () {
        if (this.domain.riSetup.autoExpCritInstr == 'T') {
            this.timeout(() => {
                let quill = $('#instructionsContainer').dxHtmlEditor('instance').getQuillInstance();
                if (quill.getLines().length > 17) {
                    this.expandInstructions();
                }
            }, 300);
        }
    }

    loadMemoTexts() {
        if (this.domain.currentSelectedRICriteria && !this.domain.currentSelectedRICriteria.isTextRevised) {
            this.getMemoText(this.domain.currentSelectedRICriteria.resultMtsn).then(data => {
                this.timeout(() => {
                    if (this.domain.currentSelectedRICriteria) {
                        this.domain.currentSelectedRICriteria.resultText = data;
                        $('#resultRemarks').html(this.domain.currentSelectedRICriteria.resultText);
                    }
                }, 0);
            }).catch(err => {
                this.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
            this.getInstructionMemoText(this.domain.currentSelectedRICriteria.instMtsn, this.domain.currentSelectedRICriteria.critCode, this.domain.currentSelectedRICriteria.critRev, this.domain.currentSelectedRICriteria.critType, this.domain.currentSelectedRICriteria.critSn, this.domain.currentSelectedRICriteria.originatingBusinessUnit).then(data => {
                this.timeout(() => {
                    if (this.domain.currentSelectedRICriteria) {
                        this.domain.currentSelectedRICriteria.instructionsText = data;
                        $('#instructions').html(this.domain.currentSelectedRICriteria.instructionsText);
                        this.tryAutoExpandInstructions();
                    }
                }, 0);
            }).catch(err => {
                this.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
        } else if (this.domain.currentSelectedRICriteria) {
            if (this.domain.currentSelectedRICriteria.resultText) {
                $('#resultRemarks').html(this.domain.currentSelectedRICriteria.resultText);
            }
            if (this.domain.currentSelectedRICriteria.instructionsText) {
                $('#instructions').html(this.domain.currentSelectedRICriteria.instructionsText);
            }
        }
    }

    // getInstructionMemoText(mtsn, critCode, critRev, critType, critSN) {
    //     if (!mtsn || mtsn == 0) {
    //         return new Promise((resolve, reject) => {
    //             resolve('');
    //         });
    //     }
    //     return new Promise((res, rej) => {
    //         if (this.userData) {
    //             let riMemoTextRequestDTO = {
    //                 "critType":        critType,
    //                 "critSN":          critSN,
    //                 "critCode":        critCode,
    //                 "critRev":         critRev,
    //                 "businessUnit":    this.userData.businessUnit,
    //                 "reqCritApproval": this.domain.riSetup.reqCritApproval,
    //                 "memoRequestDTO":  {
    //                     "moduleType":   "RI",
    //                     "rStatus":      "A",
    //                     "mtsn":         mtsn,
    //                     "businessUnit": this.userData.businessUnit
    //                 }
    //             };
    //             this.receivingInspectionService.getRiInstructionMemoText(riMemoTextRequestDTO).then(data => {
    //                 data = data.data;
    //                 if (data.message) {
    //                     rej(this.getVariMessage(data.message));
    //                 } else {
    //                     res(data.memoHtml);
    //                 }
    //             });
    //         } else {
    //             res('');
    //         }
    //     });
    // }

    getMemoText(mtsn) {
        if (!mtsn || mtsn == 0) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let riMemoTextRequestDTO = {
                    "moduleType":   "RI",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                this.receivingInspectionService.getMemoText(riMemoTextRequestDTO).then(data => {
                    if (data.message) {
                        rej(this.getVariMessage(data.message));
                    } else {
                        res(data.memoHtml);
                    }
                });
            } else {
                res('');
            }
        });
    }

    // Attachment

    getAttachmentImage(attachmentGrpSignature) {
        let self = this;
        if (attachmentGrpSignature) {
            let params = {
                "moduleType":    'RI',
                "rStatus":       'A',
                "businessUnit":  self.domain.currentSelectedRICriteria.originatingBusinessUnit,
                "atSn":          0,
                "atRev":         0,
                "attachmentGrp": attachmentGrpSignature
            };

            self.dataService.getAdhocAttachment(params).then(result => {
                if (result.data.attachment) {
                    self.domain.currentSelectedRICriteria.inspectionImage = result.data.attachment;
                } else {
                    self.domain.currentSelectedRICriteria.inspectionImage = this.transparentImage;
                }
            });
        } else {
            if ( self.domain.currentSelectedRICriteria ) {
                self.domain.currentSelectedRICriteria.inspectionImage = this.transparentImage;
            }
        }
    }

    zoomIn() {
        this.zoom++;
        $('#ipImageDiv img').css('transform', 'scale(' + this.zoom + ')');
    }

    zoomOut() {
        if (this.zoom > 0) {
            this.zoom--;
            $('#ipImageDiv img').css('transform', 'scale(' + this.zoom + ')');
        }
    }

    saveResultRemarksAttachments(attachmentGrp) {
        this.dataModified();
        this.domain.currentSelectedRICriteria.resultAttachmentGrp = attachmentGrp;
        this.processResultsAttachment(this.domain.currentSelectedRICriteria);
        this.processResultsAttachment(this.domain.currentSelectedRICriteria);
    }

    processResultsAttachment(rowData) {
        let critList = this.domain.RICriteriaListData.filter(c => {
            return (c.riResultPk === rowData.riResultPk);
        });
        critList.forEach(e => {
            e.resultAttachmentGrp = rowData.resultAttachmentGrp;
        });
    }

    saveInstructionsAttachments(attachmentGrp) {
        this.dataModified();
        this.domain.currentSelectedRICriteria.instAttachmentGrp = attachmentGrp;
        if (this.insertCriteriaObj) {
            this.insertCriteriaObj.attachmentGrp = attachmentGrp;
        }
    }

    saveEditInstructionsAttachments(attachmentGrp) {
        if (this.insertCriteriaObj) {
            this.insertCriteriaObj.attachmentGrp = attachmentGrp;
        }
    }

    // validation Part

    //on rowChange with same criteria
    validateSingleRow(rows) {
        let self = this;
        this.singleRowValidations(rows).then(e => {
            self.defer.resolve(true);
        }, reason => {
            self.warningMessage = reason;
        });
    }

    singleRowValidations(rows) {
        let self = this;
        return new Promise((resolve, reject) => {
            self.measurementsValidation(self, rows).then(d => {
                self.duplicateSnCheckValidation(self).then(e => {
                    resolve(true);
                }, reason => {
                    reject(reason);
                });
            }, reason => {
                reject(reason);
            });
        });
    }

    //save on change criteria. Validates all rows for criteria
    validateCriteria(rows) {
        let self = this;
        //No need to validate at client, all validation happens at server side
        // this.completeValadations(rows).then(e => {
        self.defer.resolve(true);
        // }, reason => {
        //     self.warningMessage = reason;
        //     self.messageDialogBoxService.show(self.warningMessage,this.enums.MESSAGE_DIALOG_BOX.OK);
        // });
    }

    completeValadations(rows) {
        let self = this;
        return new Promise((resolve, reject) => {
            self.forceDefectValidation(self, rows).then(a => {
                self.requireTextValidation(self, rows).then(b => {
                    self.requirePassFailValidation(self, rows).then(c => {
                        self.lotQtyValidation(self, rows).then(d => {
                            self.measurementsValidation(self, rows).then(e => {
                                self.duplicateSnCheckValidation(self).then(f => {
                                    resolve(true);
                                }, reason => {
                                    reject(reason);
                                });
                            }, reason => {
                                reject(reason);
                            });
                        }, reason => {
                            reject(reason);
                        });
                    }, reason => {
                        reject(reason);
                    });
                }, reason => {
                    reject(reason);
                });
            }, reason => {
                reject(reason);
            });
        });
    }

    forceDefectValidation(self, rows) {
        //Force Defect Code For Failed Criteria
        return new Promise((resolve, reject) => {
            if (self.domain.riSetup.frcDefectCodeFailCrit == "M" || self.domain.riSetup.frcDefectCodeFailCrit == "P") {
                self.riInspectInspectWarningData = [];

                for (var i = 0; i < rows.length; i++) {
                    if (rows[i].operationStatus == 'FAIL' && rows[i].defectCode == null) {
                        self.riInspectInspectWarningData.push(rows[i].critCode);
                    }
                }

                if (self.riInspectInspectWarningData.length > 0 && self.domain.riSetup.frcDefectCodeFailCrit == "M") {
                    self.ipInspectInspectMessage = self.vari[0].ENTER_DEFECT_ON_FAILED_CRITERIA.replace("%1%", self.riInspectInspectWarningData);
                    angular.element('#riInspectInspectOk').modal('show');
                    self.validationDefer = $.Deferred();
                    self.validationDefer.done(e => {
                        resolve(true);
                    });
                } else if (self.riInspectInspectWarningData.length > 0 && self.domain.riSetup.frcDefectCodeFailCrit == "P") {
                    self.ipInspectInspectMessage = self.vari[0].DEFECT_CODE_HAS_NOT_BEEN_ENTERED_ON_THE_FAILED_CRITERIA.replace("%1%", self.riInspectInspectWarningData);
                    angular.element('#riInspectInspectWarn').modal('show');
                    reject(self.ipInspectInspectMessage);
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    requireTextValidation(self, rows) {
        //Require Text to be entered in results feild
        return new Promise((resolve, reject) => {
            self.riInspectInspectWarningData = [];

            for (let i = 0; i < rows.length; i++) {
                if (rows[i].resultText == '' || rows[i].resultText == null) {
                    self.riInspectInspectWarningData.push(rows[i].critCode);
                }
            }

            if (self.domain.riSetup.reqResultText == "M" && self.riInspectInspectWarningData.length > 0) {
                self.ipInspectInspectMessage = self.vari[0].RESULT_TEXT_NOT_ENTERED_ON_CRITERIA.replace("%1%", self.riInspectInspectWarningData);
                angular.element('#riInspectInspectOk').modal('show');
                self.validationDefer = $.Deferred();
                self.validationDefer.done(e => {
                    resolve(true);
                });
            } else if (self.domain.riSetup.reqResultText == "P" && self.riInspectInspectWarningData > 0) {
                self.ipInspectInspectMessage = self.vari[0].ENTER_RESULT_TEXT_FOR_CRITERIA.replace("%1%", self.riInspectInspectWarningData);
                angular.element('#riInspectInspectWarn').modal('show');
                reject(self.ipInspectInspectMessage);
            } else {
                resolve(true);
            }
        });
    }

    requirePassFailValidation(self, rows) {
        //Require Pass or Fail Total to be Greater than or equal to the Recommended Sample Size
        return new Promise((resolve, reject) => {
            if (self.domain.riSetup.reqPassFail == "M" || self.domain.riSetup.reqPassFail == "P") {
                self.riInspectInspectWarningData = [];

                for (var i = 0; i < rows.length; i++) {
                    if ((rows[i].passQty + rows[i].failQty) < rows[i].sampleSize) {
                        self.riInspectInspectWarningData.push(rows[i].critCode);
                    }
                }

                if (self.riInspectInspectWarningData.length > 0 && self.domain.riSetup.reqPassFail == "M") {
                    self.ipInspectInspectMessage = self.vari[0].PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE_CONTINUE.replace("%1%", self.riInspectInspectWarningData);
                    angular.element('#riInspectInspectOk').modal('show');
                    self.validationDefer = $.Deferred();
                    self.validationDefer.done(e => {
                        resolve(true);
                    });
                } else if (self.riInspectInspectWarningData.length > 0 && self.domain.riSetup.reqPassFail == "P") {
                    self.ipInspectInspectMessage = self.vari[0].PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE.replace("%1%", self.riInspectInspectWarningData);
                    angular.element('#riInspectInspectWarn').modal('show');
                    reject(self.ipInspectInspectMessage);
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    lotQtyValidation(self, rows) {
        return new Promise((resolve, reject) => {
            self.riInspectInspectWarningData = [];

            for (let i = 0; i < rows.length; i++) {
                if ((rows[i].passQty + rows[i].failQty) > self.domain.riIdentRec.riRecord.lotQty) {
                    self.riInspectInspectWarningData.push(rows[i].critCode);
                }
            }

            if (self.riInspectInspectWarningData.length > 0) {
                self.ipInspectInspectMessage = self.vari[0].PASS_FAIL_QTY_GREATER_THAN_LOT_QTY.replace("%1%", self.riInspectInspectWarningData);
                angular.element('#riInspectInspectWarn').modal('show');
                reject(self.ipInspectInspectMessage);
            } else {
                resolve(true);
            }
        });
    }

    measurementsValidation(self, rows) {
        //Suppress required Criteria Measurements when used
        return new Promise((resolve, reject) => {
            self.riInspectInspectWarningData = [];

            for (var i = 0; i < rows.length; i++) {
                if (rows[i].measurementReq == true) {
                    if (rows[i].measure == '' || rows[i].measure == null) {
                        self.riInspectInspectWarningData.push(rows[i].critCode);
                    }
                }
            }

            if (self.riInspectInspectWarningData.length > 0) {
                self.ipInspectInspectMessage = self.vari[0].MEASUREMENT_REQUIRED.replace("%1%", self.riInspectInspectWarningData);
                angular.element('#riInspectInspectWarn').modal('show');
                reject(self.ipInspectInspectMessage);
            } else {
                resolve(true);
            }
        });
    }

    duplicateSnCheckValidation(self) {
        //Duplicate SN Check on Crit
        return new Promise((resolve, reject) => {
            self.riInspectInspectWarningData = [];
            if (self.inspectionData.riRecord.isSerialized == true) {
                if (self.domain.RICriteriaListData.length > 2) {
                    for (var i = 0; i <= self.domain.RICriteriaListData.length - 1; i++) {
                        for (var a = 1; a < self.domain.RICriteriaListData.length - 1; a++) {
                            if (self.domain.RICriteriaListData[i].riResultPk == self.domain.RICriteriaListData[a].riResultPk) {
                                if (self.domain.RICriteriaListData[i].serialNum == self.domain.RICriteriaListData[a].serialNum && self.domain.RICriteriaListData[i].piece != self.domain.RICriteriaListData[a].piece) {
                                    self.riInspectInspectWarningData.push(self.domain.RICriteriaListData[i].serialNum);
                                }
                            }
                        }
                    }
                }
            }
            var warningmess = [];
            $.each(self.riInspectInspectWarningData, function (j, col) {
                if ($.inArray(col, warningmess) === -1) {
                    warningmess.push(col);
                }
            });
            self.riInspectInspectWarningData = warningmess;
            if (self.riInspectInspectWarningData.length > 0) {
                self.ipInspectInspectMessage = self.vari[0].SERIAL_NUMBER_RECORDED_ON_CRITERIA_WITH_DIFFERENT_PIECE_NUMBER.replace("%1%", self.riInspectInspectWarningData);
                angular.element('#riInspectInspectWarn').modal('show');
                reject(self.ipInspectInspectMessage);
            } else {
                resolve(true);
            }
        });
    }

    modalContinue() {
        if (this.ipInspectInspectMessage == this.vari[0].ENTER_DEFECT_ON_FAILED_CRITERIA.replace("%1%", this.riInspectInspectWarningData)) {
            angular.element('#riInspectInspectOk').modal('hide');
            this.validationDefer.resolve(true);
        }
        if (this.ipInspectInspectMessage == this.vari[0].RESULT_TEXT_NOT_ENTERED_ON_CRITERIA.replace("%1%", this.riInspectInspectWarningData)) {
            angular.element('#riInspectInspectOk').modal('hide');
            this.validationDefer.resolve(true);
        }
        if (this.ipInspectInspectMessage == this.vari[0].PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE_CONTINUE.replace("%1%", this.riInspectInspectWarningData)) {
            angular.element('#riInspectInspectOk').modal('hide');
            this.validationDefer.resolve(true);
        }
    }

    modalClickNo() {
        if (this.ipInspectInspectMessage == this.vari[0].ENTER_DEFECT_ON_FAILED_CRITERIA.replace("%1%", this.riInspectInspectWarningData)) {
            angular.element('#riInspectInspectOk').modal('hide');
            //focus
        }
        if (this.ipInspectInspectMessage == this.vari[0].RESULT_TEXT_NOT_ENTERED_ON_CRITERIA.replace("%1%", this.riInspectInspectWarningData)) {
            angular.element('#riInspectInspectOk').modal('hide');
            //focus
        }
        if (this.ipInspectInspectMessage == this.vari[0].PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE_CONTINUE.replace("%1%", this.riInspectInspectWarningData)) {
            angular.element('#riInspectInspectOk').modal('hide');
            //focus
        }
    }

    handleSaveCriteriaValidation(message, rowData, deferred) {
        let errors;
        let isJson = true;
        let self = this;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            let msg = this.getVariMessage(message);
            this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.validData = true;
            this.domain.savedDataConfirmMsgs = [];
            this.userAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    self.validData = false;
                    ekey = errors[key][1];
                    str = self.getVariMessage(ekey);
                    dkey = key;
                    errorMsg += (str.replace("%1%", self.getVariMessage(dkey)) + '\n');
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.domain.savedDataConfirmMsgs.push(pair);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataConfirmMsgs = [];
                this.warningMessage = errorMsg;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        deferred.reject(response);
                    }
                });
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.domain.savedDataConfirmMsgs != []) {
                    this.showNextCriteriaWarningMessage(rowData, deferred);
                    // .then(res => resolve(res).catch(err => reject(err)));
                } else {
                    deferred.resolve([]);
                }
            }
        }
    }

    showNextCriteriaWarningMessage(rowData, deferred) {
        if (this.domain.savedDataConfirmMsgs.length) {
            let key = this.domain.savedDataConfirmMsgs[0][0];
            let ekey = this.domain.savedDataConfirmMsgs[0][1];
            let dkey = key;

            this.domain.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            createWarningMessage = createWarningMessage.replace("%1%", this.getVariMessage(dkey));
            this.confirmMessage = createWarningMessage;
            this.messageDialogBoxService.show(this.confirmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    deferred.reject(response);
                } else {
                    this.userAcceptedWarnings.push(this.domain.focusId);
                    this.domain.savedDataConfirmMsgs.splice(0, 1); //Delete first record
                    this.showNextCriteriaWarningMessage(rowData, deferred);
                    // deferred.then(res => resolve(res).catch(err => reject(err)));
                    return deferred;
                }
            });
        } else {
            this.saveFunction(rowData);
            // .then(res => resolve(res).catch(err => reject(err)));
            deferred.resolve([]);
            return deferred;
        }
    }

    // Drill downs
    drilldownRevisedBy(index) {
        let datagrid = getGridInstance(this.riFaiDetailGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.findFormLoaded.tipinfodrilldownform = true;
                this.timeout(() => {
                    this.viewInfoDrilldown(data.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownReviewedBy(index) {
        let datagrid = getGridInstance(this.riFaiDetailGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.findFormLoaded.tipinfodrilldownform = true;
                this.timeout(() => {
                    this.viewInfoDrilldown(data.reviewedBy, this.vari[0].REVIEWED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownCompletedBy(index) {
        let datagrid = getGridInstance(this.riFaiDetailGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.findFormLoaded.tipinfodrilldownform = true;
                this.timeout(() => {
                    this.viewInfoDrilldown(data.completedBy, this.vari[0].COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    // utils
    showWarningMessages(message) {
        message = this.getVariMessage(message);
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    setMeasurementFailed() {
        for (let row of this.domain.RICriteriaListData) {
            if (row.measurementType == "V") {
                if (row.measure !== null && this.isMeasurementPass(row.measure, row.specMin, row.specMax, row.target, row.toleranceType)) {
                    row.isMeasurementFailed = false;
                } else if (row.measure !== null) {
                    row.isMeasurementFailed = true;
                }
            }
        }
    }

    handleKeys(e, args) {
        let selKey = e.component.getSelectedRowKeys();
        e.component.saveEditData().done(() => {
            if (selKey.length) {
                var currentKey = selKey[0];
                var index = e.component.getRowIndexByKey(currentKey);
                if (args.event.keyCode == 38) {
                    e.component.cancelEditData();
                    index--;
                } else if (args.event.keyCode == 40 || args.event.keyCode == 13) {
                    e.component.cancelEditData();
                    index++;
                }
                if (index >= 0 && index < e.component.totalCount()) {
                    this.timeout(() => {
                        e.component.beginUpdate();
                        e.component.selectRowsByIndexes([ index ]);
                        $log.info('Cell Component', e.component.getCellElement(index, e.dataField));
                        e.component.focus(e.component.getCellElement(index, e.dataField));
                        if (e.dataField == 'measure' && e.row.data.measurementType == 'V') {
                            e.component.editCell(index, e.dataField);
                        } else if (e.dataField == 'passQty' || e.dataField == 'failQty') {
                            let overrideNoEdit = false;
                            if (this.userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus == 'T') {
                                let statusCode = e.row.data.operationStatus;
                                let opStatus = this.inspectionData.operationStati.find(item => {
                                    return item.statusCode == statusCode;
                                });
                                if (opStatus && opStatus.suppressCriteriaMeasureRi == 'T') {
                                    overrideNoEdit = true;
                                }
                            }
                            if (!((e.row.data.measurementType === 'V' || (e.row.data.measurementType === 'A' && (this.countRIResultRows(e.row.data.riResultPk) != 1 || e.row.data.sampleSize <= 1)))
                                && !overrideNoEdit)) {
                                e.component.editCell(index, e.dataField);
                            }
                        }
                        e.component.endUpdate();
                    }, 0);
                }
            }
        });
        args.event.preventDefault();
        args.event.stopPropagation();
    }

    calculatePassFailQty(data) {
        //Variable Actual
        if (data.measurementType == "V") {
            let dupRows = [];
            for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
                if (this.domain.RICriteriaListData[i].riResultPk == data.riResultPk) {
                    dupRows.push(this.domain.RICriteriaListData[i]);
                }
            }
            if (dupRows.length > 1) {
                //one row per piece
                if (dupRows.length == data.sampleSize) {
                    let multiComplete = 0;
                    let multiFailed = 0;
                    if (data.measure !== null && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.target, data.toleranceType)) {
                        data.isMeasurementFailed = false;
                    } else if (data.measure !== null) {
                        data.isMeasurementFailed = true;
                    }
                    for (let j = 0; j < dupRows.length; j++) {
                        if (dupRows[j].measure !== null && this.isMeasurementPass(dupRows[j].measure, dupRows[j].specMin, dupRows[j].specMax, dupRows[j].target, dupRows[j].toleranceType)) {
                            multiComplete++;
                        } else if (dupRows[j].measure !== null) {
                            multiFailed++;
                        }
                    }
                    data.passQty = multiComplete;
                    data.failQty = multiFailed;
                } else { //multiple rows per piece
                    let passes = [];
                    let failures = [];
                    for (let j = 0; j < dupRows.length; j++) {
                        let pair = {
                            "serialNumber": dupRows[j].serialNumber,
                            "piece":        dupRows[j].piece
                        };
                        if (dupRows[j].measure != null && this.isMeasurementPass(dupRows[j].measure, dupRows[j].specMin, dupRows[j].specMax, dupRows[j].target, dupRows[j].toleranceType)) {
                            dupRows[j].isMeasurementFailed = false;
                            if (!this.isSerialPiecePairMember(failures, pair) && !this.isSerialPiecePairMember(passes, pair)) {
                                passes.push(pair);
                            }
                        } else if (dupRows[j].measure != null) {
                            dupRows[j].isMeasurementFailed = true;
                            if (this.isSerialPiecePairMember(passes, pair)) {
                                this.removeSerialPiecePairFromArray(passes, pair);
                            }
                            if (!this.isSerialPiecePairMember(failures, pair)) {
                                failures.push(pair);
                            }
                        } else {
                            dupRows[j].isMeasurementFailed = false;
                        }
                    }
                    data.passQty = passes.length;
                    data.failQty = failures.length;
                }
            } else { //one row per criteria
                if (data.measure !== null && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.target, data.toleranceType)) {
                    data.passQty = data.sampleSize;
                    data.failQty = 0;
                    data.isMeasurementFailed = false;
                } else if (data.measure !== null) {
                    data.passQty = 0;
                    data.failQty = data.sampleSize;
                    data.isMeasurementFailed = true;
                }
            }
        }

        //Pass/Fail
        if (data.measurementType == "A") {
            let dupRows = [];
            for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
                if (this.domain.RICriteriaListData[i].riResultPk == data.riResultPk) {
                    dupRows.push(this.domain.RICriteriaListData[i]);
                }
            }
            if (dupRows.length > 1) {
                //one row per piece
                if (dupRows.length == data.sampleSize) {
                    let multiComplete = 0;
                    let multiFailed = 0;
                    for (let j = 0; j < dupRows.length; j++) {
                        if (dupRows[j].attribute == "PASS") {
                            multiComplete++;
                        } else if (dupRows[j].attribute == "FAIL") {
                            multiFailed++;
                        }
                    }
                    data.passQty = multiComplete;
                    data.failQty = multiFailed;
                } else { //multiple rows per piece
                    let passes = [];
                    let failures = [];
                    for (let j = 0; j < dupRows.length; j++) {
                        let pair = {
                            "serialNumber": dupRows[j].serialNumber,
                            "piece":        dupRows[j].piece
                        };
                        if (dupRows[j].attribute == "PASS") {
                            dupRows[j].isMeasurementFailed = false;
                            if (!this.isSerialPiecePairMember(failures, pair) && !this.isSerialPiecePairMember(passes, pair)) {
                                passes.push(pair);
                            }
                        } else if (dupRows[j].attribute == "FAIL") {
                            dupRows[j].isMeasurementFailed = true;
                            if (this.isSerialPiecePairMember(passes, pair)) {
                                this.removeSerialPiecePairFromArray(passes, pair);
                            }
                            if (!this.isSerialPiecePairMember(failures, pair)) {
                                failures.push(pair);
                            }
                        } else {
                            dupRows[j].isMeasurementFailed = false;
                        }
                    }
                    data.passQty = passes.length;
                    data.failQty = failures.length;
                }
            } else { //one row per criteria
                if (data.attribute == "PASS") {
                    if (data.passQty) {
                        //Don't do anything to passQty
                        data.failQty = data.sampleSize - data.passQty;
                        if (data.failQty < 0) {
                            data.failQty = 0;
                        }
                    } else {
                        data.passQty = data.sampleSize;
                        data.failQty = 0;
                    }
                } else if (data.attribute == "FAIL") {
                    if (data.failQty) {
                        //Don't do anything to failQty
                        data.passQty = data.sampleSize - data.failQty;
                        if (data.passQty < 0) {
                            data.passQty = 0;
                        }
                    } else {
                        data.passQty = 0;
                        data.failQty = data.sampleSize;
                    }
                } else {
                    // data.passQty = 0;
                    // data.failQty = 0;
                }
            }
        }

        for (let c = 0; c < this.domain.RICriteriaListData.length; c++) {
            if (this.domain.RICriteriaListData[c].riResultPk == data.riResultPk) {
                this.domain.RICriteriaListData[c].passQty = data.passQty;
                this.domain.RICriteriaListData[c].failQty = data.failQty;
            }
        }

        for (let c = 0; c < this.domain.RICriteriaListData.length; c++) {
            if (this.domain.RICriteriaListData[c].riResultPk == data.riResultPk) {
                this.criteriaStatusUpdate(this.domain.RICriteriaListData[c]);
            }
        }
    }

    isSerialPiecePairMember(array, pair) {
        for (let i = 0; i < array.length; i++) {
            if (array[i].serialNumber == pair.serialNumber && array[i].piece == pair.piece) {
                return true;
            }
        }
        return false;
    }

    removeSerialPiecePairFromArray(array, pair) {
        for (let i = 0; i < array.length; i++) {
            if (array[i].serialNumber == pair.serialNumber && array[i].piece == pair.piece) {
                array.splice(i, 1);
                break;
            }
        }
    }

    isMeasurementPass(measure, specMin, specMax, target, toleranceType) {
        let measurementPass = true;
        if (toleranceType == null) toleranceType = "T"; //JPC - Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
        switch (toleranceType.toUpperCase()) {
            case "B":
            case "U":
            case "M": // Strict
                measurementPass = ((specMin <= measure) && (measure <= specMax)); // || (measure == target);
                break;
            case "N": //Min only
                measurementPass = (measure >= specMin); // || (measure == target);
                break;
            case "X": //Max only
                measurementPass = (measure <= specMax); // || (measure == target);
                break;
            case "T":
            case "D":
                measurementPass = true;
                break;
            default:
                $log.warn("Unknown Tolernace type when evaluating new measurement.");
        }
        return measurementPass;
    }

    openAssetNumberFindForm() {
        if (!this.toolNumEntry.toolBeingValidated && !this.fieldReadOnly) {
            this.findFormLoaded.tipassetnumberfindform = true;
            this.timeout(() => {
                angular.element('#assetNumberQuery').modal('show');
                openAssetNumberFindForm(this, false, null, null);
            }, 0);
        }
    }

    assetNumberFindFormGridClickOK(dataList, multiple) {
        if (dataList && dataList.length > 0) {
            this.toolNumEntry.toolNum = dataList[0].toolNum;
        }
        angular.element('#assetNumberQuery').modal('hide');
    }

    getRequiredToolsGridList(record) {
        let params = {
            "critSn":       record.critSn,
            "critCode":     record.critCode,
            "critRev":      record.critRev,
            "businessUnit": record.businessUnit
        };
        this.dataService.getRiCriteriaReqToolList(params).then(res => {
            if (res.data.message) {
                this.showWarningMessage(res.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.reqToolListingData = res.data.riCritRequiredToolsList ? res.data.riCritRequiredToolsList : [];
                this.reqToolSatisfied();
            }
        });
    }

    getCustomDataCalcGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.IDENTIFIER
            },
            {
                "alignment":    'center',
                "dataField":    'testName',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TEST_NAME
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang.FINAL,
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":    'center',
                "dataField":    'valueDesc',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.VALUE_DESCRIPTION
            },
            {
                "alignment":    "center",
                "dataField":    'measure',
                "caption":      lang.VARIABLE_ACTUAL,
                "cellTemplate": function ( container, options ) {
                    if (options.data.measure != null && options.data.minDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.measure).toFixed(options.data.minDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.measure;
                    }
                    if ( options.data.retrievalMethod == 'Formula' ) {
                        container.addClass('readonly');
                    } else {
                        container.addClass('tip-yellow-background');
                    }
                    if (options.data.toleranceMin && options.data.toleranceMax) {
                        if (options.data.measure) {
                            let measureVar = options.data.measure ? Number(options.data.measure) : 0;
                            let minVar = Number(options.data.toleranceMin);
                            let maxVar = Number(options.data.toleranceMax);
                            if (measureVar >= minVar
                                && measureVar <= maxVar) {
                                container.addClass('tip-green-background');
                            } else {
                                container.addClass('tip-red-background');
                            }
                        } else  {
                            if (options.data.retrievalMethod != 'Formula') {
                                container.addClass('tip-yellow-background');
                            }
                        }
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    "retrievalMethod",
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.RETRIEVAL_METHOD,
                "lookup":       {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "Method",
                    "displayExpr": "Method"
                },
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMin',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOLERANCE_MIN
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMax',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOLERANCE_MAX
            },
            {
                "alignment":    'center',
                "dataField":    'formula',
                "allowEditing": false,
                "caption":      lang.FORMULA,
                "minWidth":     300
            }
        ];
        return columns;
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'true'
        };
        gridConfig['selection'] = { "mode": 'single' };
        gridConfig['editing'] =  { "mode": 'cell' };
        gridConfig.onContentReady = ( e ) => {
            var dataGrid = getGridInstance(this.customDataCalcGridContainer);
            self.customDataCalcGridInstance = e.component;
        };
        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                e.component.selectRowsByIndexes([ e.row.dataIndex ]);
                if (e.row.data.retrievalMethod == "Formula") {
                    if (e.dataField == "measure") {
                        e.editorOptions.readOnly = true;
                    }
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
        };

        gridConfig['onRowUpdated'] = (e) => {
            self.editCustomDataRow = true;
            this.evaluateFormula();
        };

        return gridConfig;
    }

    cancelCustomDataChanges() {
        this.customDataCalcGridData = angular.copy(this.currentCustomGrid);
        this.editCustomDataRow = false;
    }

    showWarnForToleranceOutOfRange() {
        let rows = gridGetSelectedRowsDataAll( this.RICriteriaGridContainer );
        for (let index = 0; index < this.customDataCalcGridData.length ; index++) {
            let row = this.customDataCalcGridData[index];
            if (row.measure && row.toleranceMin && row.toleranceMax) {
                if (Number(row.measure) < Number(row.toleranceMin) || Number(row.measure) > Number(row.toleranceMax)) {
                    let warningMessage = this.vari[0].ONE_OR_MORE_CUSTOM_DATA_CALCULATIONS_ARE_NOT_WITHIN_TOLERANCE;
                    warningMessage = warningMessage.replace("%1%", rows[0].critCode);
                    return this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then( res => res == this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        }
        return Promise.resolve(true);
    }

    saveCustomDataChanges() {
        this.showWarnForToleranceOutOfRange().then(continueSaving => {
            if (continueSaving) {
                this.saveCustomDataToDb();
            }
        });
    }

    saveCustomDataToDb() {
        let rows = gridGetSelectedRowsDataAll( this.RICriteriaGridContainer );
        let customDataCalc = {};
        customDataCalc.customGrid = this.customDataCalcGridData;
        let gridString = JSON.stringify(customDataCalc);
        let riNumCustomDataCalc = this.currentRiNumCustomData ? this.currentRiNumCustomData : null;
        if (riNumCustomDataCalc) {
            riNumCustomDataCalc.customDataCalc = gridString;
        }
        let params = {
            "riNumCustDataCalcHist": riNumCustomDataCalc,
            "businessUnit":          this.userData.businessUnit
        };
        this.receivingInspectionCriteriaService.saveRiNumCustomDataCalcHist(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.currentRiNumCustomData = data.riNumCustDataCalcHist;
                let customData = data.riNumCustDataCalcHist.customDataCalc;
                let gridData = JSON.parse(customData).customGrid;
                var i = 0;
                if (gridData && gridData.length > 0) {
                    gridData.sort((a, b)=>{
                        if (a.displayOrder < b.displayOrder) {
                            return -1;
                        }
                        if (a.displayOrder > b.displayOrder) {
                            return 1;
                        }
                        return 0;
                    });
                }
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].toleranceMin = rows[0].specMin;
                        gridData[i].toleranceMax = rows[0].specMax;
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                    gridData[i].minDecimalPrecision = rows[0].minDecimalPrecision;
                }
                this.customDataCalcGridData = gridData;
                this.currentCustomGrid = angular.copy(this.customDataCalcGridData);
                this.editCustomDataRow = false;
            }
        });
    }

    customDataCalc() {
        this.editCustomDataRow = false;
        this.customDataCalcGridData = [];
        this.currentCustomGrid = angular.copy(this.customDataCalcGridData);
        let rows = gridGetSelectedRowsDataAll( this.RICriteriaGridContainer );
        this.critCodeDesc = rows[0].critDesc;
        let params = {
            "riNumResultPk": rows[0].riNumResultPk,
            "businessUnit":  rows[0].businessUnit
        };
        this.receivingInspectionCriteriaService.getRiCustomDataCalcRunTimeData(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.riCustomData) {
                this.currentRiNumCustomData = data.riCustomData;
                let customData = data.riCustomData.customDataCalc;
                let gridData = JSON.parse(customData).customGrid;
                let i = 0;
                if (gridData && gridData.length > 0) {
                    gridData.sort((a, b)=>{
                        if (a.displayOrder < b.displayOrder) {
                            return -1;
                        }
                        if (a.displayOrder > b.displayOrder) {
                            return 1;
                        }
                        return 0;
                    });
                }
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].measure = rows[0].measure;
                        gridData[i].toleranceMin = rows[0].specMin;
                        gridData[i].toleranceMax = rows[0].specMax;
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                }
                this.customDataCalcGridData = gridData;
                this.numOfCustomRows = this.customDataCalcGridData.length;
                this.currentCustomGrid = angular.copy(this.customDataCalcGridData);
                angular.element('#riCustomModal').modal('show');
            }
        });
    }

    customModalClickOk() {
        if (this.editCustomDataRow) {
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        } else {
            let rows = gridGetSelectedRowsDataAll( this.RICriteriaGridContainer );
            let finalRow = {};
            let i = 0;
            for (; i < this.customDataCalcGridData.length ; i++) {
                if (this.customDataCalcGridData[i].finalChekbox == "T") {
                    finalRow = this.customDataCalcGridData[i];
                }
            }
            let prevMeasure = rows[0].measure;
            rows[0].measure = finalRow && finalRow.measure ? finalRow.measure : rows[0].measure;
            if (rows[0].measure && rows[0].measure != prevMeasure) {
                this.dataModified();
                this.calculatePassFailQty(rows[0]);
            }
            angular.element('#riCustomModal').modal('hide');
        }
    }

    goBackCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                if (rowIndex != 0) {
                    rowIndex = rowIndex - 1;
                    dataGrid.selectRowsByIndexes([ rowIndex ]);
                }
            }
        }
    }

    goForwardCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                if (rowIndex != (rows.length - 1)) {
                    rowIndex = rowIndex + 1;
                    dataGrid.selectRowsByIndexes([ rowIndex ]);
                }
            }
        }
    }

    goFirstCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let rowIndex = 0;
            dataGrid.selectRowsByIndexes([ rowIndex ]);
        }
    }

    goLastCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let rowIndex = rows.length - 1;
            dataGrid.selectRowsByIndexes([ rowIndex ]);
        }
    }

    disableForwardCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                return (rowIndex == rows.length - 1);
            }
            return true;
        } else {
            return true;
        }
    }

    disableBackCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                return (rowIndex == 0);
            }
            return true;
        } else {
            return true;
        }
    }

    evaluateFormula() {
        for (let item in this.customDataCalcGridData) {
            if (!this.isNullOrEmpty(this.customDataCalcGridData[item].formula)) {
                let identifierValues = {};
                this.customDataCalcGridData.forEach(element => {
                    identifierValues[element.identifier] = element.measure ? Number(element.measure) : 0;
                });
                let currentFormula = this.customDataCalcGridData[item].formula;
                for (let key in identifierValues) {
                    currentFormula = currentFormula.split(key).join(identifierValues[key]);
                }
                this.customDataCalcGridData[item].measure = eval(currentFormula);
            }
        }
        getGridInstance(this.customDataCalcGridContainer).refresh();
    }

    importRiCriteriaResults() {
        if ( inputElem == null ) {
            inputElem = document.createElement( "INPUT" );
            inputElem.setAttribute( "type", "file" );
            inputElem.setAttribute( "ng-model", "file" );
            inputElem.setAttribute( "ng-change", "uploadCriteriaResultsFile()" );
            inputElem.setAttribute( "accept", ".qif, .xml" );

            var self = this;
            inputElem.addEventListener( 'change', function ( evt ) {
                var selectedFiles = evt.target.files;
                var fileRef = selectedFiles[0];
                self.uploadCriteriaResultsFile(fileRef);
                evt.target.value = null;
            }, false );
        }
        inputElem.click();
    }

    uploadCriteriaResultsFile(file) {
        if ( !file ) {
            return;
        }
        var reader = new FileReader();
        reader.onload = (e) => {
            var xmlData = e.target.result;
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "xmlString":    xmlData,
                "risn":         this.domain.currentSelectedRI.risn
            };
            this.dataService.uploadRiCriteriaResults(params).then( data => {
                if ( data.data.message ) {
                    let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    warningMessage = warningMessage.replace("%1%", file.name);
                    this.showWarningMessages(warningMessage);
                } else {
                    this.loadData();
                }
            });
        };
        reader.readAsText(file);
    }

    disableMachineButton(whereFrom) {
        if (whereFrom == 'inspCriteria') {
            let dataGrid = getGridInstance( this.RICriteriaGridContainer );
            if (dataGrid && this.domain.currentSelectedRICriteria && (this.domain.currentSelectedRICriteria.toleranceType != 'C' || this.domain.currentSelectedRICriteria.measurementType != 'V')) {
                let row = gridGetSelectedRowsDataAll( this.RICriteriaGridContainer );
                if (row && row.length > 0 && this.domain.currentSelectedRI) {
                    return !(row[0].machineCapable == 'T' && this.domain.currentSelectedRI && this.domain.currentSelectedRI.inspStatus == 'S');
                } else {
                    return true;
                }
            } else {
                return true;
            }
        } else if (whereFrom == 'customDataCalc') {
            let dataGrid = getGridInstance(this.customDataCalcGridContainer);
            if (dataGrid) {
                let rows = gridGetSelectedRowsDataAll(this.customDataCalcGridContainer);
                if (rows && rows.length > 0) {
                    return (rows[0].retrievalMethod == 'Formula' || rows[0].retrievalMethod == 'Entry');
                } else {
                    return true;
                }
            } else {
                return true;
            }
        }
    }

    machine(whereFrom) {
        angular.element("#riMachineModal").modal('show');
        this.isInPollingMode = false;
        this.isInAutoAcceptMode = false;
        this.customDataMachineFunctioning = false;
        this.machineVariableActual = null;
        var inspRows = gridGetSelectedRowsDataAll( this.RICriteriaGridContainer );
        if (whereFrom == 'inspCriteria') {
            this.currentCritCodeMachineDataRetrievalMethod = inspRows ? inspRows[0].machineDataRetrievalMethod : 'S';
            this.currentCritCodeDeviceId = inspRows ? inspRows[0].machineDataDeviceId : "";
        } else if (whereFrom == 'customDataCalc') {
            this.customDataMachineFunctioning = true;
            let rows = gridGetSelectedRowsDataAll( this.customDataCalcGridContainer );
            if (rows) {
                switch (rows[0].retrievalMethod) {
                    case "Formula":
                        this.currentCritCodeMachineDataRetrievalMethod = 'F';
                        break;
                    case "Static":
                        this.currentCritCodeMachineDataRetrievalMethod = 'S';
                        break;
                    case "Polling":
                        this.currentCritCodeMachineDataRetrievalMethod = 'P';
                        break;
                    case "Entry":
                        this.currentCritCodeMachineDataRetrievalMethod = 'E';
                        break;
                    default:
                        this.currentCritCodeMachineDataRetrievalMethod = '';
                        break;
                }
                this.currentCritCodeDeviceId = rows[0].deviceId ? rows[0].deviceId : (inspRows[0].machineDataDeviceId ?
                    inspRows[0].machineDataDeviceId : "");
            }
        }
    }

    disableMachineDataPromptOk() {
        return this.currentCritCodeDeviceId == "" || this.currentCritCodeDeviceId == null
            || (this.customDataMachineFunctioning && !this.machineVariableActual);
    }

    machineDataPromptClickOk() {
        angular.element("#riMachineModal").modal('hide');
        if (this.customDataMachineFunctioning) {
            this.customDataCalcGridData[this.customDataCalcIndex].measure = this.machineVariableActual;
            getGridInstance(this.customDataCalcGridContainer).saveEditData().then(() => {
                this.evaluateFormula();
            });
            this.isInPollingMode = false;
        } else {
            this.initiateMachineFunction();
        }
    }

    initiateMachineFunction() {
        if (this.vari[0].GET_REQUEST_URL_PREFIX && this.vari[0].GET_REQUEST_URL_PREFIX != null) {
            let url = this.vari[0].GET_REQUEST_URL_PREFIX;
            let rows = gridGetSelectedRowsDataAll( this.RICriteriaGridContainer );
            if (rows && rows.length > 0) {
                let params = {
                    "deviceId":     this.currentCritCodeDeviceId,
                    "testName":     rows[0].machineDataTestName,
                    "orderNumber":  this.domain.currentSelectedRI.receiverNum,
                    "serialNumber": rows[0].serialNum
                };
                let index;
                if (this.customDataMachineFunctioning) {
                    let rows = gridGetSelectedRowsDataAll( this.customDataCalcGridContainer );
                    index = this.customDataCalcGridData.findIndex(row => row.identifier == rows[0].identifier);
                    this.customDataCalcIndex = index;
                } else {
                    index = this.domain.currentRICriteriaIndex;
                }
                if (this.currentCritCodeMachineDataRetrievalMethod == 'S') {
                    this.machineFunction(url, params, index);
                } else if (this.currentCritCodeMachineDataRetrievalMethod == 'P') {
                    this.isInPollingMode = true;
                    this.machineFunction(url, params, index);
                } else if (this.currentCritCodeMachineDataRetrievalMethod == 'A') {
                    this.isInAutoAcceptMode = true;
                    this.autoAcceptMachineStartIndex = this.domain.currentRICriteriaIndex;
                    this.machineFunction(url, params, index);
                }
            }
        } else {
            return;
        }
    }

    machineFunction(url, params, index) {
        if (this.isInAutoAcceptMode) {
            if ((this.isNullOrEmpty(this.domain.RICriteriaListData[index].measue)
            && this.domain.RICriteriaListData[index].machineDataRetrievalMethod == 'A')
            || this.autoAcceptMachineStartIndex == index) {
                params.deviceId = this.domain.RICriteriaListData[index].machineDataDeviceId;
                params.testName = this.domain.RICriteriaListData[index].critCode;
            } else {
                index += 1;
                if (index == this.domain.RICriteriaListData.length) {
                    index = 0;
                }
                if (index == this.autoAcceptMachineStartIndex) {
                    return;
                }
                this.machineFunction(url, params, index);
                return;
            }
        }
        this.dataService.getInspectMachineFuncResponse(url, params).then(data=>{
            if (data.message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.value) {
                    if (this.isInPollingMode || this.isInAutoAcceptMode
                        || this.currentCritCodeMachineDataRetrievalMethod == 'S') {
                        if (this.customDataMachineFunctioning) {
                            this.machineVariableActual = data.value;
                        } else {
                            this.domain.RICriteriaListData[index].measure = data.value;
                        }
                        if (this.isInAutoAcceptMode) {
                            this.domain.RICriteriaListData[index].machineDataChanged = true;
                        }
                        if (!this.isInPollingMode) {
                            if (this.customDataMachineFunctioning) {
                                this.editCustomDataRow = true;
                            } else {
                                this.dataModified();
                            }
                        }
                    }
                    if (this.isInPollingMode) {
                        this.$timeout(() => {
                            if (this.isInPollingMode) {
                                this.machineFunction(url, params, index);
                            }
                        }, 500);
                    }
                    if (this.isInAutoAcceptMode) {
                        index += 1;
                        if (index == this.domain.RICriteriaListData.length) {
                            index = 0;
                        }
                        if (index != this.autoAcceptMachineStartIndex) {
                            this.machineFunction(url, params, index);
                        }
                    }
                }
            }
        });
    }

    hideAcceptForMachine() {
        return !(this.isInPollingMode);
    }

    acceptPolingValueForMachineFunction() {
        this.isInPollingMode = false;
        if (this.customDataMachineFunctioning) {
            this.editCustomDataRow = true;
        } else {
            this.dataModified();
        }
    }

    expandInstructions () {
        this.instructionsExpanded = true;
        this.instructionEditorHeight = 800;
        this.resultEditorHeight = 0;
    }

    contractInstructions () {
        this.instructionsExpanded = false;
        this.instructionEditorHeight = 333;
        this.resultEditorHeight = 167;
    }

    getEditorConfigForIns() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.changedInstructionsMemotext();
                }
            });
        };
        editorConfig.readOnly = '!vm.getInsTextEditingState()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRICriteria.instructionsText',
            "readOnly": '!vm.getInsTextEditingState()',
            "disabled": 'false',
            "height":   'vm.instructionEditorHeight'
        };
        return editorConfig;
    }

    getEditorConfigForResult() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.changedMemotext();
                }
            });
        };
        editorConfig.readOnly = '!vm.getResultRemarksEditingState()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRICriteria.resultText',
            "readOnly": '!vm.getResultRemarksEditingState()',
            "disabled": 'false',
            "height":   'vm.resultEditorHeight'
        };
        return editorConfig;
    }

    getResultRemarksEditingState() {
        return (this.getInspStatus() != 'W') && this.canEditCriteriaGridAndResults;
    }

    getInsTextEditingState() {
        let canEdit = true;
        if (this.domain.riIdentRec.riRecord && this.domain.riIdentRec.riRecord.inspStatus != 'W') {
            canEdit = this.domain.riPwAdmin.insertCriteria == 'T';
        }
        return (this.domain.currentSelectedRICriteria && this.domain.currentSelectedRICriteria.critType == 'X') && !this.fieldReadOnly && canEdit;
    }

    expandCriteriaGrid() {
        this.showCriteiaText = false;
        getGridInstance(this.RICriteriaGridContainer).option('height', 650);
    }

    shrinkCriteriaGrid() {
        this.showCriteiaText = true;
        getGridInstance(this.RICriteriaGridContainer).option('height', 300);
    }

    setScreenViewOnly() {
        this.fieldReadOnly = true;
        this.canEditCriteriaGridAndResults = false;
        $('#instructionsContainer').attr('contenteditable', false);
        $('#resultRemarksContainer').attr('contenteditable', false);
        this.resultAttachSettings.isViewOnly = true;
        this.instructionEditAttachSettings.isViewOnly = true;
    }

    openSkillLevelOverride() {
        if (this.domain.currentSelectedRICriteria) {
            this.findFormLoaded.tipskillleveloverridemodal = true;
            this.timeout(() => {
                openSkillLevelOverride(this, 'RI_RESULT', 'RI', this.domain.currentSelectedRICriteria.riResultPk);
            }, 0);
        }
    }

    machineModalClickCancel() {
        this.isInPollingMode = false;
    }

    calculateCellValueForDefectCode(defectCode, businessUnit) {
        if (!this.isNullOrUndefined(this.inspectionData.defectCodes)) {
            let defectCodeData = this.inspectionData.defectCodes.filter(item => item.defectCode == defectCode);
            return defectCodeData[0] ? (defectCodeData[0].defectCode + " - " + defectCodeData[0].defLongDesc) : '';
        }
    }

    openRecordMeasurementPopUp(rowIndex) {
        let dataGrid = getGridInstance(this.RICriteriaGridContainer);
        let row = dataGrid.getVisibleRows()[rowIndex];
        openCritRecMeasurementPopUp(this, "RI", row.data.inspectionImage, JSON.parse(row.data.charDimensionProperties));
    }

    recordMeasurementPopUpOkClicked(value, charDimensionProperties) {
        if (value != this.domain.currentSelectedRICriteria.measure) {
            this.domain.currentSelectedRICriteria.measure = value != null ? value : null;
            this.dataModified();
            this.calculatePassFailQty(this.domain.currentSelectedRICriteria);
        }
        if (this.domain.currentSelectedRICriteria.charDimensionProperties != charDimensionProperties) {
            this.domain.currentSelectedRICriteria.charDimensionProperties = charDimensionProperties;
            this.dataModified();
        }
    }

    isCriteriaGridEmpty() {
        return this.domain.actualCriteriaGridData.length == 0;
    }

    loadActionCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        return this.receivingInspectionCriteriaService.listActionCodes(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.actionList = data.actionCodeList;
                this.actionList.push("");
                this.actionList.sort();
            }
        });
    }

    loadFindings() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        return this.receivingInspectionCriteriaService.listFindingCodes(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.findingList = data.findingCodeList;
                this.findingList.push("");
                this.findingList.sort();
            }
        });
    }
    showWarningMessageAndUpdateValue(e, args, self, key) {
        $log.info( 'onValueChanged', args );
        if (self.domain.riSetup.alwPfEdAftMeas == 'P') {
            self.warningMessage = self.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE_SOFT_WARNING");
            self.warningMessage = self.warningMessage.replace("%1%", e.row.data.critCode);
            self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (self.domain.riSetup.alwPfEdAftMeas == 'M') {
            self.warningMessage = self.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE");
            self.warningMessage = self.warningMessage.replace("%1%", e.row.data.critCode);
            self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                    $log.info('onValueChanged', args);
                    e.row.data[key] = args.value;
                    self.dataModified();
                    self.processRIResultFields(key, args.value, e);
                    for (let c = 0; c < self.domain.RICriteriaListData.length; c++) {
                        if (self.domain.RICriteriaListData[c].riResultPk == e.row.data.riResultPk) {
                            self.criteriaStatusUpdate(self.domain.RICriteriaListData[c]);
                            self.attributeUpdate(self.domain.RICriteriaListData[c]);
                        }
                    }
                }
            });
        }
    }
}

export default ReceivingInspectionCriteriaController;
