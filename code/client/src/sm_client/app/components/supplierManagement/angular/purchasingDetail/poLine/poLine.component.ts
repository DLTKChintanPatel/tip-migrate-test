import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { PurchasingDetailCommonController } from "../purchasingDetailCommon.controller";
import { PurchasingDetailDomain } from "../purchasingDetail.domain";
import { PoLineService } from "./poLine.service";
import { PurchasingDetailService } from "../purchasingDetail.service";
import DataSource from "devextreme/data/data_source";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import lodash from "lodash";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipZoomMemoFormComponent, ZoomElementDataType } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipQaUiElement, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { MessageDialogBoxAngularService } from "src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service";

@Component({
    selector: 'po-line',
    templateUrl: './poLine.html',
})

export class PoLine extends PurchasingDetailCommonController implements OnInit, OnDestroy, AfterViewInit{
    poLineService: PoLineService;
    dataService: DataService;
    domain: PurchasingDetailDomain;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
    vari: any[];
    purchasingDetailService: PurchasingDetailService;

    poLineNoteAttachSettings: TipAttachmentSettings;
    clauseNotesAttachSettings: TipAttachmentSettings;
    selectedClauseNote: any;
    canEditAndIsActivePO: boolean;
    purchaseType: any;
    mapSource: any;
    gridContainer: string;
    purchasePOLineGenericName: string;
    gridConfig: any;
    gridcanedit: boolean;
    MIN_MEASUREMENT: number;
    MAX_MEASUREMENT: number;

    purchaseOrderLineNotes: any[];
    clauseNotes: any[];
    partNumber: any;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: any;

    zoomMemoFormComponent = new LazyLoadedChildHelper<TipZoomMemoFormComponent>();
    @ViewChild(TipZoomMemoFormComponent) set zoomMemoFormInit(element: TipZoomMemoFormComponent) {
        this.zoomMemoFormComponent.componentSetter(element);
    }

    zoomElement: ZoomElementDataType;
    @ViewChildren(TipQaUiComponent) elementComponentList!: QueryList<TipQaUiComponent>;

    constructor(poLineService: PoLineService, dataService: DataService, purchasingDetailDomain: PurchasingDetailDomain,
                messageDialogBoxAngularService: MessageDialogBoxAngularService, uiRouter: UIRouter, tipSharedService: TipSharedService,
                purchasingDetailService: PurchasingDetailService) {
        super("poLine", dataService, uiRouter, purchasingDetailDomain, tipSharedService, purchasingDetailService);
        this.poLineService = poLineService;
        this.dataService = dataService;
        this.domain = purchasingDetailDomain;
        this.messageDialogBoxAngularService = messageDialogBoxAngularService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        // this.poLineNoteAttachSettings = {};currentPOLine
        // this.clauseNotesAttachSettings = {};
        this.selectedClauseNote = {};
        this.canEditAndIsActivePO = this.purchasingDetailService.userCanEdit && this.purchasingDetailService.activeStatusToggle;
        this.purchaseType = {
            "":  this.vari[0].BLANK,
            "O": this.vari[0].PURCHASE_ORDER,
            "S": this.vari[0].PURCHASE_SCHEDULE,
        };
        $log.info('this.poLineService.currentPOLine.clauses :' + (this.purchasingDetailService.currentPOLine ? this.purchasingDetailService.currentPOLine.clauses : []));
        this.mapSource = new DataSource({
            "store":    this.purchasingDetailService.currentPOLine ? this.purchasingDetailService.currentPOLine.clauses : [],
            "paginate": false
        });
        $log.info('this.poLineService.clauseList :' + this.purchasingDetailService.clauseList);

        this.gridContainer = 'gridContainer';
        this.purchasePOLineGenericName = this.enums.SUPPLIER_PURCHASE_CLAUSE_GENERIC_NAME;
        this.gridcanedit = false;

        let self = this;
        this.MIN_MEASUREMENT = 0;
        this.MAX_MEASUREMENT = 9999999999;
       
    }

    ngOnInit(): void {
        super.onInit();
        let self = this;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.dataService.returnLanguage();
        });

        

        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            $log.info("poLine tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (lodash.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if ( this.purchasingDetailService.userCanEdit ) {
            this.purchasingDetailService.activeNew = true;
        } else {
            this.purchasingDetailService.activeNew = false;
        }
        this.purchasingDetailService.activeDelete = false;
        this.purchasingDetailService.activeSave = false;
        this.purchasingDetailService.activeCancel = false;

        console.log('test: ',this.purchasingDetailService.canDelete, this.purchasingDetailService.canSave, this.purchasingDetailService.userCanEdit);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.purchasePOLineGenericName, this.dataGrid.getGridInstance());
        let self = this;
        this.gridConfig = this.listGridConfig();

        this.subscribeToEventQueueService(this.domain, 'PO_RECORD_CHANGED', () => {
            setTimeout(() => {
                this.purchasingDetailService.activeNew = this.purchasingDetailService.userCanEdit;
                this.canEditAndIsActivePO = this.purchasingDetailService.userCanEdit && this.purchasingDetailService.activeStatusToggle;
                this.purchaseOrderLineNotes[0].isReadOnly = !this.canEditAndIsActivePO;
                this.purchasingDetailService.canDelete = this.purchasingDetailService.userCanEdit;
                this.initAttachmentBars();
                this.selectedClauseNote.descriptionText = "";
                // this.assignUILayoutDataSources(this.purchaseOrderLineNotes);
                // this.assignUILayoutDataSources(this.clauseNotes);
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.purchaseOrderLineNotes );
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.clauseNotes );
                this.getCurrentPoLineRelatedNotes(this.purchasingDetailService.currentPOLine);
            }, 0);
        });

        if ( !this.purchasingDetailService.routeCodeList || this.purchasingDetailService.routeCodeList.length == 0 ) {
            var params =
            {
                "businessUnit": this.userData.businessUnit
            };
            this.purchasingDetailService.getRouteCodeList(params).subscribe(data => {
                $log.info('this.poLineService.routeCodeList :' + this.purchasingDetailService.routeCodeList.length);
                $log.info('this.poLineService.routeCodeList :' + this.purchasingDetailService.routeCodeList[0]);
            });
        } else {
            $log.info('this.poLineService.routeCodeList :' + this.purchasingDetailService.routeCodeList.length);
        }
        $log.info('this.poLineService.routeCodeList :' + this.purchasingDetailService.routeCodeList[0]);

        this.initAttachmentBars();
        this.getCurrentPoLineRelatedNotes(this.purchasingDetailService.currentPOLine);

        this.purchaseOrderLineNotes = [
            {
                "id":                      "purchaseOrderLineNotes",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "PURCHASE_ORDER_LINE_NOTES",
                "isVisible":               true,
                "isReadOnly":              !this.purchasingDetailService.canEditAndIsActivePO,
                "dataSource":              this.purchasingDetailService.currentPOLine,
                "bindValue":               "poLineNotes",
                "attachmentSettings":      this.poLineNoteAttachSettings,
                "attachmentSaveEvent":     this.savePOLineNoteAttachments.bind(this),
                "ngChangeEvent":           this.needUpdateForPurchaseOrderLineNotes.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this)
            }
        ];

        this.clauseNotes = [
            {
                "id":                      "clauseNotes",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLAUSE_ID_NOTES",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          this.selectedClauseNote,
                "bindValue":               "descriptionText",
                "attachmentSettings":      this.clauseNotesAttachSettings,
                "attachmentSaveEvent":     "",
                "ngChangeEvent":           "",
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this)
            }
        ];

        // this.assignUILayoutDataSources(this.purchaseOrderLineNotes);
        // this.assignUILayoutDataSources(this.clauseNotes);

        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.purchaseOrderLineNotes);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.clauseNotes);
    }

    needUpdateForPurchaseOrderLineNotes () {
        let convert = this.purchasingDetailService.origPoLineNotes;
        let newConvert = convert;
        do {
            convert = newConvert;
            newConvert = convert.replace('<br/>', '<br>');
        } while (newConvert != convert);
        if (this.purchasingDetailService.currentPOLine.poLineNotes != newConvert) {
            this.needUpdate('purchaseOrderLineNotes');
        }
    }

     initAttachmentBars() {
        this.poLineNoteAttachSettings = {
            "isViewOnly":          !this.purchasingDetailService.canEditAndIsActivePO,
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.purchasingDetailService.currentPOLine ? this.purchasingDetailService.currentPOLine.attachmentGrp : 0,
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
        //this.purchasingDetailService.allAttachmentBarSettings = [this.poLineNoteAttachSettings, this.clauseNotesAttachSettings ];
        this.purchasingDetailService.allAttachmentBarSettings = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
    }

    savePOLineNoteAttachments(attachmentGrp) {
        if (this.purchasingDetailService.currentPOLine) {
            this.purchasingDetailService.currentPOLine.attachmentGrp = attachmentGrp;
            this.purchasingDetailService.currentPOLine.isAttachmentRevised = 'T';
            this.needUpdate('savePOLineNoteAttachments');
        }
    }

    listGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);

        let isShipmentReadOnly = (!this.purchasingDetailService.currentPOLine || !this.purchasingDetailService.currentPOLine.shipments || this.purchasingDetailService.currentPOLine.shipments.length == 0);
        gridConfig['columns'] = this.poLineService.getClausesGridColumns(this.vari[0], isShipmentReadOnly, this.purchasingDetailService);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        let superCustomizeColumns = gridConfig['customizeColumns'];
        gridConfig['customizeColumns'] = ( columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            if (refreshColumnOnly) {
                return;
            }
            // $.each(columns, function (index, col) {
            //     if (col.dataField === 'clauseCode') {
            //         col.lookup = {
            //             "dataSource": function (options) {
            //                 var dataSourceConfiguration = {
            //                     "store": self.purchasingDetailService.clauseList
            //                 };
            //                 return dataSourceConfiguration;
            //             },
            //             "valueExpr":   'clauseCode',
            //             "displayExpr": 'clauseCode'
            //         };
            //     }
            // });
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
                let clauseInfo = this.purchasingDetailService.clauseList.find(element => element.clauseCode === e.selectedRowsData[0].clauseCode);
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
                //if (e.jQueryEvent.keyCode == 38) {
                if (e.event.keyCode == 38) {
                    index--;
                    if (index >= 0) {
                        e.component.selectRowsByIndexes([ index ]);
                        //e.jQueryEvent.stopPropagation();
                        e.event.stopPropagation();
                    }
                //} else if (e.jQueryEvent.keyCode == 40) {
                } else if (e.event.keyCode == 40) {
                    index++;
                    e.component.selectRowsByIndexes([ index ]);
                    // e.jQueryEvent.stopPropagation();
                    e.event.stopPropagation();
                }
            }
        };

        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.releaseNumber = this.purchasingDetailService.currentPOLine.releaseNumber;
            e.data.poLine = this.purchasingDetailService.currentPOLine.poLine;
            e.data.shipmentNumber = (this.purchasingDetailService.currentPOLine.shipments && this.purchasingDetailService.currentPOLine.shipments.length > 0) ? this.purchasingDetailService.currentPOLine.shipments[0].shipmentNumber : 0;
        };

        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            if (e.column && e.column.dataField == 'shipmentNumber') {
                if (!this.purchasingDetailService.currentPOLine.shipments || this.purchasingDetailService.currentPOLine.shipments.length == 0) {
                    e.cancel = true;
                }
            }
        };

        //gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.purchasePOLineGenericName);
        //gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.purchasePOLineGenericName, this.gridConfigList, this.vari[0]);

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    getClauseNote(rowData) {
        if (this.objectIsEmpty(rowData)) {
            return;
        }
        if (rowData.clauseMtsn && rowData.clauseMtsn != 0) {
            this.purchasingDetailService.getClauseIDNotes(rowData.clauseMtsn).subscribe(data => {
                $log.info('selectedClauseNote return data', data);
                setTimeout(() => {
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
            this.purchasingDetailService.getRIMemoText(rowData.purchaseHeaderNotesMtsn).subscribe(data => {
                $log.info('selectedClauseNote return data', data);
                setTimeout(() => {
                    rowData.poHeaderNotes = data.text;
                }, 0);
            });
        } else {
            setTimeout(() => {
                rowData.poHeaderNotes = "";
            }, 0);
        }
    }

    getPolineNote(rowData) {
        if (rowData.purchaseNotesMtsn && rowData.purchaseNotesMtsn != 0) {
            this.purchasingDetailService.getRIMemoText(rowData.purchaseNotesMtsn).subscribe(data => {
                $log.info('selectedClauseNote return data', data);
                setTimeout(() => {
                    rowData.poLineNotes = data.text;
                }, 0);
            });
        } else {
            setTimeout(() => {
                rowData.poLineNotes = "";
            }, 0);
        }
    }

    getParamBase() {
        let userData = this.dataService.getUser().getUserData();
        return {
            "loginId":      userData.loginId,
            "businessUnit": userData.businessUnit,
            "partNumber":   this.partNumber //TODO
        };
    }

    deleteClause() {
        let self = this;
        var dataGrid = this.dataGrid.getGridInstance();
        var cdata = dataGrid.getSelectedRowsData();
        $log.info('cdata length: ' + cdata.length);
        var keys = dataGrid.getSelectedRowKeys();
        $log.info("keys length: " + keys.length);
        if (cdata.length === 1) {
            var pk = cdata[0].riPoLineItemClausePk;
            $log.info('delete pk: ' + pk);

            // delete from db
            var params = self.purchasingDetailService.getParamBase();
            //params.riPoLineItemClausePk = pk; TODO
            $log.info("delete params: " + params);
            self.purchasingDetailService.deleteClause(params).subscribe(response => {
                if (response != null) {
                    $log.info("delete response: " + response.completed);

                    // delete from model
                    var idx = dataGrid.getRowIndexByKey(keys[0]);
                    $log.info("delete RowIndex: " + idx);
                    if (self.purchasingDetailService.currentPOLine.clauses[idx].riPoLineItemClausePk === pk) {
                        self.purchasingDetailService.currentPOLine.clauses.splice(idx, 1);
                    } else {
                        // find the right index
                        for (var i = 0; i < self.purchasingDetailService.clauseList.length; i++) {
                            if (self.purchasingDetailService.currentPOLine.clauses[i].riPoLineItemClausePk === pk) {
                                $log.info("delete RowIndex: " + i);
                                self.purchasingDetailService.currentPOLine.clauses.splice(i, 1);
                                break;
                            }
                        }
                    }
                    this.selectedClauseNote.descriptionText = "";
                    dataGrid.refresh();
                    dataGrid.repaint();

                    this.purchasingDetailService.activeNew = true;
                    this.purchasingDetailService.activeDelete = false;
                    this.purchasingDetailService.activeSave = false;
                    this.purchasingDetailService.activeCancel = false;
                }
            });
        }
    }

    newClause() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.deselectAll();
        dataGrid.addRow();
        $log.info('newClause');
        this.purchasingDetailService.activeNew = false;
        this.purchasingDetailService.activeDelete = false;
        this.purchasingDetailService.activeSave = true;
        this.purchasingDetailService.activeCancel = true;
    }

    selectClause(val, e) {
        let dataGrid = this.dataGrid.getGridInstance();
        let self = this;
        for (var i = 0; i < self.purchasingDetailService.clauseList.length; i++) {
            var clauseInfo = self.purchasingDetailService.clauseList[i];
            if (clauseInfo.clauseCode !== val) {
                continue;
            }

            //dataGrid.cellValue(0, "shipmentNumber", clauseInfo.shipmentNumber); TODO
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
        if (this.purchasingDetailService.activeSave ) {
            // We're adding a row
            this.cancelClause();
        }
        this.purchasingDetailService.activeNew = true;
        this.purchasingDetailService.activeDelete = true;
        this.purchasingDetailService.activeSave = false;
        this.purchasingDetailService.activeCancel = false;
    }

    saveClause() {
        let self = this;
        var dataGrid = this.dataGrid.getGridInstance();
        // save to db
        var params = self.purchasingDetailService.getParamBase();
        var cc = dataGrid.cellValue(0, "clauseCode");
        var po = self.purchasingDetailService.currentPOLine.poNumber;
        var pol = self.purchasingDetailService.currentPOLine.poLine;
        params.clauseCode = cc;
        params.poLine = pol;
        params.poNumber = po;
        params.masterBusinessUnit = dataGrid.cellValue(0, "origBusinessUnit");
        params.shipmentNum = dataGrid.cellValue(0, "shipmentNumber");
        if (!this.purchasingDetailService.currentPOLine.shipments && this.purchasingDetailService.currentPOLine.shipments.length > 0) {
            let found = this.purchasingDetailService.currentPOLine.shipments.find(element => element.shipmentNumber === params.shipmentNum);
            if (!found) {
                let warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_SHIPMENT_NUMBER;
                this.messageDialogBoxAngularService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                return ;
            }
        }
        self.purchasingDetailService.createClause(params).subscribe(response => {
            if (response != null) {
                if (response.message) {
                    this.messageDialogBoxAngularService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    // save to model
                    dataGrid.saveEditData();
                    //
                    var cl = self.purchasingDetailService.currentPOLine.clauses;
                    for (var i = 0; i < cl.length; i++) {
                        var c = cl[i];
                        if (c.clauseCode !== cc) {
                            continue;
                        }
                        c.riPoLineItemClausePk = response.riPoLineItemClausePk;
                        break;
                    }
                    this.purchasingDetailService.activeNew = true;
                    this.purchasingDetailService.activeDelete = false;
                    this.purchasingDetailService.activeSave = false;
                    this.purchasingDetailService.activeCancel = false;
                }
            }
        });
    }

    cancelClause() {
        var dataGrid = this.dataGrid.getGridInstance();
        $log.info('cancelClause');
        dataGrid.cancelEditData();
        this.purchasingDetailService.activeNew = true;
        this.purchasingDetailService.activeDelete = false;
        this.purchasingDetailService.activeSave = false;
        this.purchasingDetailService.activeCancel = false
    }

    // openZoomMemoForm(element: TipQaUiElement) {
    //     // this.zoomElement = element;
    //     // angular.element("#zoomMemo").modal("show");
    //     // openZoomMemoForm(this);

    //     this.zoomElement = element;
    //     this.zoomElement.textValue = element.dataSource[element.bindValue];
    //     this.zoomMemoFormComponent.loadComponent().then(zoomMemoForm => {
    //         zoomMemoForm.openZoomMemoForm(this.zoomElement);
    //     });
    // }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomElement.textValue = element.dataSource[element.bindValue];
        this.zoomMemoFormComponent.loadComponent().then(zoomMemoForm => {
            zoomMemoForm.openZoomMemoForm(this.zoomElement);
        });
    }

    // checkBoxToggled(event: any): void { 
    //     triStateCheckBoxToggled(event);
    // }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.purchasingDetailService.canSave && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

}