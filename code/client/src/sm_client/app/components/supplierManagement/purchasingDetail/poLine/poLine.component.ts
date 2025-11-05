import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import $log from 'hlog';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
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
import { TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { PurchasingDetailClauseListResponseDTO } from "src/sm_client/app/common/dataservice/dto/purchasingDetailClauseListResponseDTO.model";

import { ValueChangedEvent } from 'devextreme/ui/text_box';
import dxDataGrid, { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { PurchasingDetailRequestDTO } from "../../../../common/dataservice/dto/purchasingDetailRequestDTO.model";
import { MESSAGE_DIALOG_BOX } from "../../../common/enums-angular";
import { ClauseIdFindFormComponent } from "../../../common/findFormAngular/clause/clauseCodeFindForm.component";
import { isNullOrUndefined } from "../../../../utils/objectUtils";
import { RouteCodeFindFormComponent } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";



@Component({
    selector: 'po-line',
    templateUrl: './poLine.html',
})
export class PoLine extends PurchasingDetailCommonController implements OnInit, OnDestroy, AfterViewInit{
    poLineService: PoLineService;
    angularDataService: AngularDataService;
    domain: PurchasingDetailDomain;
    messageDialogBoxService: MessageDialogBoxService;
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
    MIN_MEASUREMENT: number;
    MAX_MEASUREMENT: number;
    purchaseOrderLineNotes: any[];
    clauseNotes: any[];
    partNumber: any;
    @ViewChild('purchasingDetailsCLauseGrid') dataGrid: GridComponent;
    gridHelper: GridHelper;

    zoomMemoFormComponent = new LazyLoadedChildHelper<TipZoomMemoFormComponent>();
    gridKey: any;
    clauseCode: any;
    clauseDesc: any;
    origBusinessUnit: any;
    businessUnit: any;
    oldRecord: any;
    selectedRelation: any;
    selectedRelationIndex: number;
    relationNewRecord: boolean;
    relationDataEdited: boolean;
    selectedRelationOriginalData: any;
    @ViewChild(TipZoomMemoFormComponent) set zoomMemoFormInit(element: TipZoomMemoFormComponent) {
        this.zoomMemoFormComponent.componentSetter(element);
    }

    clauseIdFindForm = new LazyLoadedChildHelper<ClauseIdFindFormComponent>();
    @ViewChild(ClauseIdFindFormComponent) set clauseIdFindFormInit(element: ClauseIdFindFormComponent) {
        this.clauseIdFindForm.componentSetter(element);
    }

    zoomElement: ZoomElementDataType;
    @ViewChildren(TipQaUiComponent) elementComponentList!: QueryList<TipQaUiComponent>;

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(e: RouteCodeFindFormComponent) {
        this.routeCodeFindForm.componentSetter(e);
    }

    constructor(poLineService: PoLineService, angularDataService: AngularDataService, purchasingDetailDomain: PurchasingDetailDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService,
                purchasingDetailService: PurchasingDetailService) {
        super("poLine", angularDataService, uiRouter, purchasingDetailDomain, tipSharedService, purchasingDetailService);
        this.poLineService = poLineService;
        this.angularDataService = angularDataService;
        this.domain = purchasingDetailDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.angularDataService.languageObject;
        this.selectedClauseNote = {};
        this.canEditAndIsActivePO = this.purchasingDetailService.userCanEdit && this.purchasingDetailService.activeStatusToggle;
        this.purchaseType = {
            "":  this.vari[0].BLANK,
            "O": this.vari[0].PURCHASE_ORDER,
            "S": this.vari[0].PURCHASE_SCHEDULE,
        };
        let userData = this.angularDataService.getUser().getUserData();
        $log.info('this.poLineService.currentPOLine.clauses :' + (this.purchasingDetailService.currentPOLine ? this.purchasingDetailService.currentPOLine.clauses : []));
        this.mapSource = new DataSource({
            "store":    this.purchasingDetailService.currentPOLine ? this.purchasingDetailService.currentPOLine.clauses : [],
            "paginate": false
        });
      //  $log.info('this.poLineService.clauseList :' + this.purchasingDetailService.clauseList);
        this.gridContainer = 'gridContainer';
        this.purchasePOLineGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PURCHASE_CLAUSE_GENERIC_NAME;
        this.MIN_MEASUREMENT = 0;
        this.MAX_MEASUREMENT = 9999999999;
    }

    ngOnInit(): void {
        super.onInit();
        let self = this;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.angularDataService.returnLanguage();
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

        this.subscribeToEventQueueService(this.domain, 'PO_RECORD_CHANGED', () => {
                this.purchasingDetailService.activeNew = this.purchasingDetailService.userCanEdit;
                this.canEditAndIsActivePO = this.purchasingDetailService.userCanEdit && this.purchasingDetailService.activeStatusToggle;
                this.purchaseOrderLineNotes[0].isReadOnly = !this.canEditAndIsActivePO;
                this.purchasingDetailService.canDelete = this.purchasingDetailService.userCanEdit;
                this.initAttachmentBars();
                this.selectedClauseNote.descriptionText = "";
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.purchaseOrderLineNotes );
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( this.clauseNotes );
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
                            "dataSource":              this.selectedClauseNote,
                            "bindValue":               "descriptionText",
                            "attachmentSettings":      this.clauseNotesAttachSettings,
                            "attachmentSaveEvent":     "",
                            "ngChangeEvent":           "",
                            "zoomMemoEvent":           this.openZoomMemoForm.bind(this)
                        }
                    ];
                this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, { "reload": this.tipSharedService.stateInfoService.getCurrentState() });
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.purchasePOLineGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.listGridConfig();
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
                "dataSource":              this.selectedClauseNote,
                "bindValue":               "descriptionText",
                "attachmentSettings":      this.clauseNotesAttachSettings,
                "attachmentSaveEvent":     "",
                "ngChangeEvent":           "",
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this)
            }
        ];
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.purchaseOrderLineNotes);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.clauseNotes);
    }

    needUpdateForPurchaseOrderLineNotes () {
        let convert = this.purchasingDetailService.origPoLineNotes;
        let newConvert = convert;
        if (newConvert) {
            do {
                convert = newConvert;
                newConvert = convert.replace('<br/>', '<br>');
            } while (newConvert != convert);
        }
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
        this.purchasingDetailService.allAttachmentBarSettings = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
        this.purchasingDetailService.poLineNoteAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList, "purchaseOrderLineNotes");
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
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.purchasingDetailService.canEditAndIsActivePO,
        };
        gridConfig['customizeColumns'] = ( columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            if (refreshColumnOnly) {
                return;
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            //this.mapSource.load();
            e.component.beginUpdate();
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !this.selectedRelationIndex) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.purchasingDetailService.currentPOLine.clauses[this.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([this.selectedRelationIndex]); 
            }
            e.component.endUpdate();


            $log.info('onContentReady', e);
        };
        gridConfig['onSelectionChanged'] = (e) => {
            if (!this.relationDataEdited) {
                this.selectedRelationIndex = this.purchasingDetailService.currentPOLine.clauses.indexOf(e.selectedRowsData[0]);
                this.selectedRelation = this.purchasingDetailService.currentPOLine.clauses[this.selectedRelationIndex];
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            } else {
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
            if (!this.objectIsEmpty(e.selectedRowsData[0]) && !this.relationDataEdited) {
                let clauseInfo = this.purchasingDetailService.clauseList.find(element => element.clauseCode === e.selectedRowsData[0].clauseCode);
                if (clauseInfo) {
                    this.getClauseNote(clauseInfo);
                    this.clauseNotesAttachSettings.attachmentGrp = clauseInfo.attachmentGrp;
                    this.clauseNotesAttachSettings.businessUnit = clauseInfo.businessUnit;
                } else {
                    // For new/unsaved rows or rows not in clauseList, clear the notes
                    this.selectedClauseNote.descriptionText = "";
                    this.clauseNotesAttachSettings.attachmentGrp = 0;
                    this.clauseNotesAttachSettings.businessUnit = "";
                }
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
                   this.onClauseCodeValueChanged(e);
                };
            }
            if (e.parentType == 'dataRow' && e.dataField == 'shipmentNumber') {
                e.editorOptions.min = this.MIN_MEASUREMENT;
                e.editorOptions.max = this.MAX_MEASUREMENT;
            }
        };
        gridConfig['onCellClick'] = (e) => {
            $log.info('onCellClick', e);
            // When clicking on Clause ID column, prevent edit mode and select the row
            if (e.rowType === 'data' && e.column && e.column.dataField === 'clauseCode') {
                // Prevent the cell from entering edit mode
                if (e.column.allowEditing !== false) {
                    e.component.cancelEditData();
                }
                // Explicitly select the row
                let rowIndex = e.rowIndex;
                e.component.selectRowsByIndexes([rowIndex]);
                // Only call selectClauseRow if we're not already editing a row
                if (!this.relationDataEdited) {
                    self.selectClauseRow();
                }
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !e.isNewRow) {
                // Explicitly select the clicked row to ensure visual feedback
                let rowIndex = e.component.getRowIndexByKey(e.key);
                e.component.selectRowsByIndexes([rowIndex]);
                // Only call selectClauseRow if we're not already editing a row
                if (!this.relationDataEdited) {
                    self.selectClauseRow();
                }
            }
        };
        gridConfig['onKeyDown'] = (e) => {
            var selKey = e.component.getSelectedRowKeys();
            if (selKey.length) {
                var currentKey = selKey[0];
                var index = e.component.getRowIndexByKey(currentKey);
                if (e.event.keyCode == 38) {
                    index--;
                    if (index >= 0) {
                        e.component.selectRowsByIndexes([ index ]);
                        e.event.stopPropagation();
                    }
                } else if (e.event.keyCode == 40) {
                    index++;
                    e.component.selectRowsByIndexes([ index ]);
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
        let userData = this.angularDataService.getUser().getUserData();
        return {
            "loginId":      userData.loginId,
            "businessUnit": userData.businessUnit,
            "partNumber":   this.partNumber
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
            params.riPoLineItemClausePk = pk; 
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
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = this.purchasingDetailService.currentPOLine.clauses[this.selectedRelationIndex];
                    this.purchasingDetailService.activeNew = true;
                    this.purchasingDetailService.activeDelete = false;
                    this.purchasingDetailService.activeSave = false;
                    this.purchasingDetailService.activeCancel = false;
                }
            });
        }
    }

    newClause() {
        $log.info('newClause');
        let newRelation: any = {
            "releaseNumber":      this.purchasingDetailService.currentPOLine.releaseNumber,
            "poLine":             this.purchasingDetailService.currentPOLine.poLine,
            "shipmentNumber":     (this.purchasingDetailService.currentPOLine.shipments && this.purchasingDetailService.currentPOLine.shipments.length > 0) ? this.purchasingDetailService.currentPOLine.shipments[0].shipmentNumber : 0
        };
        this.purchasingDetailService.currentPOLine.clauses.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.purchasingDetailService.currentPOLine.clauses.length - 1;

        // Set button states - enable Save and Cancel for the new empty row
        this.purchasingDetailService.activeNew = false;
        this.purchasingDetailService.activeDelete = false;
        this.purchasingDetailService.activeSave = true;
        this.purchasingDetailService.activeCancel = true;
        this.relationNewRecord = true;
        this.relationDataEdited = true;

        // Select the new row in the grid after a brief delay to ensure grid is updated
        setTimeout(() => {
            let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
            dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            // Auto-open find form after row is selected
            this.openClauseCodeFindForm(this.selectedRelationIndex);
        }, 100);
    }

    selectClause(val, e) {
        let dataGrid = this.dataGrid.getGridInstance();
        let self = this;
        for (let i = 0; i < self.purchasingDetailService.clauseList.length; i++) {
            let clauseInfo: PurchasingDetailClauseListResponseDTO = self.purchasingDetailService.clauseList[i];
            if (clauseInfo.clauseCode !== val) {
                continue;
            }
            dataGrid.cellValue(0, "shipmentNumber", clauseInfo.shipmentNumber);
            dataGrid.cellValue(0, "clauseDesc", clauseInfo.clauseDesc);
            dataGrid.cellValue(0, "origBusinessUnit", clauseInfo.businessUnit);
            let userData = self.angularDataService.getUser().getUserData();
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

        // For new records, just create
        if (this.relationNewRecord) {
            this.createNewClause();
            return;
        }

        // For existing records being updated to a different clause code
        if (this.selectedRelation.riPoLineItemClausePk &&
            this.selectedRelationOriginalData &&
            this.selectedRelationOriginalData.clauseCode !== this.selectedRelation.clauseCode) {

            // First, validate the new clause won't create a duplicate (check client-side)
            let duplicateExists = this.purchasingDetailService.currentPOLine.clauses.some(clause =>
                clause.clauseCode === this.selectedRelation.clauseCode &&
                clause.riPoLineItemClausePk !== this.selectedRelation.riPoLineItemClausePk
            );

            if (duplicateExists) {
                // Show duplicate error WITHOUT deleting anything
                this.messageDialogBoxService.show(this.vari[0].DUPLICATE_CLAUSE_CODE_RELATION, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }

            // If no client-side duplicate, proceed with delete+create
            let deleteParams = this.purchasingDetailService.getParamBase();
            deleteParams.riPoLineItemClausePk = this.selectedRelationOriginalData.riPoLineItemClausePk;

            self.purchasingDetailService.deleteClause(deleteParams).subscribe(deleteResponse => {
                if (deleteResponse != null && deleteResponse.completed) {
                    // After successful deletion, create the new clause
                    this.createNewClause();
                } else {
                    this.messageDialogBoxService.show(this.vari[0].UPDATE_FAILED, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            // For new records or if clause code didn't change, just create
            this.createNewClause();
        }
    }

    createNewClause() {
        let self = this;
        var dataGrid = this.dataGrid.getGridInstance();
        // save to db
        var params = this.purchasingDetailService.getParamBase();
        params.clauseCode = this.selectedRelation.clauseCode;
        params.poLine = this.selectedRelation.poLine;
        params.poNumber = this.purchasingDetailService.currentPOLine.poNumber;
        params.masterBusinessUnit = this.selectedRelation.origBusinessUnit;
        params.shipmentNum = this.selectedRelation.shipmentNumber;
        params.releaseNumber = this.selectedRelation.releaseNumber;
        if (!isNullOrUndefined(this.purchasingDetailService.currentPOLine.shipments) && this.purchasingDetailService.currentPOLine.shipments.length > 0) {
            let found = this.purchasingDetailService.currentPOLine.shipments.find(element => element.shipmentNumber === params.shipmentNum);
            if (!found) {
                let warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_SHIPMENT_NUMBER;
                this.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                return ;
            }
        }
        self.purchasingDetailService.createClause(params).subscribe(response => {
            if (response != null) {
                if (response.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(response.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    // save to model
                    dataGrid.saveEditData();
                    // Update the specific selected relation with the new primary key
                    this.selectedRelation.riPoLineItemClausePk = response.riPoLineItemClausePk;

                    this.relationNewRecord = false;
                    this.relationDataEdited = false;
                    this.purchasingDetailService.activeNew = true;
                    this.purchasingDetailService.activeDelete = true;
                    this.purchasingDetailService.activeSave = false;
                    this.purchasingDetailService.activeCancel = false;
                }
            }
        });
    }

    cancelClause() {
        var dataGrid = this.dataGrid.getGridInstance();
        if (this.relationNewRecord) {
            this.purchasingDetailService.currentPOLine.clauses.splice(this.purchasingDetailService.currentPOLine.clauses.length - 1, 1);
            if (lodash.size(this.purchasingDetailService.currentPOLine.clauses)) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.purchasingDetailService.currentPOLine.clauses[this.selectedRelationIndex];
                let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.purchasingDetailService.currentPOLine.clauses[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.relationNewRecord = false;
        this.relationDataEdited = false;
        $log.info('cancelClause');
       // dataGrid.cancelEditData();
        this.purchasingDetailService.activeNew = true;
        this.purchasingDetailService.activeDelete = false;
        this.purchasingDetailService.activeSave = false;
        this.purchasingDetailService.activeCancel = false;
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomElement.textValue = element.dataSource[element.bindValue];
        this.zoomMemoFormComponent.loadComponent().then(zoomMemoForm => {
            zoomMemoForm.openZoomMemoForm(this.zoomElement);
        });
    }

    openClauseCodeFindForm(index: number) {
        // If there's unsaved data on a different row, don't allow switching
        if (this.relationDataEdited && this.purchasingDetailService.currentPOLine.clauses[index] != this.selectedRelation) {
            $log.info('openClauseCodeFindForm blocked: Cannot open find form for different row while editing');
            return;
        }

        // Auto-select the clicked row before opening find form
        let clickedRow = this.purchasingDetailService.currentPOLine.clauses[index];
        if (clickedRow) {
            this.selectedRelation = clickedRow;
            this.selectedRelationIndex = index;
            this.selectedRelationOriginalData = lodash.cloneDeep(clickedRow);

            // Update grid selection to match
            let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
            dataGrid.selectRowsByIndexes([index]);

            // When opening find form for an existing row (not from newClause()),
            // explicitly set relationNewRecord to false so saveClause knows this is an update
            if (clickedRow.riPoLineItemClausePk && clickedRow.riPoLineItemClausePk > 0) {
                this.relationNewRecord = false;
            }

            this.clauseIdFindForm.loadComponent().then(element => {
                element.showFindForm();
              })
        }
    }

    onClauseCodeValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData){
        options.setValue(e.value ? e.value.toUpperCase() : '');
        this.purchasingDetailService.activeNew = false;
        this.purchasingDetailService.activeDelete = false;
        this.purchasingDetailService.activeSave = true;
        this.purchasingDetailService.activeCancel = true;
    }

    caluseIdFindFormGridClickOK(data: any){

        if(data && data[0].clauseCode){
            let userData = this.angularDataService.getUser().getUserData();
            this.selectedRelation.clauseCode = data[0].clauseCode;
            this.selectedRelation.clauseDesc = data[0].clauseDesc;
            this.selectedRelation.businessUnit = userData.businessUnit;
            this.selectedRelation.origBusinessUnit = data[0].businessUnit;
            this.selectedRelation.clauseMtsn = data[0].clauseMtsn;
            this.selectedRelation.attachmentGrp = data[0].attachmentGrp;
            this.selectedRelation.gClauseCodePk = data[0].gClauseCodePk;
            // For new records, set riPoLineItemClausePk to 0. For existing records,
            // keep the existing ID so save logic can properly handle updates
            if (this.relationNewRecord) {
                this.selectedRelation.riPoLineItemClausePk = 0;
            }
            this.selectedRelation.purchaseNotesMtsn = data[0].clauseMtsn;
            this.relationDataEdited = true;

            this.getClauseNote(data[0]);
            this.selectedRelation.purchaseNotesMtsn = data[0].clauseMtsn;
            this.selectedRelation.attachmentGrp = data[0].attachmentGrp;

            this.purchasingDetailService.activeNew = false;
            this.purchasingDetailService.activeDelete = false;
            this.purchasingDetailService.activeSave = true;
            this.purchasingDetailService.activeCancel = true;
        }
    }

    findRouteCode(){
        this.routeCodeFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    routeCodeFindFormGridClickOK(selectedRow){
        if (selectedRow && selectedRow.length > 0){
            this.purchasingDetailService.newRouteCode = selectedRow[0].routeCode;
        }
        if ( this.purchasingDetailService.userCanEdit ) {
            this.purchasingDetailService.canSave = true;
        } else {
            this.purchasingDetailService.canSave = false;
        }
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.purchasingDetailService.canSave || this.purchasingDetailService.activeSave) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
