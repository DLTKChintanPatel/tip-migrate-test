// LINT_TAG 5ECF159ED7DF70942E997BC1BE0E7BE59E7A60A4FA9A8C5906E33A286D4C3DBD
'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { openZoomMemoForm } from '../../../common/zoomMemoForm/zoomMemoForm.controller';

class PoLineController extends PurchasingDetailController {
    constructor(poLineService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(poLineService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.poLineService = poLineService;
        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;

        this.poLineNoteAttachSettings = {};
        this.clauseNotesAttachSettings = {};
        this.selectedClauseNote = {};
        this.canEditAndIsActivePO = this.poLineService.userCanEdit && this.poLineService.activeStatusToggle;
        this.purchaseType = {
            "":  this.vari[0].BLANK,
            "O": this.vari[0].PURCHASE_ORDER,
            "S": this.vari[0].PURCHASE_SCHEDULE,
        };
        $log.info('this.poLineService.currentPOLine.clauses :' + (this.poLineService.currentPOLine ? this.poLineService.currentPOLine.clauses : []));
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.poLineService.currentPOLine ? this.poLineService.currentPOLine.clauses : [],
            "paginate": false
        });
        $log.info('this.poLineService.clauseList :' + this.poLineService.clauseList);

        this.gridContainer = 'gridContainer';
        this.purchasePOLineGenericName = this.enums.SUPPLIER_PURCHASE_CLAUSE_GENERIC_NAME;
        this.gridConfig = this.listGridConfig();
        this.gridcanedit = false;

        let self = this;
        this.MIN_MEASUREMENT = 0;
        this.MAX_MEASUREMENT = 9999999999;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('PO_RECORD_CHANGED', (event, arg) => {
            this.timeout(() => {
                this.poLineService.activeNew = this.poLineService.userCanEdit;
                this.canEditAndIsActivePO = this.poLineService.userCanEdit && this.poLineService.activeStatusToggle;
                this.purchaseOrderLineNotes[0].isReadOnly = !this.canEditAndIsActivePO;
                this.poLineService.canDelete = this.poLineService.userCanEdit;
                this.initAttachmentBars();
                this.selectedClauseNote.descriptionText = "";
                this.assignUILayoutDataSources(this.purchaseOrderLineNotes);
                this.assignUILayoutDataSources(this.clauseNotes);
                this.getCurrentPoLineRelatedNotes(this.poLineService.currentPOLine);
            }, 0);
        });

        if ( !this.poLineService.routeCodeList || this.poLineService.routeCodeList.length == 0 ) {
            var params =
            {
                "businessUnit": this.userData.businessUnit
            };
            this.poLineService.getRouteCodeList(params).then(data => {
                $log.info('this.poLineService.routeCodeList :' + this.poLineService.routeCodeList.length);
                $log.info('this.poLineService.routeCodeList :' + this.poLineService.routeCodeList[0]);
            });
        } else {
            $log.info('this.poLineService.routeCodeList :' + this.poLineService.routeCodeList.length);
        }
        $log.info('this.poLineService.routeCodeList :' + this.poLineService.routeCodeList[0]);

        this.initAttachmentBars();
        this.getCurrentPoLineRelatedNotes(this.poLineService.currentPOLine);

        this.purchaseOrderLineNotes = [
            {
                "id":                      "purchaseOrderLineNotes",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "PURCHASE_ORDER_LINE_NOTES",
                "isVisible":               true,
                "isReadOnly":              !this.poLineService.canEditAndIsActivePO,
                "dataSourceName":          "poLineService.currentPOLine",
                "bindValue":               "poLineNotes",
                "attachmentSettingsName":  "poLineNoteAttachSettings",
                "attachmentSaveEventName": "savePOLineNoteAttachments",
                "ngChangeEventName":       "needUpdateForPurchaseOrderLineNotes",
                "zoomMemoEventName":       "openZoomMemoForm"
            }
        ];

        this.clauseNotes = [
            {
                "id":                      "clauseNotes",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLAUSE_ID_NOTES",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "selectedClauseNote",
                "bindValue":               "descriptionText",
                "attachmentSettingsName":  "clauseNotesAttachSettings",
                "attachmentSaveEventName": "",
                "ngChangeEventName":       "",
                "zoomMemoEventName":       "openZoomMemoForm"
            }
        ];

        this.assignUILayoutDataSources(this.purchaseOrderLineNotes);
        this.assignUILayoutDataSources(this.clauseNotes);

        $scope.$on('tip:logout', () => {
            $log.info("poLine tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if ( this.poLineService.userCanEdit ) {
            this.poLineService.activeNew = true;
        } else {
            this.poLineService.activeNew = false;
        }
        this.poLineService.activeDelete = false;
        this.poLineService.activeSave = false;
        this.poLineService.activeCancel = false;
    }

    needUpdateForPurchaseOrderLineNotes () {
        let convert = this.poLineService.origPoLineNotes;
        let newConvert = convert;
        do {
            convert = newConvert;
            newConvert = convert.replace('<br/>', '<br>');
        } while (newConvert != convert);
        if (this.poLineService.currentPOLine.poLineNotes != newConvert) {
            this.needUpdate('purchaseOrderLineNotes');
        }
    }

    initAttachmentBars() {
        this.poLineNoteAttachSettings = {
            "isViewOnly":          !this.poLineService.canEditAndIsActivePO,
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.poLineService.currentPOLine ? this.poLineService.currentPOLine.attachmentGrp : 0,
            "viewingDoc":          false
        };

        this.clauseNotesAttachSettings = {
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

        this.setupAttachBars(this.poLineNoteAttachSettings);
        this.setupAttachBars(this.clauseNotesAttachSettings);
        this.poLineService.allAttachmentBarSettings = [ this.poLineNoteAttachSettings, this.clauseNotesAttachSettings ];
    }

    savePOLineNoteAttachments(attachmentGrp) {
        if (this.poLineService.currentPOLine) {
            this.poLineService.currentPOLine.attachmentGrp = attachmentGrp;
            this.poLineService.currentPOLine.isAttachmentRevised = 'T';
            this.needUpdate('savePOLineNoteAttachments');
        }
    }

    listGridConfig() {
        let self = this;

        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        let isShipmentReadOnly = (!this.poLineService.currentPOLine || !this.poLineService.currentPOLine.shipments || this.poLineService.currentPOLine.shipments.length == 0);
        gridConfig['columns'] = this.poLineService.getClausesGridColumns(this.vari[0], isShipmentReadOnly);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        let superCustomizeColumns = gridConfig['customizeColumns'];
        gridConfig['customizeColumns'] = ( columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'clauseCode') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.poLineService.clauseList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'clauseCode',
                        "displayExpr": 'clauseCode'
                    };
                }
            });
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            this.mapSource.load();
            $log.info('onContentReady', e);
        };

        gridConfig['onSelectionChanged'] = (e) => {
            if (!this.objectIsEmpty(e.selectedRowsData[0])) {
                let clauseInfo = this.poLineService.clauseList.find(element => element.clauseCode === e.selectedRowsData[0].clauseCode);
                this.getClauseNote(clauseInfo);
                this.clauseNotesAttachSettings.attachmentGrp = clauseInfo.attachmentGrp;
                this.clauseNotesAttachSettings.businessUnit = clauseInfo.businessUnit;
            }
            $log.info('onSelectionChanged', e);
        };

        /** adding the onValueChanged call back to onEditorPreparing event so that we get an event to process
         *  in a new row dropdown (when dropdown value changes onValueChanged is called) */
        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.dataField == "clauseCode") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    self.selectClause(args.value, e);
                };
            }

            if (e.parentType == 'dataRow' && e.dataField == 'shipmentNumber') {
                e.editorOptions.min = this.MIN_MEASUREMENT;
                e.editorOptions.max = this.MAX_MEASUREMENT;
            }
        };

        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !e.isNewRow) {
                self.selectClauseRow();
            }
        };

        gridConfig['onKeyDown'] = (e) => {
            var selKey = e.component.getSelectedRowKeys();
            if (selKey.length) {
                var currentKey = selKey[0];
                var index = e.component.getRowIndexByKey(currentKey);
                if (e.jQueryEvent.keyCode == 38) {
                    index--;
                    if (index >= 0) {
                        e.component.selectRowsByIndexes([ index ]);
                        e.jQueryEvent.stopPropagation();
                    }
                } else if (e.jQueryEvent.keyCode == 40) {
                    index++;
                    e.component.selectRowsByIndexes([ index ]);
                    e.jQueryEvent.stopPropagation();
                }
            }
        };

        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.releaseNumber = this.poLineService.currentPOLine.releaseNumber;
            e.data.poLine = this.poLineService.currentPOLine.poLine;
            e.data.shipmentNumber = (this.poLineService.currentPOLine.shipments && this.poLineService.currentPOLine.shipments.length > 0) ? this.poLineService.currentPOLine.shipments[0].shipmentNumber : 0;
        };

        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            if (e.column && e.column.dataField == 'shipmentNumber') {
                if (!this.poLineService.currentPOLine.shipments || this.poLineService.currentPOLine.shipments.length == 0) {
                    e.cancel = true;
                }
            }
        };

        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.purchasePOLineGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.purchasePOLineGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;
    }

    getClauseNote(rowData) {
        if (this.objectIsEmpty(rowData)) {
            return;
        }
        if (rowData.clauseMtsn && rowData.clauseMtsn != 0) {
            this.poLineService.getClauseIDNotes(rowData.clauseMtsn).then(data => {
                $log.info('selectedClauseNote return data', data);
                this.timeout(() => {
                    this.selectedClauseNote.descriptionText = data.text;
                }, 0);
            });
        } else {
            this.selectedClauseNote.descriptionText = "";
        }
    }

    getCurrentPoLineRelatedNotes(rowData) {
        if (!this.objectIsEmpty(rowData)) {
            this.getPolineHeaderNote(rowData);
            this.getPolineNote(rowData);
        }
    }

    getPolineHeaderNote(rowData) {
        if (rowData.purchaseHeaderNotesMtsn && rowData.purchaseHeaderNotesMtsn != 0) {
            this.poLineService.getRIMemoText(rowData.purchaseHeaderNotesMtsn).then(data => {
                $log.info('selectedClauseNote return data', data);
                this.timeout(() => {
                    rowData.poHeaderNotes = data.text;
                }, 0);
            });
        } else {
            this.timeout(() => {
                rowData.poHeaderNotes = "";
            }, 0);
        }
    }

    getPolineNote(rowData) {
        if (rowData.purchaseNotesMtsn && rowData.purchaseNotesMtsn != 0) {
            this.poLineService.getRIMemoText(rowData.purchaseNotesMtsn).then(data => {
                $log.info('selectedClauseNote return data', data);
                this.timeout(() => {
                    rowData.poLineNotes = data.text;
                }, 0);
            });
        } else {
            this.timeout(() => {
                rowData.poLineNotes = "";
            }, 0);
        }
    }

    getParamBase() {
        let userData = this.dataService.getUser().getUserData();
        return {
            "loginId":      userData.loginId,
            "businessUnit": userData.businessUnit,
            "partNumber":   this.partNumber
        };
    }

    deleteClause() {
        let self = this;
        //
        var dataGrid = getGridInstance(this.gridContainer);
        var cdata = dataGrid.getSelectedRowsData();
        $log.info('cdata length: ' + cdata.length);
        var keys = dataGrid.getSelectedRowKeys();
        $log.info("keys length: " + keys.length);
        if (cdata.length === 1) {
            var pk = cdata[0].riPoLineItemClausePk;
            $log.info('delete pk: ' + pk);

            // delete from db
            var params = self.poLineService.getParamBase();
            params.riPoLineItemClausePk = pk;
            $log.info("delete params: " + params);
            self.poLineService.deleteClause(params).then(response => {
                if (response != null) {
                    $log.info("delete response: " + response.completed);

                    // delete from model
                    var idx = dataGrid.getRowIndexByKey(keys[0]);
                    $log.info("delete RowIndex: " + idx);
                    if (self.poLineService.currentPOLine.clauses[idx].riPoLineItemClausePk === pk) {
                        self.poLineService.currentPOLine.clauses.splice(idx, 1);
                    } else {
                        // find the right index
                        for (var i = 0; i < self.poLineService.clauseList.length; i++) {
                            if (self.poLineService.currentPOLine.clauses[i].riPoLineItemClausePk === pk) {
                                $log.info("delete RowIndex: " + i);
                                self.poLineService.currentPOLine.clauses.splice(i, 1);
                                break;
                            }
                        }
                    }
                    this.selectedClauseNote.descriptionText = "";
                    dataGrid.refresh();
                    dataGrid.repaint();

                    this.poLineService.activeNew = true;
                    this.poLineService.activeDelete = false;
                    this.poLineService.activeSave = false;
                    this.poLineService.activeCancel = false;
                }
            });
        }
    }

    newClause() {
        var dataGrid = getGridInstance(this.gridContainer);
        dataGrid.deselectAll();
        dataGrid.addRow();
        $log.info('newClause');
        this.poLineService.activeNew = false;
        this.poLineService.activeDelete = false;
        this.poLineService.activeSave = true;
        this.poLineService.activeCancel = true;
    }

    selectClause(val, e) {
        var dataGrid = getGridInstance(this.gridContainer);
        let self = this;
        for (var i = 0; i < self.poLineService.clauseList.length; i++) {
            var clauseInfo = self.poLineService.clauseList[i];
            if (clauseInfo.clauseCode !== val) {
                continue;
            }

            dataGrid.cellValue(0, "shipmentNumber", clauseInfo.shipmentNumber);
            dataGrid.cellValue(0, "clauseDesc", clauseInfo.clauseDesc);
            dataGrid.cellValue(0, "origBusinessUnit", clauseInfo.businessUnit);
            let userData = self.dataService.getUser().getUserData();
            dataGrid.cellValue(0, "businessUnit", userData.businessUnit);
            dataGrid.cellValue(0, "clauseMtsn", clauseInfo.clauseMtsn);
            dataGrid.cellValue(0, "attachmentGrp", clauseInfo.attachmentGrp);
            dataGrid.cellValue(0, "gClauseCodePk", clauseInfo.gClauseCodePk);
            dataGrid.cellValue(0, "clauseCode", val);
            dataGrid.cellValue(0, "riPoLineItemClausePk", 0);
            dataGrid.cellValue(0, "purchaseNotesMtsn", clauseInfo.clauseMtsn);

            e.row.data.purchaseNotesMtsn = clauseInfo.clauseMtsn;
            e.row.data.attachmentGrp = clauseInfo.attachmentGrp;

            this.getClauseNote(clauseInfo);

            break;
        }
    }

    selectClauseRow() {
        if (this.poLineService.activeSave ) {
            // We're adding a row
            this.cancelClause();
        }
        this.poLineService.activeNew = true;
        this.poLineService.activeDelete = true;
        this.poLineService.activeSave = false;
        this.poLineService.activeCancel = false;
    }

    saveClause() {
        let self = this;
        var dataGrid = getGridInstance(this.gridContainer);
        // save to db
        var params = self.poLineService.getParamBase();
        var cc = dataGrid.cellValue(0, "clauseCode");
        var po = self.poLineService.currentPOLine.poNumber;
        var pol = self.poLineService.currentPOLine.poLine;
        params.clauseCode = cc;
        params.poLine = pol;
        params.poNumber = po;
        params.masterBusinessUnit = dataGrid.cellValue(0, "origBusinessUnit");
        params.shipmentNum = dataGrid.cellValue(0, "shipmentNumber");
        if (!this.poLineService.currentPOLine.shipments && this.poLineService.currentPOLine.shipments.length > 0) {
            let found = this.poLineService.currentPOLine.shipments.find(element => element.shipmentNumber === params.shipmentNum);
            if (!found) {
                let warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_SHIPMENT_NUMBER;
                this.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                return ;
            }
        }
        self.poLineService.createClause(params).then(response => {
            if (response != null) {
                if (response.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    // save to model
                    dataGrid.saveEditData();
                    //
                    var cl = self.poLineService.currentPOLine.clauses;
                    for (var i = 0; i < cl.length; i++) {
                        var c = cl[i];
                        if (c.clauseCode !== cc) {
                            continue;
                        }
                        c.riPoLineItemClausePk = response.riPoLineItemClausePk;
                        break;
                    }
                    this.poLineService.activeNew = true;
                    this.poLineService.activeDelete = false;
                    this.poLineService.activeSave = false;
                    this.poLineService.activeCancel = false;
                }
            }
        });
    }

    cancelClause() {
        var dataGrid = getGridInstance(this.gridContainer);
        $log.info('cancelClause');
        dataGrid.cancelEditData();
        this.poLineService.activeNew = true;
        this.poLineService.activeDelete = false;
        this.poLineService.activeSave = false;
        this.poLineService.activeCancel = false;
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }
}

export default PoLineController;
