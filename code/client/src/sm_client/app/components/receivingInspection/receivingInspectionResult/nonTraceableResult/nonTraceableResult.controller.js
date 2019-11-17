// LINT_TAG 46D0169825CD636C5F98270A214DA1FE71B814203683B924016DE1305F195261
'use strict';
import $log from 'hlog';
import RIResultController from '../RIResult.controller';
import GridController, { gridDoubleClick } from '../../../grid/grid.controller';
import * as dx from 'DevExpress';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';
import { openRiAuditTrailModal } from '../../receivingInspectionModals/RiAuditTrail/RiAuditTrail.controller';
import { openRIAssociatedSubTierSuppliersListingModal } from './../../receivingInspectionModals/riAssociatedSubTierSuppliersListing/riAssociatedSubTierSuppliersListing.controller';
import lodash from 'lodash';

class NonTraceableResultController extends RIResultController {
    constructor(nonTraceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService, $compile, notificationService) {
        super("nonTraceableResultRI", nonTraceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, receivingInspectionService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.$stateParams = $stateParams;
        this.nonTraceableResultService = nonTraceableResultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.RINonTraceableResultGridContainer = this.enums.RI_NON_TRACEABLE_RESULT_LIST_GRID_CONTAINER;
        this.RINonTraceableResultGenericName = this.enums.RI_NON_TRACEABLE_RESULT_LIST_GENERIC_NAME;
        let self = this;

        this.getAttachmentSettings();
        // this.quantities = {};
        // this.previousQuantity = {};
        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', () => {
            if (this.isTraceControlled()) {
                this.$state.go('app.receivinginspection.traceableresult');
            }
        });
        if (this.$stateParams && this.$stateParams.ncsn > 0 && this.$state.previousState.name.includes("app.nonconformance")) {
            this.initializeRiIdentificationFields().then(() =>{
                this.loadGridData(this);
                this.loadData();
            });
        } else {
            this.loadGridData();
        }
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
            if (gridDoubleClick(e)) {
                let rowData = e.data;
                if (rowData && rowData.ncsn) {
                    this.$state.go("app.nonconformance.ncidentification", { "ncsn": rowData.ncsn });
                }
            } else {
                this.domain.currentRINonTraceableResultRecord = e.data;
                this.domain.currentRINonTraceableResultIndex = this.domain.RINonTraceableResultData.indexOf(e.data);
                this.changeSelectedRow();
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

    getFilteredCaLinkedDocumentData () {
        let dataGrid = getGridInstance(this.RINonTraceableResultGridContainer);
        if ( dataGrid ) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = dx.data.query(this.domain.RINonTraceableResultData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getUILayoutView() {
        return [ this.inspectedQuantityView, this.quantityView, this.criticalView ];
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
        this.inspectedQuantityView = [ {
            "id":             "lotQty",
            "elementType":    "number",
            "displayLabelID": "INSPECTED",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
            "bindValue":      "lotQty",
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
        },
        {
            "id":              "qtyOpenChanged",
            "elementType":     "number",
            "displayLabelID":  "OPEN_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      true,
            "dataSourceName":  "quantities",
            "bindValue":       "qtyOpenChanged",
            "ngBlurEventName": "updateNewOpenQuantity",
            "defaultValue":    0
        },
        {
            "id":             "qtyOpenNew",
            "elementType":    "number",
            "displayLabelID": "OPEN_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyOpenNew",
            "defaultValue":   0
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
            "id":              "qtyAcceptedChanged",
            "elementType":     "number",
            "displayLabelID":  "ACCEPTED_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly,
            "dataSourceName":  "quantities",
            "bindValue":       "qtyAcceptedChanged",
            "ngBlurEventName": "updateNewAcceptedQuantity",
            "defaultValue":    0
        },
        {
            "id":             "qtyAcceptedNew",
            "elementType":    "number",
            "displayLabelID": "ACCEPTED_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyAcceptedNew",
            "defaultValue":   0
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
            "id":              "qtyRejectedChanged",
            "elementType":     "number",
            "displayLabelID":  "RTV_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || this.domain.riPwAdmin.allowRtv != 'T',
            "dataSourceName":  "quantities",
            "bindValue":       "qtyRejectedChanged",
            "ngBlurEventName": "updateNewRejectedQuantity",
            "defaultValue":    0
        },
        {
            "id":             "qtyRejectedNew",
            "elementType":    "number",
            "displayLabelID": "RTV_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyRejectedNew",
            "defaultValue":   0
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
            "id":              "qtyMrbChanged",
            "elementType":     "number",
            "displayLabelID":  "NCR_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || this.domain.riPwAdmin.allowNcr != 'T',
            "dataSourceName":  "quantities",
            "bindValue":       "qtyMrbChanged",
            "ngBlurEventName": "updateNewMrbQuantity",
            "defaultValue":    0
        },
        {
            "id":             "qtyMrbNew",
            "elementType":    "number",
            "displayLabelID": "NCR_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyMrbNew",
            "defaultValue":   0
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
            "id":              "qtyScrapChanged",
            "elementType":     "number",
            "displayLabelID":  "SCRAPPED_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || this.domain.riPwAdmin.allowScrap != 'T',
            "dataSourceName":  "quantities",
            "bindValue":       "qtyScrapChanged",
            "ngBlurEventName": "updateNewScrapQuantity",
            "defaultValue":    0
        },
        {
            "id":             "qtyScrapNew",
            "elementType":    "number",
            "displayLabelID": "SCRAPPED_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyScrapNew",
            "defaultValue":   0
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
            "id":              "qtyDestroyedChanged",
            "elementType":     "number",
            "displayLabelID":  "DESTROYED_IN_TEST_QUANTITY_CHANGED",
            "isVisible":       true,
            "isReadOnly":      this.fieldReadOnly || this.domain.riPwAdmin.allowDestroy != 'T',
            "dataSourceName":  "quantities",
            "bindValue":       "qtyDestroyedChanged",
            "ngBlurEventName": "updateNewDestroyedQuantity",
            "defaultValue":    0
        },
        {
            "id":             "qtyDestroyedNew",
            "elementType":    "number",
            "displayLabelID": "DESTROYED_IN_TEST_QUANTITY_NEW",
            "isVisible":      true,
            "isReadOnly":     true,
            "dataSourceName": "quantities",
            "bindValue":      "qtyDestroyedNew",
            "defaultValue":   0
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
        }, {
            "id":                "dateCompleted",
            "elementType":       "input",
            "displayLabelID":    "DATE_INSP_COMPLETE",
            "isVisible":         true,
            "isReadOnly":        true,
            "dataSourceName":    "domain.modifiedRiIdentRec.riRecord",
            "bindValue":         "dateCompleted",
            "ngChangeEventName": "valueChanged",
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
        }, {
            "id":                "country",
            "elementType":       "input",
            "displayLabelID":    "COUNTRY_OF_ORIGIN",
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly,
            "dataSourceName":    "domain.modifiedRiIdentRec.riRecord",
            "bindValue":         "country",
            "ngChangeEventName": "valueChanged",
        }, {
            "id":                "countryOfMelt",
            "elementType":       "input",
            "displayLabelID":    "COUNTRY_OF_MELT",
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly,
            "dataSourceName":    "domain.modifiedRiIdentRec.riRecord",
            "bindValue":         "countryOfMelt",
            "ngChangeEventName": "valueChanged",
        }, {
            "id":                "additionalChanges",
            "elementType":       "input",
            "displayLabelID":    "ADDITIONAL_CHANGES",
            "isVisible":         true,
            "isReadOnly":        this.fieldReadOnly,
            "dataSourceName":    "domain.modifiedRiIdentRec.riRecord",
            "bindValue":         "additionalChanges",
            "ngChangeEventName": "valueChanged",
        },
        ];
    }

    // change events for quantity view

    updateNewAcceptedQuantity() {
        this.updateNewQuantity('qtyAccepted', 'qtyAcceptedChanged', 'qtyAcceptedNew');
    }

    updateNewRejectedQuantity() {
        this.updateNewQuantity('qtyRejected', 'qtyRejectedChanged', 'qtyRejectedNew');
    }

    updateNewMrbQuantity() {
        this.updateNewQuantity('qtyMrb', 'qtyMrbChanged', 'qtyMrbNew');
    }

    updateNewScrapQuantity() {
        this.updateNewQuantity('qtyScrap', 'qtyScrapChanged', 'qtyScrapNew');
    }

    updateNewDestroyedQuantity() {
        this.updateNewQuantity('qtyDestroyed', 'qtyDestroyedChanged', 'qtyDestroyedNew');
    }

    getMrbSerials () {
        return [];
    }

    updateNewQuantity(current, change, newQty) {
        if (this.warningModalOpened) {
            return;
        }
        if (!Number.isInteger(this.quantities[change])) {
            this.quantities[change] = 0;
            this.quantities[newQty] = 0;
        } else if ((this.domain.modifiedRiIdentRec.riRecord[current] + this.quantities[change]) < 0) {
            this.warningModalOpened = true;
            this.showWarningMessages("NEW_LESS_THEN_ZERO").then(()=>{
                this.warningModalOpened = false;
            });
            this.quantities[change] = this.previousQuantity[change];
        } else if (this.currentSetQuantity() <= this.domain.modifiedRiIdentRec.riRecord.qtyOpen) {
            this.quantities[newQty] = parseFloat(this.quantities[change]) + parseFloat(this.domain.modifiedRiIdentRec.riRecord[current]);
            this.previousQuantity[change] = parseFloat(this.quantities[change]);
        } else {
            this.warningModalOpened = true;
            this.showWarningMessages("NEW_GREATER_THAN_OPEN").then(()=>{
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
        let associatedSubtiersRequestDTO = {
            "businessUnit":   this.userData.businessUnit,
            "supplierNumber": this.domain.currentSelectedRI.supplier,
            "siteCode":       this.domain.currentSelectedRI.siteCode
        };

        let prevAssociatedSubtiersRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "riRecordPk":   this.domain.currentSelectedRI.riRecordPk
        };

        this.dataService.getSupplierSubtiersList(associatedSubtiersRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.$state.go('error', { "data": data.data.message });
                } else {
                    this.domain.riAssociatedSubTierSuppliersGridData = data.data.subtiers ? data.data.subtiers : [];
                    this.dataService.getAssociatedSupplierSubtiersList(prevAssociatedSubtiersRequestDTO)
                        .then(data => {
                            $log.info('Received: ', data);
                            if (data.message) {
                                this.$state.go('error', { "data": data.message });
                            } else {
                                this.domain.associatedSubtiers = data.data.subtiers;
                                this.domain.associatedSubtiersIndices = [];
                                for (var i = 0; i < this.domain.riAssociatedSubTierSuppliersGridData.length; i++) {
                                    let findIndex = this.domain.associatedSubtiers.findIndex((record) => {
                                        return record.subTierNumber === this.domain.riAssociatedSubTierSuppliersGridData[i].supplierNumber;
                                    });
                                    if (findIndex == -1) {
                                        this.domain.riAssociatedSubTierSuppliersGridData[i].associatedToReceipt = false;
                                    } else {
                                        this.domain.associatedSubtiersIndices.push(i);
                                        this.domain.riAssociatedSubTierSuppliersGridData[i].associatedToReceipt = true;
                                    }
                                }
                                for (let i = 0; i < this.domain.associatedSubtiers.length; i++) {
                                    let findIndex = this.domain.riAssociatedSubTierSuppliersGridData.findIndex((record) => {
                                        return record.supplierNumber === this.domain.associatedSubtiers[i].subTierNumber;
                                    });
                                    if (findIndex == -1) {
                                        this.domain.associatedSubtiers[i].associatedToReceipt = true;
                                        this.domain.associatedSubtiers[i].supplierNumber = this.domain.associatedSubtiers[i].subTierNumber;
                                        this.domain.associatedSubtiers[i].supplierName = this.domain.associatedSubtiers[i].subTierName;
                                        //this.domain.associatedSubtiers[i].businessUnit = this.userData.businessUnit;
                                        this.domain.associatedSubtiers[i].siteCode = this.domain.currentSelectedRI.siteCode;
                                        this.domain.riAssociatedSubTierSuppliersGridData.push(this.domain.associatedSubtiers[i]);
                                        this.domain.associatedSubtiersIndices.push(this.domain.riAssociatedSubTierSuppliersGridData.length - 1);
                                    }
                                }
                            }
                            this.findFormLoaded.riassociatedsubtiersupplierslistingmodal = true;
                            this.timeout(() => {
                                openRIAssociatedSubTierSuppliersListingModal();
                            }, 0);
                        });
                }
            });
    }

    validateAssociatedSubTierSuppliers() {
        let partStatusRequestDTO = {
            "partNumber":     this.domain.currentSelectedRI.partNumber,
            "businessUnit":   this.userData.businessUnit,
            "supplierNumber": this.domain.currentSelectedRI.supplier,
            "siteCode":       this.domain.currentSelectedRI.siteCode,
        };
        return this.dataService.getPartStatusRecord(partStatusRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.showWarningMessage(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                // this.smPartStatusGridData = data.data;
                    this.smPartStatusData = data.data;
                    // countOfRecords += 1;
                    if (this.domain.currentSelectedRI.inspStatus == "C" ||
                        this.smPartStatusData.usesSubTierSuppliers == 'F' ||
                        (this.domain.riSetup.activateSubTierSupplier == "R" &&
                        this.domain.currentSelectedAssociatedSubTierSuppliers.length == 0)) {
                        let msg = this.vari[0].PART_RECEIVED_IS_FLAGED_FOR_USING_SUB_TIER_SUPPLIER_AND_SYSTEM_IS_SETUP_TO_REQUIRE_SUB_TIRE_ENTRY;
                        msg = msg.replace("%1%", this.domain.currentSelectedRI.partNumber);
                        this.showWarningMessage(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false;
                    } else {
                        return true;
                    }
                }
            });
    }

    RIAssocaitedSubTierSuppliersCLickOk() {
        this.validateAssociatedSubTierSuppliers().then(response => {
            if (response) {
                let riSubTierAssociations =  [];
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
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');
                    }
                });
            }
        });
    }

    RIAssociatedSubTierSuppliersClickCancel() {

    }

    disableAddToSupplier() {
        return (this.domain.queryCheckBoxData.completedInspection == 'T' && this.domain.riPwAdmin.editClosedInspection == 'F');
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
            quillInstane.on('text-change', function(delta, oldDelta, source) {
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
}

export default NonTraceableResultController;
