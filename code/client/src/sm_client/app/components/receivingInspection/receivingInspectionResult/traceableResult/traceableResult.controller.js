// LINT_TAG 919260CAE4539D76B6ED3265798833FA7DC74A30FD3A0410CA638A08B1A06E86
'use strict';
import $log from 'hlog';
import RIResultController from '../RIResult.controller';
import GridController from '../../../grid/grid.controller';
import * as dx from 'DevExpress/dist/js/dx.all';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    updateGridColumns
} from '../../../grid/grid.controller';
import { openRITraceabilityModal } from '../../receivingInspectionModals/RITraceability/RITraceability.controller';
import { openRiAuditTrailModal } from '../../receivingInspectionModals/RiAuditTrail/RiAuditTrail.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import { openUidForm } from '../../../common/uidForm/uidForm.controller';
import { openRiLabelModal } from '../../receivingInspectionModals/riLabel/riLabel.controller';
import lodash from 'lodash';

class TraceableResultController extends RIResultController {
    constructor(traceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, restService, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService, $compile, riParametersDomain, notificationService) {
        super("traceableResultRI", traceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, receivingInspectionService, notificationService);
        this.name = "traceableResultRI";
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.restService = restService;
        this.fromState = $stateParams.fromState;
        this.$stateParams = $stateParams;
        this.traceableResultService = traceableResultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.Timeout = $timeout;
        this.canCreateConfig = false;
        this.$compile = $compile;
        this.uidEnabled = false;
        this.RITraceableResultGridContainer = this.enums.RI_TRACEABLE_RESULT_LIST_GRID_CONTAINER;
        this.RITraceableResultGenericName = this.enums.RI_TRACEABLE_RESULT_LIST_GENERIC_NAME;
        this.RITraceableResultGridConfig = this.getListGridConfig(this);

        this.riFaiCompleteGridContainer = this.enums.RI_FAI_COMPLETE_SERIAL_GRID_CONTAINER;

        this.traceGridContainer = this.enums.RI_FAI_COMP_TRACE_GRID_CONTAINER;
        this.assignGridContainer = this.enums.RI_FAI_COMP_ASSIGNED__GRID_CONTAINER;

        this.getSnSetup(); // Added from IP Inspect Result
        this.getPwadmin(); // Added from IP Inspect Result
        this.initGrids(); // Added from IP Inspect Result

        if (this.$state.current.name.includes('uiconfiguration')) {
            this.isFromRiUIConfig = true;
            this.domain.clear();
            this.riParametersDomain = riParametersDomain;
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            this.setLanguageFromUiConfiguration();
        }

        let self = this;
        this.getRIResultAttachmentSettings();
        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', () => {
            // if (!this.isTraceControlled()) {
            //     this.$state.go('app.receivinginspection.nontraceableresult');
            // }
            self.loadGridData(self);
        });

        $scope.$on('RI_SETUP_LOADED', (event, saved) => {
            self.domain.setRiSetup(self.riParametersDomain.currentSelectedRevision);
            if (saved) {
                self.saveConfiguration();
            } else {
                self.loadUILayout();
            }
        });
        $scope.$on('CANCEL_RI_PARAMETERS_CHANGES', () => {
            self.domain.clear();
            self.domain.setRiSetup(self.riParametersDomain.currentSelectedRevision);
            self.loadUILayout();
        });
        $scope.$on('CREATE_RI_PARAMETER_REVISION', () => {
            self.domain.setRiSetup(self.riParametersDomain.currentSelectedRevision);
            self.loadUILayout();
        });
        $scope.$on("UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        if (this.$stateParams && this.$stateParams.ncsn > 0 && this.$state.previousState.name.includes("app.nonconformance")) {
            this.initializeRiIdentificationFields().then(() => {
                this.loadGridData(this);
                this.loadData();
                this.setAccess();
            });
        } else {
            this.loadGridData(this);
        }
        this.loadUILayout();
    }

    cancelChanges() {
        this.domain.currentRITraceableResultRecord = {};
        this.domain.currentRITraceableResultIndex = 0;
    }

    loadGridData(self) {
        if (!self) self = this;
        self.domain.RITraceableResultData = self.domain.modifiedRiIdentRec ? self.domain.modifiedRiIdentRec.transactList : [];
        self.domain.RITraceableResultData = self.domain.RITraceableResultData ? self.domain.RITraceableResultData : [];
        self.mapSource = new DevExpress.data.DataSource({
            "store":    self.domain.RITraceableResultData,
            "paginate": false
        });
        // self.setQtyColumn(self, 1);
        self.Timeout(() => {
            getGridInstance(self.RITraceableResultGridContainer).refresh();
            getGridInstance(self.RITraceableResultGridContainer).repaint();
        }, 0);
    }

    clearQuantities() {
    }

    setQtyColumn(self, loop) {
        let dataGrid = getGridInstance(self.RITraceableResultGridContainer);
        if (!dataGrid && loop < 40) {
            this.Timeout(() => {
                this.setQtyColumn(self, ++loop);
            }, 100);
        } else {
            $log.info("dataGrid: ", dataGrid);
            if (dataGrid) {
                if (self.domain.currentSelectedRI && self.domain.currentSelectedRI.isSerialized == 'T') {
                    dataGrid.columnOption("qtySn", "visible", "false");
                    $log.info("qtySn visible to false");
                } else {
                    dataGrid.columnOption("qtySn", "visible", "true");
                    $log.info("qtySn visible to true");
                }
                this.Timeout(() => {
                    dataGrid.repaint();
                }, 0);
            }
        }
    }

    canSplit() {
        if (this.domain.currentRITraceableResultRecord && this.domain.currentRITraceableResultRecord.action == 'O' && this.domain.currentRITraceableResultRecord.qtySn > 1 && !this.domain.recordIsEdited) {
            return true;
        } else {
            return false;
        }
    }

    openSplit() {
        this.splitQty = "";
        angular.element("#riTraceableSplitModal").modal('show');
    }

    doSplit() {
        // validate
        if (this.splitQty >= this.domain.currentRITraceableResultRecord.qtySn) {
            let msg = this.vari[0].TRACEABLE_SPLIT_ERR;
            msg = msg.replace("%1%", this.domain.currentRITraceableResultRecord.qtySn);
            this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        angular.element("#riTraceableSplitModal").modal('hide');
        if (!this.splitQty) {
            return;
        }
        let params = {};
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        params.sourceTransact = this.domain.currentRITraceableResultRecord;
        params.splitAmount = this.splitQty;
        this.traceableResultService.splitRiTransact(params).then(data => {
            $log.info("splitRiTransact result: ", data);
            if (data.message) {
                let msg = this.getVariMessage(data.message);
                msg = msg.replace("%1%", this.domain.currentRITraceableResultRecord.qtySn);
                this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.modifiedRiIdentRec.transactList = data.transactList;
                this.domain.RITraceableResultData = this.domain.modifiedRiIdentRec.transactList;
                let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
                dataGrid.deselectAll();
            }
        });
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        dataGrid.selectRows(this.domain.currentRITraceableResultRecord, false);
    }

    enableTraceFieldsToEdit() {
        return (this.domain.riPwAdmin.editClosedSerial == 'T' && (this.domain.modifiedRiIdentRec &&
            this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspStatus == 'C'));
    }

    updateGrid() {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        let enableTraceFields = this.enableTraceFieldsToEdit();
        dataGrid.beginUpdate();
        let columns = [ 'lotCode', 'dateCode', 'heatCode', 'traceCode', 'shelfLifeExpire' ];
        for (let column of columns) {
            dataGrid.columnOption(column, 'allowEditing', enableTraceFields);
            dataGrid.columnOption(column, 'cssClass', enableTraceFields ? '' : 'readonly');
        }
        dataGrid.endUpdate();
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.editing = {
            'mode':          'cell',
            'allowUpdating': true
        };
        gridConfig.columns = self.traceableResultService.getListGridColumns(this.vari[0], this.enableTraceFieldsToEdit(), this.domain.riSetup);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.repaintChangesOnly = true;
        gridConfig.export = {
            "enabled": true
        };

        // gridConfig.scrolling = {
        //     "mode": 'standard'
        // };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');

            superOnContentReady(e);
            let dataGrid = getGridInstance(self.RITraceableResultGridContainer);
            if (this.domain.RITraceableResultData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentRITraceableResultRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.receivingInspectionTraceableResultRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.receivingInspectionTraceableResultRowData) {
                        this.domain.currentRITraceableResultRecord = self.receivingInspectionTraceableResultRowData;
                    }
                    self.updateUidEnabled();
                } else if (keys.length < 1 && lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRITraceableResultResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentRITraceableResultResults = items;
                            if (!self.domain.firstRITraceableResultLoad) {
                                self.domain.currentRITraceableResultIndex = 0;
                                self.domain.currentRITraceableResultRecord = self.domain.currentRITraceableResultResults[self.domain.currentRITraceableResultIndex];
                                self.changeSelectedRow();
                                self.updateUidEnabled();
                            } else {
                                self.domain.firstRITraceableResultLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.RITraceableResultGridContainer, self.RITraceableResultGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.RITraceableResultGridContainer, self.RITraceableResultGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentRITraceableResultRecord = e.data;
                this.domain.currentRITraceableResultIndex = this.domain.RITraceableResultData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };
        // let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.updateUidEnabled();
            self.canCreateConfig = self.canCreateConfiguration(e.selectedRowsData);
            // superOnRowScroll(e);
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, index) => {
            superCustomizeColumns(columns, index);
            $.each(columns, (index_, col) => {
                if (col.dataField === 'ncnumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.ncnumber) {
                            container.append(`${options.data.ncnumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.ncnumber) {
                            container.append(this.$compile(`<i class="fa fa-external-link pull-right cell-external-link" ng-click="vm.navigateToLinkedDocument(${options.rowIndex})"></i>`)(this.scope));
                        }
                    };
                }
            });
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
        };

        gridConfig.onEditorPreparing = (e) => {
            if (!e.row || e.row.rowType != 'data') {
                return;
            }
            if (e.dataField == "heatCode") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.heatCode = args.value;
                    self.valueChanged();
                };
            }
            if (e.dataField == "lotCode") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.lotCode = args.value;
                    self.valueChanged();
                };
            }
            if (e.dataField == "dateCode") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.dateCode = args.value;
                    self.valueChanged();
                };
            }
            if (e.dataField == "traceCode") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.traceCode = args.value;
                    self.valueChanged();
                };
            }
            if (e.dataField == "shelfLifeExpire") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.shelfLifeExpire = args.value;
                    self.valueChanged();
                };
            }
            if (e.dataField == 'custom1' || e.dataField == 'custom2' || e.dataField == 'custom3') {
                e.editorOptions.maxLength = 50;
            }
        };
        return gridConfig;
    }

    updateUidEnabled() {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        if (rows.length === 0) {
            this.uidEnabled = false;
            return;
        }
        for (let row of rows) {
            if (!row.beginningSn) {
                this.uidEnabled = false;
                return;
            }
        }
        this.uidEnabled = true;
    }

    navigateToLinkedDocument(rowIndex) {
        let row = this.getFilteredCaLinkedDocumentData()[rowIndex];
        let ncsn = this.getSnFromNumber(row.ncnumber);
        if (ncsn) {
            this.$state.go('app.nonconformance.ncidentification', { "ncsn": ncsn, "stateToReturn": this.$state.current.name });
        }
    }

    getFilteredCaLinkedDocumentData() {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };
            let query = DevExpress.data.query(this.domain.RITraceableResultData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    firstTraceRecord() {
        this.domain.currentRITraceableResultIndex = 0;
        this.domain.currentRITraceableResultRecord = this.domain.currentRITraceableResultResults[this.domain.currentRITraceableResultIndex];
        this.changeSelectedRow();
    }
    prevTraceRecord() {
        this.domain.currentRITraceableResultIndex--;
        this.domain.currentRITraceableResultRecord = this.domain.currentRITraceableResultResults[this.domain.currentRITraceableResultIndex];
        this.changeSelectedRow();
    }
    nextTraceRecord() {
        this.domain.currentRITraceableResultIndex++;
        this.domain.currentRITraceableResultRecord = this.domain.currentRITraceableResultResults[this.domain.currentRITraceableResultIndex];
        this.changeSelectedRow();
    }
    lastTraceRecord() {
        this.domain.currentRITraceableResultIndex = this.domain.currentRITraceableResultResults.length - 1;
        this.domain.currentRITraceableResultRecord = this.domain.currentRITraceableResultResults[this.domain.currentRITraceableResultIndex];
        this.changeSelectedRow();
    }

    getUILayoutView() {
        return [ this.RIDrawerView, this.criticalView, this.quantityView ];
    }

    getAllAttachmentBarSettings() {
        let attachmentSettingsArray = [ this.inspectorsRemarksSettings, this.faiScopeSettings ];
        if (this.criticalView) {
            this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        }
        if (this.quantityView) {
            this.quantityView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        }
        return attachmentSettingsArray.filter(settings => settings);
    }

    defaultUiFields() {
        this.RIDrawerView = [];
        this.quantityView = [
            {
                "id":             "qtyOpen",
                "elementType":    "number",
                "displayLabelID": "OPEN",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue":      "qtyOpen",
            },
            {
                "id":             "qtyAccepted",
                "elementType":    "number",
                "displayLabelID": "ACCEPTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue":      "qtyAccepted",
            },
            {
                "id":             "qtyRejected",
                "elementType":    "number",
                "displayLabelID": "RTV",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue":      "qtyRejected",
            },
            {
                "id":             "qtyMrb",
                "elementType":    "number",
                "displayLabelID": "NCR",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue":      "qtyMrb",
            },
            {
                "id":             "qtyScrap",
                "elementType":    "number",
                "displayLabelID": "SCRAPPED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue":      "qtyScrap",
            },
            {
                "id":             "qtyDestroyed",
                "elementType":    "number",
                "displayLabelID": "DESTROYED_IN_TEST",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue":      "qtyDestroyed",
            },
            {
                "id":             "qtyStocked",
                "elementType":    "number",
                "displayLabelID": "STOCKED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue":      "qtyStocked",
                "defaultValue":   0
            }
        ];
        this.criticalView = [ {
            "id":                "additionalChanges",
            "elementType":       "input",
            "displayLabelID":    "ADDITIONAL_CHANGES",
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly,
            "dataSourceName":    "domain.modifiedRiIdentRec.riRecord",
            "bindValue":         "additionalChanges",
            "ngChangeEventName": "valueChanged",
        }, {
            "id":                "country",
            "elementType":       "input",
            "displayLabelID":    "COUNTRY_OF_ORIGIN",
            "maxlength":         3,
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly,
            "dataSourceName":    "domain.modifiedRiIdentRec.riRecord",
            "bindValue":         "country",
            "ngChangeEventName": "valueChanged",
        }, {
            "id":                "countryOfMelt",
            "elementType":       "input",
            "displayLabelID":    "COUNTRY_OF_MELT",
            "maxlength":         3,
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly,
            "dataSourceName":    "domain.modifiedRiIdentRec.riRecord",
            "bindValue":         "countryOfMelt",
            "ngChangeEventName": "valueChanged",
        },
        {
            "id":                "dateCompleted",
            "elementType":       "input",
            "displayLabelID":    "DATE_INSP_COMPLETE",
            "isVisible":         true,
            "isReadOnly":        true,
            "dataSourceName":    "domain.modifiedRiIdentRec.riRecord",
            "bindValue":         "dateCompleted",
            "ngChangeEventName": "valueChanged",
        },
        {
            "id":                      "inspBy",
            "elementType":             "input",
            "displayLabelID":          "INSPECTED_BY",
            "isVisible":               true,
            "isReadOnly":              true,
            "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
            "bindValue":               "inspBy",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownInspectedBy",
            "ngChangeEventName":       "valueChanged",
        }, {
            "id":                "dateInsp",
            "elementType":       "date",
            "displayLabelID":    "DATE_INSP_STARTED",
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly || this.domain.riSetup.alwDtEntOnLot != 'T',
            "dataSourceName":    "domain.modifiedRiIdentRec.riRecord",
            "bindValue":         "dateInsp",
            "ngChangeEventName": "valueChanged",
        }, {
            "id":                  "acceptanceLocation",
            "elementType":         this.getInspStatus() == "C" ? "input" : "searchableinput",
            "displayLabelID":      "ACCEPTANCE_LOCATION",
            "isVisible":           true,
            "isReadOnly":          this.fieldReadOnly || this.getInspStatus() == "C",
            "dataSourceName":      "domain.modifiedRiIdentRec.riRecord",
            "isLookupIconVisible": this.getInspStatus() == "C" ? false : true,
            "bindValue":           "locationAccept",
            "ngChangeEventName":   "valueChanged",
            "ngClickEventName":    this.getInspStatus() == "C" ? null : "openLocationCodeFindForm",
        },
        ];
        if (this.isFromRiUIConfig && this.riParametersDomain) {
            [ ...this.quantityView, ...this.criticalView ].forEach(element => {
                if (element) {
                    element.localizationServiceName = "riParametersDomain.localizationService";
                    element.labelEditEnabled = this.userData.isWebAdmin && !this.riParametersDomain.recordIsEdited;
                }
            });
            if (this.riParametersDomain.isScreenReadOnly) {
                this.disableValidationIcons(this.quantityView);
                this.disableValidationIcons(this.criticalView);
            }
        }

        this.inspectionRemarksLabelElement = this.createTipUiElementForNonUiConfigLabel("INSPECTORS_REMARKS");
        this.inspectionApprovedLabelElement = this.createTipUiElementForNonUiConfigLabel("INSPECTION_APPROVED");
        this.approvedByLabelElement = this.createTipUiElementForNonUiConfigLabel("APPROVED_BY");
        this.dateApprovedLabelElement = this.createTipUiElementForNonUiConfigLabel("DATE_APPROVED");
    }

    createTipUiElementForNonUiConfigLabel(displayLabelID) {
        let element = {
            displayLabelID
        };
        if (this.isFromRiUIConfig && this.riParametersDomain) {
            element.localizationService = this.riParametersDomain.localizationService;
            element.labelEditEnabled = this.userData.isWebAdmin && !this.riParametersDomain.recordIsEdited;
        }
        return element;
    }

    nonOpenAllowed() {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        if (dataGrid) {
            for (let row of dataGrid.getSelectedRowsData()) {
                if (row.action != 'O') {
                    return false;
                }
            }
            return true;
        }
    }

    openAllowed() {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        if (dataGrid) {
            for (let row of dataGrid.getSelectedRowsData()) {
                if (!row.action || (row.action == 'O') || (row.action == 'N' && row.riNcsn)) {
                    return false;
                }
            }
            return true;
        }
    }

    quantityDisabled() {
        return (this.domain.currentSelectedRI.inspStatus == "C" && this.domain.riPwAdmin.editClosedQty == 'F');
    }

    validateQtyAccepted(rows) {
        let totQty = 0;
        for (let i = 0; i < rows.length; i++) {
            totQty = this.roundDecimal(totQty + rows[i].qtySn);
        }
        let qtyStocked = (this.domain.modifiedRiIdentRec.riRecord.qtyStocked == null) ? 0 : this.domain.modifiedRiIdentRec.riRecord.qtyStocked;
        if (qtyStocked > 0 && (this.domain.modifiedRiIdentRec.riRecord.qtyAccepted - totQty) < qtyStocked) {
            this.showWarningMessages("QUNATITY_ACCEPTED_MUST_BE_GREATER_THEN_OR_EQUAL_TO_STOCKED_QUANTITIES");
            return false;
        }
        return true;
    }

    openTraceable() {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows.length > 0 && this.validateQtyAccepted(selectedRows)) {
            for (let selectedRow of selectedRows) {
                let qty = selectedRow.qtySn;
                this.decrementQtyBasedOnAction(selectedRow.action, qty);
                // this.Timeout(() => {
                //     selectedRow.action = 'O';
                //     dataGrid.selectRows(selectedRow, false);
                // }, 0);
                this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyOpen + qty);
            }
            this.Timeout(() => {
                for (let selectedRow of selectedRows) {
                    selectedRow.action = 'O';
                }
                if (selectedRows.length > 1) {
                    dataGrid.selectRows(selectedRows, false);
                } else {
                    this.Timeout(() => {
                        dataGrid.selectRows(selectedRows[0], false);
                    }, 0);
                    dataGrid.repaint();
                }
            }, 0);
            this.domain.setFlagChange(true);
            // dataGrid.repaint();
        }
    }

    actionOnTraceable(action, varName) {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows.length > 0) {
            for (let selectedRow of selectedRows) {
                let qty = selectedRow.qtySn;
                // this.Timeout(() => {
                //     selectedRow.action = action;
                //     dataGrid.selectRows(selectedRow, false);
                // }, 0);

                this.domain.modifiedRiIdentRec.riRecord[varName] = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord[varName] + qty);
                this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyOpen - qty);
            }
            this.Timeout(() => {
                for (let selectedRow of selectedRows) {
                    selectedRow.action = action;
                }
                if (selectedRows.length > 1) {
                    dataGrid.selectRows(selectedRows, false);
                } else {
                    this.Timeout(() => {
                        dataGrid.selectRows(selectedRows[0], false);
                    }, 0);
                    dataGrid.repaint();
                }
            }, 0);
            // dataGrid.repaint();
            this.domain.setFlagChange(true);
        }
    }

    getMrbSerials() {
        let serials = [];
        for (let serial of this.domain.RITraceableResultData) {
            if (serial.action == 'N' && !serial.riNcsn) {
                serials.push(serial);
            }
        }
        return serials;
    }

    decrementQtyBasedOnAction(action, qty) {
        switch (action) {
            case 'A':
                this.domain.modifiedRiIdentRec.riRecord.qtyAccepted = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyAccepted - qty);
                break;
            case 'R':
                this.domain.modifiedRiIdentRec.riRecord.qtyRejected = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyRejected - qty);
                break;
            case 'N':
                this.domain.modifiedRiIdentRec.riRecord.qtyMrb = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyMrb - qty);
                break;
            case 'S':
                this.domain.modifiedRiIdentRec.riRecord.qtyScrap = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyScrap - qty);
                break;
            case 'D':
                this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed - qty);
                break;
            default:
                break;
        }
    }

    // FAI

    initializeFaiCompleteGrid() {
        this.riFaiCompleteGridConfig = this.getFAICompleteGridConfig();
    }

    getFAICompleteGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.traceableResultService.getFaiCompleteGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            e.component.selectRowsByIndexes(0);
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    // Assign traceability

    openAssignTraceability() {
        angular.element("#assignTraceability").modal('show');
        this.traceGridData = [];
        this.assignGridData = angular.copy(this.riFaTrans);
        this.domain.modifiedRiIdentRec.transactList.forEach((trace, i) => {
            trace.serialNum = trace.beginningSn;
            let flag = true;
            this.assignGridData.forEach(assign => {
                if (trace.serialNum == assign.serialNum) {
                    flag = false;
                }
            });
            if (flag) {
                this.traceGridData.push(angular.copy(trace));
            }
        });
        this.traceGridConfig = this.getTraceGridConfig();
        this.assignGridConfig = this.getAssignedGridConfig();
    }

    getTraceGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.traceableResultService.getTraceAssignedGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            e.component.selectRowsByIndexes(0);
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getAssignedGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.traceableResultService.getTraceAssignedGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            e.component.selectRowsByIndexes(0);
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    moveTraceToAssign() {
        let traceDataGrid = getGridInstance(this.traceGridContainer);
        let traceData = traceDataGrid.getSelectedRowsData()[0];
        if (!traceData) return;
        let index = this.traceGridData.indexOf(traceData);
        if (index != -1) {
            this.traceGridData.splice(index, 1);
            this.assignGridData.push(traceData);
        }
    }

    moveAssignToTrace() {
        let assignedDataGrid = getGridInstance(this.assignGridContainer);
        let assignedData = assignedDataGrid.getSelectedRowsData()[0];
        if (!assignedData) return;
        let index = this.assignGridData.indexOf(assignedData);
        if (index != -1) {
            this.assignGridData.splice(index, 1);
            this.traceGridData.push(assignedData);
        }
    }

    saveAssignedTraceability() {
        this.riFaTrans = angular.copy(this.assignGridData);
    }

    acceptAllOpenComplete() {
        let openQtyToDecrement = 0;
        this.domain.modifiedRiIdentRec.transactList.forEach(row => {
            if (row.action == 'O') {
                row.action = 'A';
                openQtyToDecrement = this.roundDecimal(openQtyToDecrement + row.qtySn);
            }
        });
        this.domain.modifiedRiIdentRec.riRecord.qtyAccepted = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyAccepted + openQtyToDecrement);
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyOpen - openQtyToDecrement);
        this.inspectionComplete();
    }

    openRITraceabilityModal() {
        this.findFormLoaded.ritraceabilitymodal = true;
        this.timeout(() => {
            openRITraceabilityModal(false, { "parentscope": this, "saveevent": 'updateTransactList' });
        }, 0);
    }

    updateTransactList(data, deleteMissing) {
        this.transactList = angular.copy(data);
        this.transactList.forEach(item => {
            item.shelfLifeExpire = this.dateToFrmtDate(item.shelfLifeExpire);
        });
        this.saveRITransactList(false, deleteMissing).then(res => {
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isLotControlled = (data.length) ? 'T' : 'F';
            angular.element('#riTraceabilityModal').modal('hide');
            this.valueChanged();
            this.loadGridData();
            if (this.scope && this.scope.vm && this.scope.vm.parentScope) {
                this.scope.vm.parentScope.saveChanges();
            }
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
                angular.element('#riTraceabilityModal').modal('hide');
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                angular.element('#riTraceabilityModal').modal('hide');
            }
        });
    }

    viewAuditTrail() {
        if (this.domain.modifiedRiIdentRec.riRecord) {
            let params = {
                "risn":         this.domain.modifiedRiIdentRec.riRecord.risn,
                "receiverNum":  this.domain.modifiedRiIdentRec.riRecord.receiverNum,
                "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit
            };
            this.findFormLoaded.riaudittrailmodal = true;
            this.timeout(() => {
                openRiAuditTrailModal(params);
            }, 0);
        }
    }

    // BEGIN CODE COPIED FROM IP INSPECTION RESULT

    //get SN PwAdmin Data
    getPwadmin() {
        let self = this;
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getSnPwAdmin(params)
            .then(data => {
                $log.info('getSnPwAdmin: ', data.data);
                if (data.data.message) {
                    self.warningMessage = self.getVariMessage(data.data.message);
                    self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.snPwadmin = data.data.snPwadmin;
                }
            });
    }

    initGrids() {
        this.selectBOMPartRevContainer = this.enums.SELECT_BOM_PART_REVISION_CONTAINER;
        this.selectBOMPartRev = this.enums.SELECT_BOM_PART_REVISION;
        this.bomPartRevGridConfig = this.getBomPartRevisionGrid(this.vari[0]);
    }

    getBomPartRevisionGrid(lang) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.traceableResultService.getBomPartRevListColumns(lang, this.$scope, this.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.BOMPartRevRowSelectedData = e.component.getSelectedRowsData(0)[0];
                if (this.multipleTCBom) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.BOMPartRevRowSelectedData = e.data;
                if (this.multipleTCBom) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        return gridConfig;
    }

    canCreateConfiguration(selectedRows) {
        let canUpdate = false;
        let canCreate = false;
        if (!(this.domain.riPwAdmin && this.domain.riSetup && this.snSetup)) {
            return false;
        }
        if (selectedRows.length >= 1) {
            canCreate = (!this.inspectionViewOnly && this.hasAllSerialsWithoutConfiguration(selectedRows) && this.domain.riPwAdmin.allowConfigCreate === 'T') ? true : false;
        }
        if (selectedRows.length == 1) {
            canUpdate = (selectedRows[0].configCreated === 'T' && this.domain.riPwAdmin.allowConfigUpdate === 'T' && this.domain.riSetup.enableConfigUpdate == 'T') ? true : false;
        }
        return canCreate || canUpdate;
    }

    hasAllSerialsWithoutConfiguration(selectedRows) {
        let createConfig = true;
        for (let i = 0; i < selectedRows.length && createConfig; i++) {
            createConfig = selectedRows[i].configCreated === 'T' ? false : true;
        }
        if (createConfig && selectedRows.length == 0) {
            createConfig = false;
        }
        return createConfig;
    }

    navigateToTc(selectedRow) {
        let params = {
            "serialNum":      selectedRow.beginningSn,
            "lotCode":        selectedRow.lotCode,
            "dateCode":       selectedRow.dateCode,
            "traceCode":      selectedRow.traceCode,
            "heatCode":       selectedRow.heatCode,
            "receiverNumber": this.domain.modifiedRiIdentRec.riRecord.receiverNum,
            "partNumber":     this.domain.modifiedRiIdentRec.riRecord.partNumber,
            "snSetup":        this.snSetup,
            "snPwadmin":      this.snPwadmin,
            "accessType":     "E"
        };
        // if ( this.fromState.indexOf( 'shopfloorexecution' ) !== -1 ) {
        //     this.$state.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail', params );
        // } else {
        this.$state.go('app.traceableconfiguration.tcdetail', params);
        // }
    }

    clickConfiguration() {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows.length > 1) {
            this.createTc();
        } else if (selectedRows.length == 1) {
            if (selectedRows[0].configCreated === 'T') {
                this.navigateToTc(selectedRows[0]);
            } else {
                this.createTc();
            }
        }
    }

    createTc() {
        this.tccTopView = this.traceableResultService.getTccTop();
        this.tccMiddleView = this.traceableResultService.getTccMiddle(this.snSetup.activateTraceItemConfig != 'T');
        this.tccBottomView = this.traceableResultService.getTccBottom();
        let combinedArrayOfAllSection = [ this.tccTopView, this.tccMiddleView, this.tccBottomView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        this.initCreateConfig(selectedRows);
        this.assignViewDataSourcesTc(this.tccTopView, this.tccMiddleView, this.tccBottomView);
        angular.element('#sfeSnCreateConfigModal').modal('show');
    }

    assignViewDataSourcesTc(tccTopView, tccMiddleView, tccBottomView) {
        this.assignUILayoutDataSources(tccTopView);
        this.assignUILayoutDataSources(tccMiddleView);
        this.assignUILayoutDataSources(tccBottomView);
    }

    initCreateConfig(selectedRows) {
        //check for Part Revision
        this.createConfigRowsData = selectedRows;
        this.startCreateConfig();
    }

    startCreateConfig() {
        this.tccData = {};
        let selectedRows = this.createConfigRowsData;
        this.tccData.workOrder = this.domain.modifiedRiIdentRec.riRecord.workOrder ? this.domain.modifiedRiIdentRec.riRecord.workOrder : (this.snSetup ? this.snSetup.substWorkOrder : 'N/A');
        this.tccData.partNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
        this.tccData.partRevision = this.domain.modifiedRiIdentRec.riRecord.partRevision ? this.domain.modifiedRiIdentRec.riRecord.partRevision : this.snSetup ? this.snSetup.substPartRev : 'N/A';
        this.tccData.serialNumberList = [];
        //When only one row is selected
        if (selectedRows.length == 1 && selectedRows[0].beginningSn) {
            this.tccData.serialNumber = selectedRows[0].beginningSn;
            this.tccData.serialNumberList.push(this.tccData.serialNumber);
            this.lookUpUIElementById.tccSerialNumber.isVisible = true;
            this.tccData.quantity = selectedRows[0].qtySn;
        } else if (selectedRows) {
            this.tccData.serialNumber = "";
            for (let key in selectedRows) {
                if (selectedRows[key].beginningSn) {
                    this.tccData.serialNumberList.push(selectedRows[key].beginningSn);
                }
                this.tccData.quantity = selectedRows[key].qtySn ? selectedRows[key].qtySn : 1;
            }
        }
        this.tccData.lotCode = lodash.toUpper(selectedRows[0].lotCode);
        this.tccData.serialListToSkipValidation = [];
        this.tccData.dateCode = lodash.toUpper(selectedRows[0].dateCode);
        this.tccData.heatCode = lodash.toUpper(selectedRows[0].heatCode);
        this.tccData.traceCode = lodash.toUpper(selectedRows[0].traceCode);
        this.lookUpUIElementById.tccOperationCode.isRequired = this.snSetup && this.snSetup.operationValidate == 'V' ? true : false;
        this.tccData.receiverNum = this.domain.modifiedRiIdentRec.riRecord.receiverNum;
        if (this.snSetup && this.snSetup.activateTraceItemConfig == 'T') {
            //TODO enable this in future sprint as per req WR-III-35482-0107.15
        } else {
            this.lookUpUIElementById.tccLotCode.isReadOnly = false;
            this.lookUpUIElementById.tccDateCode.isReadOnly = false;
            this.lookUpUIElementById.tccHeatCode.isReadOnly = false;
            this.lookUpUIElementById.tccTraceCode.isReadOnly = false;
        }
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.ulComments = '';
        let self = this;
        this.defaultOperationWarningMessage = self.vari[0].USE_DEFAULT_OPERATION_CODE_FOR_TC;
        this.assignViewDataSourcesTc(this.tccTopView, this.tccMiddleView, this.tccBottomView);
        this.getUserPreference().then(() => {
            if (self.enableDefaultOperationCodeForNewTC && self.promptWhenSNAssignTCCreateIsInited) {
                angular.element('#warningMessYesNoUseDefaultOperation').modal('show');
                self.defaultOperationWarningMessage = self.vari[0].USE_DEFAULT_OPERATION_CODE_FOR_TC;
            } else if (self.enableDefaultOperationCodeForNewTC) {
                self.useDefaultOpCode(true);
            } else if (!self.enableDefaultOperationCodeForNewTC) {
                self.useDefaultOpCode(false);
            }
        });
    }

    retrivePartRev() {
        let params = {
            "loginId":      this.userData.loginId,
            "workOrder":    this.domain.modifiedRiIdentRec.riRecord.workOrder,
            "partNumber":   this.domain.modifiedRiIdentRec.riRecord.partNumber,
            "businessUnit": this.userData.businessUnit,
            "partRevision": this.domain.modifiedRiIdentRec.riRecord.partRevision
        };
        return this.traceableResultService.getConfigurationPartRev(params).then(data => {
            this.configurationPartRev = data.partRev ? data.partRev : this.domain.modifiedRiIdentRec.riRecord.partRevision ? this.domain.modifiedRiIdentRec.riRecord.partRevision : this.snSetup.substPartRev;
            if (data.message) {
                if (data.message == "NO_TC_BOM_FOUND") {
                    this.partRevWarningMessage = this.vari[0].NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    angular.element('#noTcBomWarningMessYesNo').modal('show');
                } else if (data.message == "SINGLE_TC_BOM_FOUND") {
                    this.partRevWarningMessage = this.vari[0].SINGLE_TC_BOM_FIND_WANT_TO_YES_NO;
                    this.partRevWarningMessage = this.partRevWarningMessage.replace("%1%", this.configurationPartRev);
                    angular.element('#singleTcBomWarningMessYesNo').modal('show');
                } else if (data.message == "MULTIPLE_TC_BOM_FOUND") {
                    this.snBOMUpperList = data.snBOMUpperList;
                    this.multipleTCBom = true;
                    if (this.snBOMUpperList.length > 0) {
                        getGridInstance(this.selectBOMPartRevContainer).selectRows(this.snBOMUpperList[0], false);
                    }
                    angular.element('#bomPartRevisionModal').modal('show');
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                this.createTCConfig();
            }
        });
    }

    noTcBomModalResponseYes() {
        this.onlyCreateSNUpper = true;
        this.createTCConfig();
    }

    noTcBomWarningResponse() {
        angular.element('#noTcBomWarningMessYesNo').modal('hide');
        angular.element('#sfeSnCreateConfigModal').modal('hide');
    }

    singleTcBomWarningResponse() {
        angular.element('#singleTcBomWarningMessYesNo').modal('hide');
        angular.element('#sfeSnCreateConfigModal').modal('hide');
    }

    singleTcBomModalResponseYes() {
        this.createTCConfig();
    }

    getUserPreference() {
        let params = {
            "loginId": this.userData.loginId,
        };
        return this.dataService.getUserPref(params).then(result => {
            if (result.data.ldata) {
                let userPrefdata = JSON.parse(result.data.ldata);
                this.enableDefaultOperationCodeForNewTC = userPrefdata.enableDefaultOperationCodeForNewTC;
                this.defaultOperationCode = userPrefdata.defaultOperationCode;
                this.promptWhenSNAssignTCCreateIsInited = userPrefdata.promptWhenSNAssignTCCreateIsInited;
            } else {
                this.enableDefaultOperationCodeForNewTC = false;
                this.defaultOperationCode = '';
                this.promptWhenSNAssignTCCreateIsInited = false;
            }
        });
    }

    useTraceableBOM(confirmUse) {
        if (!confirmUse) {
            this.tccData.useTraceBom = "F";
        } else {
            this.tccData.useTraceBom = "T";
        }
        angular.element('#warningMessYesNoUseTraceableBom').modal('hide');
        this.createConfig(true);
    }

    useDefaultOpCode(confirmUse) {
        if (!confirmUse) {
            this.tccData.operationCode = this.snSetup.defaultOpcodeConfig;
        } else {
            this.tccData.operationCode = this.defaultOperationCode;
        }
        this.assignViewDataSourcesTc(this.tccTopView, this.tccMiddleView, this.tccBottomView);
        angular.element('#warningMessYesNoUseDefaultOperation').modal('hide');
    }

    createTCConfig() {
        // if ( this.snSetup.useAllRevsWhenUsingBom == "T" && this.tccData.workOrder == "N/A" ) {
        //     let params = {
        //         "workOrder":    this.tccData.workOrder,
        //         "businessUnit": this.userData.businessUnit,
        //         "partNumber":   this.tccData.partNumber
        //     };
        //     this.traceableResultService.getTraceableBOMUpper( params ).then ( ( data ) => {
        //         if ( data.message ) {
        //             this.warningMessage = data.message;
        //             angular.element( '#warningMess' ).modal( 'show' );
        //         } else {
        //             if ( data.snBOMUpperList.length > 0 ) {
        //                 this.snBOMUpperList = data.snBOMUpperList;
        //                 this.bomPartRevExits = true;
        //                 angular.element( '#bomPartRevisionModal' ).modal( 'show' );
        //             } else {
        //                 this.createConfig();
        //             }
        //         }
        //     } );
        // } else {
        this.createConfig();
        // }
    }

    createConfig(useTraceableBomConfirmed) {
        $log.info("createConfig");
        //Ask user to use traceable config BOM
        if (!useTraceableBomConfirmed) {
            if (this.tccData.useTraceBom === 'F' && this.snPwadmin.promptUserForBom === 'T') {
                angular.element('#warningMessYesNoUseTraceableBom').modal('show');
                this.warningMessage = this.vari[0].DO_YOU_WANT_TO_USE_BOM;
                return;
            }
        }
        let self = this;
        let params = angular.copy(this.tccData);
        if (this.bomPartRevExits) {
            params.partRevision = this.BOMPartRevRowSelectedData.ulPartRev;
            this.bomPartRevExits = false;
        } else {
            params.partRevision = this.configurationPartRev ? this.configurationPartRev : (this.snSetup ? this.snSetup.substPartRev : 'N/A');
        }
        params.skipOperationCodeValidation = this.skipOperationCodeValidation ? this.skipOperationCodeValidation : false;
        params.skipBomUpperLevelValidation = this.skipBomUpperLevelValidation ? this.skipBomUpperLevelValidation : false;
        params.onlyCreateSNUpper = this.onlyCreateSNUpper ? this.onlyCreateSNUpper : false;
        params.loginId = this.userData.loginId;
        params.businessUnit = this.userData.businessUnit;
        this.traceableResultService.createTc(params).then((data) => {
            self.failedSerialList = [];
            if (data.message) {
                if (data.message == "INVALID_OPERATION_CODE") {
                    if (self.snSetup.operationValidate === 'V' || self.snSetup.operationValidate === 'N') {
                        self.validationWarningMessage = self.vari[0].WARNING_ENTER_VALID_OPERATION_CODE;
                        self.tccData.operationCode = "";
                        self.operationCodeField = true;
                        angular.element('#validationWarningMess').modal('show');
                    }
                    if (self.snSetup.operationValidate === 'L') {
                        self.validationWarningMessage = self.vari[0].SOFT_OPERATION_CODE_YES_NO;
                        self.operationCodeField = true;
                        angular.element('#validationWarningMessYesNo').modal('show');
                    }
                } else if (data.message == "NO_TRACEABLE_BOM_FOR_PN") {
                    self.validationWarningMessage = self.vari[0].NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    self.NO_TRACEABLE_BOM_FOR_PN = true;
                    angular.element('#validationWarningMessYesNo').modal('show');
                } else if (data.message == "INVALID_SERIAL_NUM") {
                    self.failedSerialList = data.invalidSerialList;
                    let serial = null;
                    if (self.failedSerialList.length > 0) {
                        serial = self.failedSerialList[0]; //Always display error for first failed serial in list
                    }
                    if (self.snSetup.cnfgUSnValidate === 'V') {
                        self.validationWarningMessage = self.vari[0].PREVENT_INVALID_SERIAL_NUM;
                        self.serialNumberValidationFailed = true;
                        self.validationWarningMessage = self.validationWarningMessage.replace("%1%", self.tccData.partNumber);
                        self.validationWarningMessage = self.validationWarningMessage.replace("%2%", serial);
                        angular.element('#validationWarningMess').modal('show');
                    }
                    if (self.snSetup.cnfgUSnValidate === 'L') {
                        self.validationWarningMessage = self.vari[0].WARN_INVALID_SERIAL_NUM;
                        self.serialNumberValidationFailed = true;
                        self.validationWarningMessage = self.validationWarningMessage.replace("%1%", self.tccData.partNumber);
                        self.validationWarningMessage = self.validationWarningMessage.replace("%2%", serial);
                        angular.element('#validationWarningMessYesNo').modal('show');
                    }
                } else {
                    self.messageDialogBoxService.show(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                // angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
                for (let responseRows in data.receiverSerialNumberList) {
                    for (let rows in self.domain.RITraceableResultData) {
                        if (self.domain.RITraceableResultData[rows].beginningSn == data.receiverSerialNumberList[responseRows].beginningSn &&
                            self.domain.RITraceableResultData[rows].lotCode == data.receiverSerialNumberList[responseRows].lotCode &&
                            self.domain.RITraceableResultData[rows].heatCode == data.receiverSerialNumberList[responseRows].heatCode &&
                            self.domain.RITraceableResultData[rows].dateCode == data.receiverSerialNumberList[responseRows].dateCode &&
                            self.domain.RITraceableResultData[rows].traceCode == data.receiverSerialNumberList[responseRows].traceCode) {
                            self.domain.RITraceableResultData[rows].configCreated = data.receiverSerialNumberList[responseRows].configCreated;
                        }
                    }
                }
                self.canCreateConfig = self.canCreateConfiguration(getGridInstance(self.RITraceableResultGridContainer).getSelectedRowsData());
            }
        });
    }

    cancelPartRevSelect() {
        angular.element('#bomPartRevisionModal').modal('hide');
        angular.element('#sfeSnCreateConfigModal').modal('hide');
    }

    partRevFromModal() {
        this.createConfig(true);
    }

    warningResponse() {
        if (this.operationCodeField) {
            if (this.snSetup.operationValidate === 'L') {
                angular.element('#validationWarningMessYesNo').on('hidden.bs.modal', (e) => {
                    $('#operationCode').focus();
                });
            } else {
                angular.element('#validationWarningMess').on('hidden.bs.modal', (e) => {
                    $('#operationCode').focus();
                });
            }
            this.tccData.operationCode = "";
            this.skipOperationCodeValidation = false;
            this.operationCodeField = false;
        }
        if (this.serialNumberValidationFailed) {
            //Auto select first row with invalid serial number
            let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if (this.failedSerialList.length > 0) {
                for (let i = 0; i < selectedRows.length; i++) {
                    if (selectedRows[i].beginningSn == this.failedSerialList[0]) {
                        dataGrid.selectRows(selectedRows[i], false);
                    }
                }
            }
            this.tccData.skipSerialPartValidation = false;
            this.serialNumberValidationFailed = false;
        }
        if (this.NO_TRACEABLE_BOM_FOR_PN) {
            angular.element('#validationWarningMessYesNo').modal('hide');
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = false;
        }
    }

    modalResponseYes() {
        if (this.operationCodeField) {
            angular.element('#validationWarningMessYesNo').on('hidden.bs.modal', (e) => {
                $('#operationCode').blur();
            });
            this.skipOperationCodeValidation = true;
            this.operationCodeField = false;
        }
        if (this.serialNumberValidationFailed) {
            if (this.failedSerialList.length > 0) {
                this.tccData.serialListToSkipValidation.push(this.failedSerialList[0]);
            }
            // this.tccData.skipSerialPartValidation = true;
            this.serialNumberValidationFailed = false;
            this.createConfig(true);
        }
        if (this.NO_TRACEABLE_BOM_FOR_PN) {
            angular.element('#validationWarningMessYesNo').modal('hide');
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = true;
            this.createConfig(true);
        }
    }

    getSnSetup() {
        let self = this;
        return this.dataService.getSnSetup().then(data => {
            $log.info('getSnSetup: ', data);
            let message = data.data.message;
            if (message) {
                self.messageDialogBoxService.show(self.getVariMessage(message), self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.snSetup = data.data.snSetup;
            }
        });
    }

    openOperationFind() {
        let opFindParams = {};
        opFindParams.appliesTo = [ "APPLIES_TO_ROUTING" ];
        angular.element('#OperationFind').modal('show');
        openOperationFindForm(this, opFindParams);
    }

    selectOperationFind(selectedRow) {
        angular.element('#OperationFind').modal('hide');
        if (selectedRow) {
            this.tccData.operationCode = selectedRow[0].operationCode;
        }
    }

    getEditorConfigForLotRes() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function (delta, oldDelta, source) {
                if (source == 'user') {
                    self.valueChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.fieldReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.modifiedRiIdentRec.riRecord.resultText',
            "readOnly": 'vm.fieldReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForScopeFai() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
        };
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.scopeMemoText',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    setScreenViewOnly() {
        this.fieldReadOnly = true;
        let uiView = this.getUILayoutView();
        super.setScreenViewOnly(uiView);
        this.inspectorsRemarksSettings.isViewOnly = true;
        this.faiScopeSettings.isViewOnly = true;
    }

    getSelectedMrbSerials() {
        let serials = [];
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        if (dataGrid) {
            let selectedSerials = dataGrid.getSelectedRowsData();
            for (let serial of selectedSerials) {
                if (serial.action == 'N' && !serial.riNcsn) {
                    serials.push(serial);
                }
            }
        }
        return serials;
    }

    allowGenerateNc() {
        return !this.fieldReadOnly && !this.domain.recordIsEdited && this.domain.riSetup.usingNcTrace === 'T'
            && this.domain.riIdentRec && this.domain.riIdentRec.riRecord && this.domain.riIdentRec.riRecord.qtyMrb > 0
            && this.getInspStatus() == 'S' && this.getSelectedMrbSerials().length > 0;
    }

    openUidForm() {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            if (!row.beginningSn) {
                return;
            }
        }
        rows = rows.map(row => angular.copy(row));
        for (let row of rows) {
            row.partNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
            row.serialNumber = row.beginningSn;
            row.dateUidConfirmed = row.dateConfirmed;
            row.whoUidConfirmed = row.whoConfirmed;
        }
        this.findFormLoaded.tipuidform = true;
        this.timeout(() => {
            openUidForm(this, rows, true, "RI", this.domain.modifiedRiIdentRec.riRecord.supplier, this.domain.modifiedRiIdentRec.riRecord.siteCode);
        }, 0);
    }

    uidFormGridClickOK() {
    }

    saveUidRow(row) {
        this.updateUidRows([ row ]);
    }

    updateUidRows(rows) {
        let serialMap = new Map();
        for (let row of this.domain.RITraceableResultData) {
            serialMap.set(row.beginningSn, row);
        }
        for (let row of rows) {
            let rowPart = {
                "storedUid":       row.storedUid,
                "rawUid":          row.rawUid,
                "concatenatedUid": row.concatenatedUid,
                "uidConfirmed":    row.uidConfirmed,
                "whoConfirmed":    row.whoUidConfirmed,
                "dateConfirmed":   row.dateUidConfirmed
            };
            let foundRow = serialMap.get(row.beginningSn);
            if (foundRow) {
                angular.merge(foundRow, rowPart);
            }
        }
        this.updateTransactList(this.domain.RITraceableResultData);
    }

    printLabel() {
        this.findFormLoaded.rilabelmodal = true;
        let serialList = this.domain.RITraceableResultData.map(entry => {
            return {
                "serialNumber": entry.beginningSn,
                "dispCode":     entry.action
            };
        });
        this.timeout(() => {
            openRiLabelModal(serialList);
        }, 0);
    }

    openLocationCodeFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "RI";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(selectedRows) {
        angular.element('#locationQuery').modal('hide');
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].locateCode) {
            this.domain.modifiedRiIdentRec.riRecord.locationAccept = selectedRows[0].locateCode;
            this.valueChanged();
        }
    }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsRIDrawer = {
            "connectWith": '#RIInspectResultTraceable .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.RIDrawerView.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRITraceResult(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#RIInspectResultTraceable .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRITraceResult(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsQualityView = {
            "connectWith": '#RIInspectResultTraceable .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.quantityView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRITraceResult(self);
                }
                this.updating = false;
            }
        };
        if (this.userData.isWebAdmin == false || !this.isFromRiUIConfig || this.riParametersDomain.recordIsEdited || (this.isFromRiUIConfig && this.riParametersDomain.isScreenReadOnly)) {
            this.sortableOptionsRIDrawer = {
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
            this.sortableOptionsQualityView = {
                "disabled": true,
            };
        }
    }

    updateRITraceResult(self) {
        console.log('updateRITraceResult');

        let uiLayout = this.getUILayoutView();
        let uiLayoutString = angular.toJson(uiLayout);
        self.riParametersDomain.traceableResultUILayout = uiLayoutString;
        self.riParametersDomain.traceableResultUILayoutChanged = true;
        self.riParametersDomain.recordIsEdited = true;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "riParametersDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
        updateGridColumns(this.RITraceableResultGridContainer, this.traceableResultService.getListGridColumns(this.vari[0], this.enableTraceFieldsToEdit(), this.domain.riSetup), this.timeout);
    }

    updateTraceablityDisabled() {
        let traceFromHost = this.isNullOrEmpty(lodash.get(this.domain, 'modifiedRiIdentRec.riRecord.traceFromHost', '')) ? '' : this.domain.modifiedRiIdentRec.riRecord.traceFromHost.split(',');
        return this.fieldReadOnly || this.domain.lockedByOther ||
            ((this.getInspStatus() != 'S') && !this.allowEditSerialNumberForClosedRecord() && ( !traceFromHost.find(item => item.trim() == "LOT") || this.domain.riIdentRec.traceByInventoryItemNumber != 'T'));
    }

    allowEditSerialNumberForClosedRecord() {
        return this.getInspStatus() == 'C' && this.domain.riPwAdmin.editClosedSerial == 'T';
    }
}

export default TraceableResultController;
