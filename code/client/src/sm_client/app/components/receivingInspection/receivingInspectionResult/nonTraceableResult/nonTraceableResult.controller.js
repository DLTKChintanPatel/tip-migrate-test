// LINT_TAG 237507E3E5211BCC9F4F334FAE2871C35FB6165A3BE4F6D8BF9EA156B4FC480F
'use strict';
import $log from 'hlog';
import RIResultController from '../RIResult.controller';
import GridController, { gridDoubleClick } from '../../../grid/grid.controller';
import * as dx from 'devextreme/dist/js/dx.all';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    updateGridColumns
} from '../../../grid/grid.controller';
import { openRiAuditTrailModal } from '../../receivingInspectionModals/RiAuditTrail/RiAuditTrail.controller';
import { openRIAssociatedSubTierSuppliersListingModal } from './../../receivingInspectionModals/riAssociatedSubTierSuppliersListing/riAssociatedSubTierSuppliersListing.controller';
import { openRiLabelModal } from '../../receivingInspectionModals/riLabel/riLabel.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import lodash from 'lodash';

class NonTraceableResultController extends RIResultController {
    constructor(nonTraceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, restService, $location, $timeout, receivingInspectionService, messageDialogBoxService, $compile, riParametersDomain, notificationService) {
        super("nonTraceableResultRI", nonTraceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, receivingInspectionService, notificationService);
        this.name = 'nonTraceableResultRI';
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.restService = restService;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.previousState = this.$state.previousState.name;
        this.$stateParams = $stateParams;
        this.nonTraceableResultService = nonTraceableResultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.canCreateConfig = false;
        this.RINonTraceableResultGridContainer = this.enums.RI_NON_TRACEABLE_RESULT_LIST_GRID_CONTAINER;
        this.RINonTraceableResultGenericName = this.enums.RI_NON_TRACEABLE_RESULT_LIST_GENERIC_NAME;
        let self = this;

        this.getSnSetup().then(() => {
            this.canCreateConfig = this.canCreateConfiguration();
        });

        if (this.$state.current.name.includes('uiconfiguration')) {
            this.isFromRiUIConfig = true;
            this.domain.clear();
            this.riParametersDomain = riParametersDomain;
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            this.setLanguageFromUiConfiguration();
        }
        this.getRIResultAttachmentSettings();
        // this.quantities = {};
        // this.previousQuantity = {};
        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', () => {
            // if (this.isTraceControlled()) {
            //     this.$state.go('app.receivinginspection.traceableresult');
            // }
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
            });
        } else {
            this.loadGridData();
        }
        this.loadUILayout();
    }

    cancelChanges() {

    }

    loadGridData() {
        this.domain.RINonTraceableResultData = this.domain.modifiedRiIdentRec ? (this.domain.modifiedRiIdentRec.linkedNcRecords ? this.domain.modifiedRiIdentRec.linkedNcRecords : []) : [];
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.RINonTraceableResultData,
            "paginate": false
        });
        this.RINonTraceableResultGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.RINonTraceableResultGridContainer);
        dataGrid.selectRows(this.domain.currentRINonTraceableResultRecord, false);
    }

    updateGrid() {
        // Do nothing here
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.nonTraceableResultService.getListGridColumns(this.vari[0]);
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
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.RINonTraceableResultGridContainer);

            if (this.domain.RINonTraceableResultData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentRINonTraceableResultRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.receivingInspectionNonTraceableResultRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.receivingInspectionNonTraceableResultRowData) {
                        this.domain.currentRINonTraceableResultRecord = self.receivingInspectionNonTraceableResultRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRINonTraceableResultResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentRINonTraceableResultResults = items;
                            if (!self.domain.firstRINonTraceableResultLoad) {
                                self.domain.currentRINonTraceableResultIndex = 0;
                                self.setRecord(self.domain.currentRINonTraceableResultResults[self.domain.currentRINonTraceableResultIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstRINonTraceableResultLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.RINonTraceableResultGridContainer, self.RINonTraceableResultGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.RINonTraceableResultGridContainer, self.RINonTraceableResultGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    let rowData = e.data;
                    if (rowData && rowData.ncsn) {
                        this.$state.go("app.nonconformance.ncidentification", { "ncsn": rowData.ncsn, "stateToReturn": this.$state.current.name  });
                    }
                } else {
                    this.domain.currentRINonTraceableResultRecord = e.data;
                    this.domain.currentRINonTraceableResultIndex = this.domain.RINonTraceableResultData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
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
                    // col.editCellTemplate = (cellElement, options) => {
                    //     $('<div>')
                    //         .appendTo(cellElement)
                    //         .dxTextBox({
                    //             "value":     options.data.ncnumber,
                    //             "inputAttr": {
                    //                 'style': "text-transform: uppercase"
                    //             },
                    //             "onValueChanged": (e) => {
                    //                 options.setValue(e.value ? e.value.toUpperCase() : '');
                    //             }
                    //         });
                    //     if (options.data.ncnumber) {
                    //         let template = "";
                    //         template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                    //         style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.navigateToLinkedDocument(${options.rowIndex})">`;
                    //         template += `</i>`;
                    //         cellElement.append(self.$compile(template)(self.scope));
                    //     }
                    // };
                }
            });
        };

        return gridConfig;
    }

    navigateToLinkedDocument(rowIndex) {
        let row = this.getFilteredCaLinkedDocumentData()[rowIndex];
        if (row.ncnumber) {
            let ncsn = this.getSnFromNumber(row.ncnumber);
            if (ncsn) {
                this.$state.go('app.nonconformance.ncidentification', { "ncsn": ncsn, "stateToReturn": this.$state.current.name });
            }
        }
    }

    getFilteredCaLinkedDocumentData() {
        let dataGrid = getGridInstance(this.RINonTraceableResultGridContainer);
        if (dataGrid) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = DevExpress.data.query(this.domain.RINonTraceableResultData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getUILayoutView() {
        return [ this.RIDrawerView, this.inspectedQuantityView, this.quantityView, this.criticalView ];
    }

    getAllAttachmentBarSettings() {
        let attachmentSettingsArray = [ this.inspectorsRemarksSettings, this.faiScopeSettings ];
        if (this.inspectedQuantityView) {
            this.inspectedQuantityView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        }
        if (this.quantityView) {
            this.quantityView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        }
        if (this.criticalView) {
            this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        }
        return attachmentSettingsArray.filter(settings => settings);
    }

    clearQuantities() {
        this.loading = true;

        this.domain.modifiedRiIdentRec.riRecord.qtyAccepted = this.domain.modifiedRiIdentRec.riRecord.qtyAccepted ? this.domain.modifiedRiIdentRec.riRecord.qtyAccepted : 0;
        this.domain.modifiedRiIdentRec.riRecord.qtyRejected = this.domain.modifiedRiIdentRec.riRecord.qtyRejected ? this.domain.modifiedRiIdentRec.riRecord.qtyRejected : 0;
        this.domain.modifiedRiIdentRec.riRecord.qtyMrb = this.domain.modifiedRiIdentRec.riRecord.qtyMrb ? this.domain.modifiedRiIdentRec.riRecord.qtyMrb : 0;
        this.domain.modifiedRiIdentRec.riRecord.qtyScrap = this.domain.modifiedRiIdentRec.riRecord.qtyScrap ? this.domain.modifiedRiIdentRec.riRecord.qtyScrap : 0;
        this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed = this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed ? this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed : 0;
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.domain.modifiedRiIdentRec.riRecord.qtyOpen ? this.domain.modifiedRiIdentRec.riRecord.qtyOpen : 0;
        this.quantities.qtyAcceptedChanged = 0;
        this.quantities.qtyRejectedChanged = 0;
        this.quantities.qtyMrbChanged = 0;
        this.quantities.qtyScrapChanged = 0;
        this.quantities.qtyDestroyedChanged = 0;
        this.quantities.qtyOpenChanged = 0;
        this.quantities.qtyAcceptedNew = this.domain.modifiedRiIdentRec.riRecord.qtyAccepted;
        this.quantities.qtyRejectedNew = this.domain.modifiedRiIdentRec.riRecord.qtyRejected;
        this.quantities.qtyMrbNew = this.domain.modifiedRiIdentRec.riRecord.qtyMrb;
        this.quantities.qtyScrapNew = this.domain.modifiedRiIdentRec.riRecord.qtyScrap;
        this.quantities.qtyDestroyedNew = this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed;
        this.quantities.qtyOpenNew = this.domain.modifiedRiIdentRec.riRecord.qtyOpen;

        this.previousQuantity.qtyAcceptedChanged = 0;
        this.previousQuantity.qtyRejectedChanged = 0;
        this.previousQuantity.qtyMrbChanged = 0;
        this.previousQuantity.qtyScrapChanged = 0;
        this.previousQuantity.qtyDestroyedChanged = 0;

        this.loading = false;
    }

    defaultUiFields() {
        this.RIDrawerView = [];
        this.inspectedQuantityView = [ {
            "id":             "lotQty",
            "elementType":    "number",
            "displayLabelID": "INSPECTED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
            "bindValue":      "lotQty",
            "helpdoc_key":    "INSPECTED"
        },
        ];
        this.quantityView = [ {
            "id":             "qtyOpen",
            "elementType":    "number",
            "displayLabelID": "OPEN",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
            "bindValue":      "qtyOpen",
            "helpdoc_key":    "QUANTITY_OPEN_GLOBAL"
        },
        {
            "id":             "qtyOpenChanged",
            "elementType":    "number",
            "displayLabelID": "OPEN_QUANTITY_CHANGED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyOpenChanged",
            "defaultValue":   0,
            "helpdoc_key":    "CHANGED_OPEN_QTY"
        },
        {
            "id":             "qtyOpenNew",
            "elementType":    "number",
            "displayLabelID": "OPEN_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyOpenNew",
            "defaultValue":   0,
            "helpdoc_key":    "NEW_OPEN_QTY"
        },
        {
            "id":             "qtyAccepted",
            "elementType":    "number",
            "displayLabelID": "ACCEPTED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
            "bindValue":      "qtyAccepted",
            "helpdoc_key":    "QUANTITY_ACCEPTED"
        },
        {
            "id":              "qtyAcceptedChanged",
            "elementType":     "number",
            "displayLabelID":  "ACCEPTED_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || (this.getInspStatus() === 'C' && this.domain.riPwAdmin.editClosedQty != 'T') || this.quantityDisabled(),
            "dataSourceName":  "quantities",
            "bindValue":       "qtyAcceptedChanged",
            "ngBlurEventName": "updateNewAcceptedQuantity",
            "defaultValue":    0,
            "helpdoc_key":     "CHANGED_OPEN_QTY"
        },
        {
            "id":             "qtyAcceptedNew",
            "elementType":    "number",
            "displayLabelID": "ACCEPTED_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyAcceptedNew",
            "defaultValue":   0,
            "helpdoc_key":    "NEW_ACCEPTED_QTY"
        },
        {
            "id":             "qtyRejected",
            "elementType":    "number",
            "displayLabelID": "RTV",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
            "bindValue":      "qtyRejected",
            "helpdoc_key":    "QUANTITY_RTV"
        },
        {
            "id":              "qtyRejectedChanged",
            "elementType":     "number",
            "displayLabelID":  "RTV_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || this.domain.riPwAdmin.allowRtv != 'T' || (this.getInspStatus() === 'C' && this.domain.riPwAdmin.editClosedQty != 'T') || this.quantityDisabled(),
            "dataSourceName":  "quantities",
            "bindValue":       "qtyRejectedChanged",
            "ngBlurEventName": "updateNewRejectedQuantity",
            "defaultValue":    0,
            "helpdoc_key":     "CHANGED_RTV_QTY"
        },
        {
            "id":             "qtyRejectedNew",
            "elementType":    "number",
            "displayLabelID": "RTV_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyRejectedNew",
            "defaultValue":   0,
            "helpdoc_key":    "NEW_RTV_QTY"
        },
        {
            "id":             "qtyMrb",
            "elementType":    "number",
            "displayLabelID": "NCR",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
            "bindValue":      "qtyMrb",
            "helpdoc_key":    "QUANTITY_NCR"
        },
        {
            "id":              "qtyMrbChanged",
            "elementType":     "number",
            "displayLabelID":  "NCR_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || this.domain.riPwAdmin.allowNcr != 'T' || (this.getInspStatus() === 'C' && this.domain.riPwAdmin.editClosedQty != 'T') || this.quantityDisabled(),
            "dataSourceName":  "quantities",
            "bindValue":       "qtyMrbChanged",
            "ngBlurEventName": "updateNewMrbQuantity",
            "defaultValue":    0,
            "helpdoc_key":     "CHANGED_NCR_QTY"
        },
        {
            "id":             "qtyMrbNew",
            "elementType":    "number",
            "displayLabelID": "NCR_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyMrbNew",
            "defaultValue":   0,
            "helpdoc_key":    "NEW_NCR_QTY"
        },
        {
            "id":             "qtyScrap",
            "elementType":    "number",
            "displayLabelID": "SCRAPPED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
            "bindValue":      "qtyScrap",
            "helpdoc_key":    "QUANTITY_SCRAPPED"
        },
        {
            "id":              "qtyScrapChanged",
            "elementType":     "number",
            "displayLabelID":  "SCRAPPED_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || this.domain.riPwAdmin.allowScrap != 'T' || (this.getInspStatus() === 'C' && this.domain.riPwAdmin.editClosedQty != 'T') || this.quantityDisabled(),
            "dataSourceName":  "quantities",
            "bindValue":       "qtyScrapChanged",
            "ngBlurEventName": "updateNewScrapQuantity",
            "defaultValue":    0,
            "helpdoc_key":     "CHANGED_SCRAPPED_QTY"
        },
        {
            "id":             "qtyScrapNew",
            "elementType":    "number",
            "displayLabelID": "SCRAPPED_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyScrapNew",
            "defaultValue":   0,
            "helpdoc_key":    "NEW_SCRAPPED_QTY"
        },
        {
            "id":             "qtyDestroyed",
            "elementType":    "number",
            "displayLabelID": "DESTROYED_IN_TEST",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
            "bindValue":      "qtyDestroyed",
            "helpdoc_key":    "QUANTITY_DESTROYED"
        },
        {
            "id":              "qtyDestroyedChanged",
            "elementType":     "number",
            "displayLabelID":  "DESTROYED_IN_TEST_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || this.domain.riPwAdmin.allowDestroy != 'T' || (this.getInspStatus() === 'C' && this.domain.riPwAdmin.editClosedQty != 'T') || this.quantityDisabled(),
            "dataSourceName":  "quantities",
            "bindValue":       "qtyDestroyedChanged",
            "ngBlurEventName": "updateNewDestroyedQuantity",
            "defaultValue":    0,
            "helpdoc_key":     "CHANGED_DESTROYED_QTY"
        },
        {
            "id":             "qtyDestroyedNew",
            "elementType":    "number",
            "displayLabelID": "DESTROYED_IN_TEST_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyDestroyedNew",
            "defaultValue":   0,
            "helpdoc_key":    "NEW_DESTROYED_QTY"
        },
        {
            "id":             "qtyStocked",
            "elementType":    "number",
            "displayLabelID": "STOCKED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
            "bindValue":      "qtyStocked",
            "defaultValue":   0,
            "helpdoc_key":    "QUANTITY_STOCKED"
        },
        ];
        this.criticalView = [ {
            "id":                "dateInsp",
            "elementType":       "date",
            "displayLabelID":    "DATE_INSP_STARTED",
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly || this.domain.riSetup.alwDtEntOnLot != 'T',
            "dataSourceName":    "domain.modifiedRiIdentRec.riRecord",
            "bindValue":         "dateInsp",
            "ngChangeEventName": "valueChanged",
            "helpdoc_key":       "DATE_STARTED"
        }, {
            "id":                "dateCompleted",
            "elementType":       "input",
            "displayLabelID":    "DATE_INSP_COMPLETE",
            "isVisible":         true,
            "isReadOnly":        true,
            "dataSourceName":    "domain.modifiedRiIdentRec.riRecord",
            "bindValue":         "dateCompleted",
            "ngChangeEventName": "valueChanged",
            "helpdoc_key":       "DATE_COMPLETED"
        }, {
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
            "helpdoc_key":             "INSPECTED_BY"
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
            "helpdoc_key":       "COUNTRY_OF_ORIGIN"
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
            "helpodc_key":       "COUNTRY_OF_MELT"
        }, {
            "id":                "additionalChanges",
            "elementType":       "input",
            "displayLabelID":    "ADDITIONAL_CHANGES",
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly,
            "dataSourceName":    "domain.modifiedRiIdentRec.riRecord",
            "bindValue":         "additionalChanges",
            "ngChangeEventName": "valueChanged",
            "helpdoc_key":       "ADDITIONAL_CHANGES"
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
            [ ...this.inspectedQuantityView, ...this.quantityView, ...this.criticalView ].forEach(element => {
                if (element) {
                    element.localizationServiceName = "riParametersDomain.localizationService";
                    element.labelEditEnabled = this.userData.isWebAdmin && !this.riParametersDomain.recordIsEdited;
                }
            });
            if (this.riParametersDomain.isScreenReadOnly) {
                this.disableValidationIcons(this.inspectedQuantityView);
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

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "riParametersDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }

        updateGridColumns(this.RINonTraceableResultGridContainer, this.nonTraceableResultService.getListGridColumns(this.vari[0]), this.timeout);
    }

    // change events for quantity view

    updateNewAcceptedQuantity() {
        if (document.getElementById('qtyAcceptedChanged').readOnly == false) {
            this.updateNewQuantity('qtyAccepted', 'qtyAcceptedChanged', 'qtyAcceptedNew');
        }
    }

    updateNewRejectedQuantity() {
        if (document.getElementById('qtyRejectedChanged').readOnly == false) {
            this.updateNewQuantity('qtyRejected', 'qtyRejectedChanged', 'qtyRejectedNew');
        }
    }

    updateNewMrbQuantity() {
        if (document.getElementById('qtyMrbChanged').readOnly == false) {
            this.updateNewQuantity('qtyMrb', 'qtyMrbChanged', 'qtyMrbNew');
        }
    }

    updateNewScrapQuantity() {
        if (document.getElementById('qtyScrapChanged').readOnly == false) {
            this.updateNewQuantity('qtyScrap', 'qtyScrapChanged', 'qtyScrapNew');
        }
    }

    updateNewDestroyedQuantity() {
        if (document.getElementById('qtyDestroyedChanged').readOnly == false) {
            this.updateNewQuantity('qtyDestroyed', 'qtyDestroyedChanged', 'qtyDestroyedNew');
        }
    }

    getMrbSerials() {
        return [];
    }

    getSelectedMrbSerials() {
        return [];
    }

    updateNewQuantity(current, change, newQty) {
        if (this.warningModalOpened) {
            return;
        }
        if ((this.domain.modifiedRiIdentRec.riRecord[current] + this.quantities[change]) < 0) {
            this.warningModalOpened = true;
            this.showWarningMessages("NEW_LESS_THEN_ZERO").then(() => {
                this.warningModalOpened = false;
            });
            this.quantities[change] = this.previousQuantity[change];
        } else if (current === 'qtyAccepted' && (parseFloat(this.domain.modifiedRiIdentRec.riRecord[current]) + parseFloat(this.quantities[change])) < this.domain.modifiedRiIdentRec.riRecord.qtyStocked) {
            this.warningModalOpened = true;
            this.showWarningMessages("QUNATITY_ACCEPTED_MUST_BE_GREATER_THEN_OR_EQUAL_TO_STOCKED_QUANTITIES").then(() => {
                this.warningModalOpened = false;
            });
            this.quantities[change] = this.previousQuantity[change];
        } else if (this.currentSetQuantity() <= this.domain.modifiedRiIdentRec.riRecord.qtyOpen) {
            this.quantities[newQty] = parseFloat(this.quantities[change]) + parseFloat(this.domain.modifiedRiIdentRec.riRecord[current]);
            this.previousQuantity[change] = parseFloat(this.quantities[change]);
        } else {
            this.warningModalOpened = true;
            this.showWarningMessages("NEW_GREATER_THAN_OPEN").then(() => {
                this.warningModalOpened = false;
            });
            this.quantities[change] = this.previousQuantity[change];
        }
        this.calculateOpenQuantity();
        this.domain.setFlagChange(true);
    }

    currentSetQuantity() {
        return (parseFloat(this.quantities.qtyAcceptedChanged)
            + parseFloat(this.quantities.qtyRejectedChanged)
            + parseFloat(this.quantities.qtyMrbChanged)
            + parseFloat(this.quantities.qtyScrapChanged)
            + parseFloat(this.quantities.qtyDestroyedChanged));
    }

    calculateOpenQuantity() {
        let totRem = this.currentSetQuantity();
        this.quantities.qtyOpenNew = parseFloat(this.domain.modifiedRiIdentRec.riRecord.qtyOpen) - totRem;
        this.quantities.qtyOpenChanged = this.quantities.qtyOpenNew - parseFloat(this.domain.modifiedRiIdentRec.riRecord.qtyOpen);
    }

    acceptAllOpenComplete() {
        this.quantities.qtyAcceptedNew += this.quantities.qtyOpenNew;
        this.quantities.qtyAcceptedChanged += this.quantities.qtyOpenNew;
        this.quantities.qtyOpenNew = 0;
        this.applyAndComplete();
    }

    applyAndComplete() {
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.quantities.qtyOpenNew;
        if (this.quantities.qtyAcceptedChanged) {
            this.domain.modifiedRiIdentRec.riRecord.qtyAccepted = this.quantities.qtyAcceptedNew;
        }
        if (this.quantities.qtyRejectedChanged) {
            this.domain.modifiedRiIdentRec.riRecord.qtyRejected = this.quantities.qtyRejectedNew;
        }
        if (this.quantities.qtyMrbChanged) {
            this.domain.modifiedRiIdentRec.riRecord.qtyMrb = this.quantities.qtyMrbNew;
        }
        if (this.quantities.qtyScrapChanged) {
            this.domain.modifiedRiIdentRec.riRecord.qtyScrap = this.quantities.qtyScrapNew;
        }
        if (this.quantities.qtyDestroyedChanged) {
            this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed = this.quantities.qtyDestroyedNew;
        }
        this.inspectionComplete();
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

    openRIAssociatedSubTierModal() {
        let prevAssociatedSubtiersRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "riRecordPk":   this.domain.currentSelectedRI.riRecordPk
        };
        this.dataService.getAssociatedSupplierSubtiersList(prevAssociatedSubtiersRequestDTO)
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.riAssociatedSubTierSuppliersGridData = data.data.subtiers ? data.data.subtiers : [];
                    this.domain.associatedSubtiersIndices = [];
                    for (var i = 0; i < this.domain.riAssociatedSubTierSuppliersGridData.length; i++) {
                        this.domain.associatedSubtiersIndices.push(i);
                        this.domain.riAssociatedSubTierSuppliersGridData[i].associatedToReceipt = true;
                        this.domain.riAssociatedSubTierSuppliersGridData[i].supplierNumber = this.domain.riAssociatedSubTierSuppliersGridData[i].subTierNumber;
                        this.domain.riAssociatedSubTierSuppliersGridData[i].supplierName = this.domain.riAssociatedSubTierSuppliersGridData[i].subTierName;
                    }
                }
                this.findFormLoaded.riassociatedsubtiersupplierslistingmodal = true;
                this.timeout(() => {
                    openRIAssociatedSubTierSuppliersListingModal();
                }, 0);
            });
    }

    RIAssocaitedSubTierSuppliersCLickOk() {
        this.validateAssociatedSubTierSuppliers().then(response => {
            if (response) {
                let riSubTierAssociations = [];
                var i = 0;
                for (; i < this.domain.currentSelectedAssociatedSubTierSuppliers.length; i++) {
                    let associatedSubTier = {};
                    let index = riSubTierAssociations.findIndex(row => row.subTierNumber === this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierNumber);
                    if (index != -1) {
                        continue;
                    }
                    associatedSubTier.riRecordPk = this.domain.currentSelectedRI.riRecordPk;
                    associatedSubTier.businessUnit = this.userData.businessUnit;
                    associatedSubTier.subTierName = this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierName;
                    associatedSubTier.subTierNumber = this.domain.currentSelectedAssociatedSubTierSuppliers[i].supplierNumber;
                    riSubTierAssociations.push(associatedSubTier);
                }
                let params = {
                    "riRecordPk":            this.domain.currentSelectedRI.riRecordPk,
                    "riSubTierAssociations": riSubTierAssociations,
                    "businessUnit":          this.userData.businessUnit
                };
                this.nonTraceableResultService.saveRiSubTierAssociation(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            }
        });
    }

    RIAssociatedSubTierSuppliersClickCancel() {

    }

    disableAddToSupplier() {
        return (this.domain.currentSelectedRI.inspStatus == "C" && this.domain.riPwAdmin.editClosedInsp == 'F');
    }

    allowGenerateNc() {
        return !this.fieldReadOnly && !this.domain.recordIsEdited && this.domain.riSetup.usingNcTrace === 'T'
            && this.domain.riIdentRec && this.domain.riIdentRec.riRecord && this.domain.riIdentRec.riRecord.qtyMrb > 0
            && this.getInspStatus() == 'S';
    }

    quantityDisabled() {
        return (this.domain.currentSelectedRI.inspStatus == "C" && this.domain.riPwAdmin.editClosedQty == 'F');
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
        editorConfig.height = 400;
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

    printLabel() {
        this.findFormLoaded.rilabelmodal = true;
        this.timeout(() => {
            openRiLabelModal();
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
            "connectWith": '#RINonTraceableResultParentId .tipitem',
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
                    self.updateRINonTraceResult(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#RINonTraceableResultParentId .tipitem',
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
                    self.updateRINonTraceResult(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsInspQualityView = {
            "connectWith": '#RINonTraceableResultParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.inspectedQuantityView.map(function (i) {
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
                    self.updateRINonTraceResult(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsQualityView = {
            "connectWith": '#RINonTraceableResultParentId .tipitem',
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
                    self.updateRINonTraceResult(self);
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
            this.sortableOptionsInspQualityView = {
                "disabled": true,
            };
            this.sortableOptionsQualityView = {
                "disabled": true,
            };
        }
    }

    updateRINonTraceResult(self) {
        console.log('updateRiIdentifciation');

        let uiLayout = this.getUILayoutView();
        let uiLayoutString = angular.toJson(uiLayout);
        self.riParametersDomain.nontraceableResultUILayout = uiLayoutString;
        self.riParametersDomain.nontraceableResultUILayoutChanged = true;
        self.riParametersDomain.recordIsEdited = true;
    }

    clickConfiguration() {
        let params = {
            "receiverNumber": this.domain.modifiedRiIdentRec.riRecord.receiverNum,
            "businessUnit":   this.userData.businessUnit,
        };
        return this.nonTraceableResultService.getConfigurationForNonTraceableRI( params ).then( data =>{
            if ( data.message ) {
                if ( data.message == "NO_RECORD_FOUND" ) {
                    this.createTc();
                } else {
                    this.warningMessage = data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                }
            } else {
                if ( data.snUpperLevel) {
                    let params = {
                        "receiverNumber": this.domain.modifiedRiIdentRec.riRecord.receiverNum,
                        "snSetup":        this.snSetup,
                        "snPwadmin":      this.snPwadmin,
                        "accessType":     "E"
                    };
                    if ( this.previousState.indexOf( 'shopfloorexecution' ) !== -1 ) {
                        this.$state.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail', params );
                    } else {
                        this.$state.go( 'app.traceableconfiguration.tcdetail', params );
                    }
                } else {
                    this.createTc();
                }
            }
        } );
    }

    createTc() {
        this.tccTopView = this.nonTraceableResultService.getTccTop();
        this.tccMiddleView = this.nonTraceableResultService.getTccMiddle(this.snSetup.activateTraceItemConfig != 'T');
        this.tccBottomView = this.nonTraceableResultService.getTccBottom();
        let combinedArrayOfAllSection = [ this.tccTopView, this.tccMiddleView, this.tccBottomView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
        this.startCreateConfig();
        this.assignViewDataSourcesTc(this.tccTopView, this.tccMiddleView, this.tccBottomView);
        angular.element('#sfeSnCreateConfigModal').modal('show');
    }

    assignViewDataSourcesTc(tccTopView, tccMiddleView, tccBottomView) {
        this.assignUILayoutDataSources(tccTopView);
        this.assignUILayoutDataSources(tccMiddleView);
        this.assignUILayoutDataSources(tccBottomView);
    }

    startCreateConfig() {
        this.tccData = {};
        this.tccData.workOrder = this.domain.modifiedRiIdentRec.riRecord.workOrder ? this.domain.modifiedRiIdentRec.riRecord.workOrder : (this.snSetup ? this.snSetup.substWorkOrder : 'N/A');
        this.tccData.partNumber = this.domain.modifiedRiIdentRec.riRecord.partNumber;
        this.tccData.partRevision = this.domain.modifiedRiIdentRec.riRecord.partRevision ? this.domain.modifiedRiIdentRec.riRecord.partRevision : this.snSetup ? this.snSetup.substPartRev : 'N/A';
        this.tccData.quantity = this.domain.modifiedRiIdentRec.riRecord.lotQty ? this.domain.modifiedRiIdentRec.riRecord.lotQty : 1;
        this.tccData.lotCode = '';
        this.tccData.dateCode = '';
        this.tccData.heatCode = '';
        this.tccData.traceCode = '';
        this.lookUpUIElementById.tccOperationCode.isRequired = this.snSetup && this.snSetup.operationValidate == 'V' ? true : false;
        this.tccData.receiverNum = this.domain.modifiedRiIdentRec.riRecord.receiverNum;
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

    validateData() {
        if (!this.tccData.partNumber || !this.tccData.workOrder) {
            let warningMessage = this.getVariMessage('PLEASE_ENTER_A_WORK_ORDER_AND_PART_NUMBER_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (!this.tccData.operationCode) {
            let warningMessage = this.getVariMessage('PLEASE_ENTER_AN_OPERATION_CODE_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                this.timeout(() => {
                    $('#tccOperationCode').focus();
                }, 100);
            });
            return false;
        }
        return true;
    }

    retrivePartRev() {
        if (!this.validateData()) {
            return;
        }
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );

        let params = {
            "loginId":      this.userData.loginId,
            "workOrder":    this.domain.modifiedRiIdentRec.riRecord.workOrder,
            "partNumber":   this.domain.modifiedRiIdentRec.riRecord.partNumber,
            "businessUnit": this.userData.businessUnit,
            "partRevision": this.domain.modifiedRiIdentRec.riRecord.partRevision
        };
        return this.nonTraceableResultService.getConfigurationPartRev(params).then(data => {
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
        this.nonTraceableResultService.createTc(params).then((data) => {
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
                } else {
                    self.messageDialogBoxService.show(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                // angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
                for (let responseRows in data.receiverSerialNumberList) {
                    for (let rows in self.domain.RITraceableResultData) {
                        if (self.domain.RITraceableResultData[rows].beginningSn === data.receiverSerialNumberList[responseRows].beginningSn) {
                            self.domain.RITraceableResultData[rows].configCreated = data.receiverSerialNumberList[responseRows].configCreated;
                        }
                    }
                }
                self.canCreateConfig = self.canCreateConfiguration();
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

    canCreateConfiguration() {
        let canCreate = false;
        if (!(this.domain.riPwAdmin && this.domain.riSetup && this.snSetup)) {
            return false;
        }
        canCreate = (this.domain.riPwAdmin.allowConfigUpdate === 'T' && this.domain.riSetup.enableConfigUpdate == 'T') ? true : false;
        return canCreate ;
    }

    openOperationFind () {
        let opFindParams = {};
        opFindParams.appliesTo = [ "APPLIES_TO_ROUTING" ];
        angular.element( '#OperationFind' ).modal( 'show' );
        openOperationFindForm ( this, opFindParams );
    }

    selectOperationFind ( selectedRow ) {
        angular.element( '#OperationFind' ).modal( 'hide' );
        if ( selectedRow ) {
            this.tccData.operationCode = selectedRow[0].operationCode;
        }
    }
}

export default NonTraceableResultController;
