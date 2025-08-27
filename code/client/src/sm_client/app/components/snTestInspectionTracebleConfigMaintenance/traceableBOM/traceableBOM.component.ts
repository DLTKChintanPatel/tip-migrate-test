import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { TipWorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipWorkOrderFindForm/tipWorkOrderFindForm.component';
import { TipPartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipPartNumberFindForm/tipPartNumberFindForm.component';
import { RouterModule } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TraceableBOMDomain } from "./traceableBOM.domain";
import { TraceableBOMService } from "./traceableBOM.service";
// TODO: Fix hlog import - import $log from "hlog";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import * as lodash from 'lodash';
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { SnBomUpper } from "src/sm_client/app/common/dataservice/domain/snBomUpper.model";
import { SnBomLower } from "src/sm_client/app/common/dataservice/domain/snBomLower.model";
import { TcBOMUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcBOMUpdateRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { GItemMaster } from "src/sm_client/app/common/dataservice/domain/gItemMaster.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { ItemMasterDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterDTO.model";
import { TraceableBOMCommonController } from "./traceableBOM.controller";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

@Component({
    selector: 'traceableBOM',
    templateUrl: './traceableBOM.html',
    standalone: true,
    imports: [
        CommonModule,
        TipWorkOrderFindFormComponent,        TipPartNumberFindFormComponent,        TipAttachmentBarComponent,        RouterModule,        DxHtmlEditorModule,        GridComponent,        FormsModule
    ],    
})
export class TraceableBOMComponent extends TraceableBOMCommonController implements OnInit, AfterViewInit, OnDestroy {

    domain: TraceableBOMDomain
    traceableBOMService: TraceableBOMService
    traceableBOMUpperHistoryGridContainer: string;
    traceableBOMUpperHistoryGenericName: string;
    traceableBOMLowerHistoryGridContainer: string;
    traceableBOMLowerHistoryGenericName: string;
    copyBomMemoText: string;
    upperHistoryGridConfig: TipGridConfig<SnBomUpper>;
    lowerHistoryGridConfig: TipGridConfig<SnBomLower>;
    ulHistoryCommentsAttachSettings: TipAttachmentSettings;
    llHistoryCommentsAttachSettings: TipAttachmentSettings;

    traceableBOMUppderHistoryGridHelper: GridHelper;
    traceableBOMLowerHistoryGridHelper: GridHelper;
    @ViewChild(GridComponent) traceableBOMUppderHistoryDataGrid: GridComponent;
    @ViewChild(GridComponent)  traceableBOMLowerHistoryDataGrid: GridComponent;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    @ViewChild("llHistoryMemoEditor") llHistoryMemoEditorComponent: DxHtmlEditorComponent;
    @ViewChild("ulCommentsMemoEditor") ulCommentsEditorComponent: DxHtmlEditorComponent;
    @ViewChild("copyBomMemoEditor") copyBomMemoEditorComponent: DxHtmlEditorComponent;
    @ViewChild("modifyKeyMemoContainer") modifyKeyMemoEditorComponent: DxHtmlEditorComponent;
    @ViewChild("ulHistoryMemoContainer") ulHistoryMemoEditorComponent: DxHtmlEditorComponent;

    @ViewChild("ulAttachment") ulAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("ulHistoryAttachment") ulHistoryAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("llHistoryAttachment") llHistoryAttachmentBar: TipAttachmentBarComponent;

    constructor(traceableBOMService: TraceableBOMService, domain: TraceableBOMDomain, tipSharedService: TipSharedService ) {
        super("traceableBOM", traceableBOMService, domain, tipSharedService);

        this.traceableBOMUpperHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TRACEABLE_BOM_UPPER_HISTORY_GRID_CONTAINER;
        this.traceableBOMUpperHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.TRACEABLE_BOM_UPPER_HISTORY_GRID_GENERIC_NAME;
        this.traceableBOMLowerHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TRACEABLE_BOM_LOWER_HISTORY_GRID_CONTAINER;
        this.traceableBOMLowerHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.TRACEABLE_BOM_LOWER_HISTORY_GRID_GENERIC_NAME;

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.loadTraceableConfiguration();
        this.domain.onBusinessUnitUpdated(this.userData);

        this.subscribeToEventQueueService(this.domain, "SAVE_SN_TRACEABLE_BOM_RECORD", (event) => {
            // event.stopPropagation(); // to do
            this.saveUpperLevelRecord();
        })

        this.subscribeToEventQueueService(this.domain, "LOAD_TRACEABLE_CONFIG", () => {
            this.loadTraceableConfiguration();
        })
        
    }

    ngAfterViewInit(): void {

        this.setAttachmentAndEditor();

        this.traceableBOMUppderHistoryGridHelper = new GridHelper(this.angularDataService, this.traceableBOMUpperHistoryGridContainer, this.traceableBOMUpperHistoryGenericName, this.traceableBOMUppderHistoryDataGrid.getGridInstance());
        this.upperHistoryGridConfig = this.getUpperAuditTrailGridConfig();

        this.traceableBOMLowerHistoryGridHelper = new GridHelper(this.angularDataService, this.traceableBOMLowerHistoryGridContainer, this.traceableBOMLowerHistoryGenericName, this.traceableBOMLowerHistoryDataGrid.getGridInstance());
        this.lowerHistoryGridConfig = this.getLowerAuditTrailGridConfig();

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setAttachmentAndEditor() {
        this.initAttachmentBars();
        this.getEditorConfigUlHistoryCommentsMemo();
        this.getEditorConfigLlHistoryCommentsMemo();
        this.getEditorConfiCopyBomCommentsMemo();
        this.getEditorConfiModifyKeyCommentsMemo();
        this.getEditorConfigUlCommentsMemo();

    }

    initAttachmentBars () {
        this.domain.ulCommentsAttachSettings = {
            "isViewOnly":          this.upperCommentsDisabled(),
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.ulHistoryCommentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.llHistoryCommentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.domain.ulCommentsAttachSettings );
        this.setupAttachBars( this.ulHistoryCommentsAttachSettings );
        this.setupAttachBars( this.llHistoryCommentsAttachSettings );
        this.domain.upperAttachmentBarComponents = [ this.ulAttachmentBar ];
    }

    getUpperAuditTrailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.traceableBOMUpperHistoryGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.traceableBOMService.getTraceableBOMUpperHistoryColumns(this.vari[0]);
        gridConfig.height = 350;

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            this.currentSelectedUpperHistoryRecord = e.selectedRowsData[0];
            this.ulHistoryMemoText = "";
            this.llHistoryMemoText = "";
            if (this.currentSelectedUpperHistoryRecord) {
                this.ulHistoryCommentsAttachSettings.attachmentGrp = this.currentSelectedUpperHistoryRecord.attachmentGrp;
                this.loadUlHistoryMemoText();
                this.loadLowerHistoryData();
            }
        };

        gridConfig.stateStoring = this.traceableBOMUppderHistoryGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.traceableBOMUppderHistoryGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    getLowerAuditTrailGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.traceableBOMLowerHistoryGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.traceableBOMService.getTraceableBOMLowerHistoryColumns(this.vari[0]);
        gridConfig.height = 350;

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            this.currentSelectedLowerHistoryRecord = e.selectedRowsData[0];
            this.llHistoryMemoText = "";
            if(this.currentSelectedLowerHistoryRecord) {
                this.llHistoryCommentsAttachSettings.attachmentGrp = this.currentSelectedLowerHistoryRecord.attachmentGrp;
                this.loadLlHistoryMemoText();
            }
        };

        gridConfig.stateStoring = this.traceableBOMLowerHistoryGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.traceableBOMLowerHistoryGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    openAuditTrailModal() {
        this.upperHistoryGridConfig = this.getUpperAuditTrailGridConfig();
        this.lowerHistoryGridConfig = this.getLowerAuditTrailGridConfig();
        const params = {
            "ulsn":         this.domain.currentSelectedRecord.ulsn,
            "rev":          this.domain.currentSelectedRecord.ulRev,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        this.traceableBOMUpperHistoryData = [];
        this.traceableBOMLowerHistoryData = [];

        this.traceableBOMService.getTraceableBOMAuditList(params).subscribe(data => {
            let message = data.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.snBOMUpperList) {
                    this.traceableBOMUpperHistoryData = data.snBOMUpperList;
                    this.currentSelectedUpperHistoryRecord = data.snBOMUpperList[0];
                    this.loadUlHistoryMemoText();
                    this.loadLowerHistoryData();
                }
            }
        });
        showModal("#traceableBOMAuditTrail")
    }

    loadUlHistoryMemoText () {
        // crit instruction
        let memoTextReqDto: MemoRequestDTO  = {
            "moduleType":   "SN",
            "mtsn":         this.currentSelectedUpperHistoryRecord.ulBomMtsn,
            "businessUnit": this.currentSelectedUpperHistoryRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return firstValueFrom(this.traceableBOMService.getMemoText( memoTextReqDto ))
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.ulHistoryMemoText = data.memoHtml;                      
                    } else {
                        this.ulHistoryMemoText = '';
                    }
                    this.dataLoading = false;
                    return Promise.resolve();
                });
        } else {
            this.ulHistoryMemoText = '';
            return Promise.resolve();
        }

    }

    loadLlHistoryMemoText () {
        // crit instruction
        let memoTextReqDto: MemoRequestDTO = {
            "moduleType":   "SN",
            "mtsn":         this.currentSelectedLowerHistoryRecord.llCustMtsn,
            "businessUnit": this.currentSelectedLowerHistoryRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return firstValueFrom(this.traceableBOMService.getMemoText( memoTextReqDto ))
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.llHistoryMemoText = data.memoHtml;
                        this.dataLoading = false;
                        
                    } else {
                        this.llHistoryMemoText = '';
                    }
                    return Promise.resolve();       
                });
        };
        return Promise.resolve();
    }

    getEditorConfigUlHistoryCommentsMemo() {

        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.ulHistoryMemoEditorComponent, editorConfig);
        
    }

    getEditorConfigLlHistoryCommentsMemo() {

        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.llHistoryMemoEditorComponent, editorConfig);

    }

    getEditorConfiCopyBomCommentsMemo() {

        let editorConfig = getDefaultHtmlEditorConfig(); 
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.domain.memoText = this.copyBomMemoText;
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.copyBomMemoEditorComponent, editorConfig);

    }

    getEditorConfiModifyKeyCommentsMemo() {

        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.modifyKeyMemoEditorComponent, editorConfig);

    }

    getEditorConfigUlCommentsMemo() {

        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateMemoText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.ulCommentsEditorComponent, editorConfig);

    }

    openCopyBOMModal() {
        let newUpperLevelRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(newUpperLevelRecord);
        this.domain.recordCopiedFrom = lodash.cloneDeep(newUpperLevelRecord);
        this.domain.copyUlsn = this.domain.currentSelectedRecord.ulsn;
        this.domain.currentSelectedRecord = newUpperLevelRecord;
        newUpperLevelRecord.snBomUpperPk = 0;
        this.domain.traceableBOMUpperListGridData.push(newUpperLevelRecord);
        this.domain.traceableBOMUpperGridResults.push(newUpperLevelRecord);
        this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.length - 1;
        this.domain.newRecord = true;
        this.dataChanged();
        this.copyBomMemoText = this.domain.memoText;
        showModal("#copyBOMModal");
        // this.loadUlMemoText().then(() => {
          
        // });
      
    }

    copyBOMClickOk() {
        this.domain.memoTextEdited = true; //need to store the memo when copying the BOM
        this.domain.memoText = this.copyBomMemoText;
        this.saveUpperLevelRecord();
        hideModal("#copyBOMModal");
    }

    copyBOMClickCancel() {
        this.cancelChanges();
        hideModal("#copyBOMModal");
    }

    openModifyKeyDataModal() {
        this.domain.modKeyData = true;
        this.dataChanged();
        showModal("#modifyKeyDataModal")
    }

    modifyKeyDataClickOK() {
        if (this.domain.modKeyMemo) {
            this.domain.memoText = `${this.domain.memoText || ''}
            
            ************************

            ${this.domain.modKeyMemo}`;
            this.domain.memoTextEdited = true;
            this.domain.modKeyMemo = '';
        }
        this.saveUpperLevelRecord();
        hideModal("modifyKeyDataModal");
    }

    modifyKeyDataClickCancel() {
        this.domain.modKeyMemo = '';
        this.cancelChanges();
        hideModal("modifyKeyDataModal");
    }

    openPartNumberFind() {

        this.partNumberFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    partNumberFindFormGridClickOK ( row: GItemMaster[] ) {
        
        if (row && row[0].partNumber) {
            this.domain.currentSelectedRecord.ulPartNumber = row[0].partNumber;
            this.domain.currentSelectedRecord.ulPartRev = row[0].partRevision;
            this.domain.currentSelectedRecord.partDesc = row[0].partDesc;
        }
    }

    openWorkOrderFind() {

        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    workOrderFindFormGridClickOk ( rowData: WorkOrderFindFormEvent ) {
        this.domain.currentSelectedRecord.workOrder = rowData.workOrder;
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.domain.currentSelectedRecord.businessUnit || this.userData.businessUnit,
                "drilldownType":  type
            };

            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })
        }
    }

    lookupPartNumber () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.ulPartNumber) {
            let params: ItemMasterRequestDTO = {
                "partNumber":   this.domain.currentSelectedRecord.ulPartNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.traceableBOMService.getItemMaster(params).subscribe(data => {
                if (data.itemMaster) {
                    this.partInfoFromItemMaster(data.itemMaster);
                }
            });
        } else {
            this.partInfoFromItemMaster({});
        }
    }

    partInfoFromItemMaster(rec: ItemMasterDTO) {
        this.domain.currentSelectedRecord.partDesc = rec.partDesc;
        this.domain.currentSelectedRecord.ulPartRev = rec.partRevision;
    }

    commentAttachmentSaveEvent ( attachmentGrp: number ) {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    loadLowerHistoryData() {
        if (!this.currentSelectedUpperHistoryRecord) {
            this.traceableBOMLowerHistoryData = [];
        } else {
            const params = {
                "ulsn":         this.currentSelectedUpperHistoryRecord.ulsn,
                "rev":          this.currentSelectedUpperHistoryRecord.ulRev,
                "businessUnit": this.currentSelectedUpperHistoryRecord.businessUnit,
                "rStatus":      this.currentSelectedUpperHistoryRecord.rstatus
            };

            return this.traceableBOMService.getTraceableBOM(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.lowerLevels) {
                        this.traceableBOMLowerHistoryData = data.lowerLevels;

                        if (data.lowerLevels.length) {
                            this.currentSelectedLowerHistoryRecord = data.lowerLevels[0];
                        }
                    }
                }
            });
        }
    }

    createNew() {
       
        this.domain.memoText = '';
        this.domain.memoTextEdited = false;
        const newUpperLevelRecord = {
            "snBomUpperPk":        0,
            "ulPartRev":           null,
            "lineReplaceableUnit": 'F',
            "customerReportable":  'F',
            "attachmentGrp":       0,
            "businessUnit":        this.userData.businessUnit
        };

        this.domain.traceableBOMUpperListGridData.push(newUpperLevelRecord);
        this.domain.traceableBOMUpperGridResults.push(newUpperLevelRecord);
        this.domain.currentSelectedRecord = newUpperLevelRecord;
        this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.length - 1;
        this.domain.traceableBOMLowerRelOriginalGridData = lodash.cloneDeep(this.domain.traceableBOMLowerRelGridData);
        this.domain.traceableBOMLowerRelGridData = [];
        this.domain.traceableBOMLowerGridResults = [];
        this.domain.newRecord = true;
        this.dataChanged();
        this.domain.dispatchEvent("TRACEABLE_BOM_RECORD_CHANGED");
    }

    saveUpperLevelRecord() {
        TipAttachmentBarComponent.saveAttachmentBars(this.getAllAttachmentBarSettings()).then(() => {
            if (this.domain.currentSelectedRecord.ulPartNumber) {
               
                let updateMRU = this.domain.newRecord || this.domain.modKeyData || this.domain.copyUlsn;
                if (this.domain.currentSelectedRecord.workOrder && updateMRU) {
                    this.angularDataService.addMRUEntry('workOrderMRU', this.domain.currentSelectedRecord.workOrder);
                }
                if (this.domain.currentSelectedRecord.ulPartNumber && updateMRU) {
                    this.angularDataService.addMRUEntry('partNumberMRU', this.domain.currentSelectedRecord.ulPartNumber);
                }
                
                this.domain.traceableBOMLowerRelGridData.forEach(item => {
                    if(item.snBomLowerPk < 0) {
                        item.snBomLowerPk = 0;
                    }
                });
    
                let params: TcBOMUpdateRequestDTO = {
                    "upper":            this.domain.currentSelectedRecord,
                    "isNew":            this.domain.newRecord,
                    "modKeyData":       lodash.get(this.domain,"modKeyData", false),
                    "lowerList":        this.domain.traceableBOMLowerRelGridData || [],
                    "ulMemoText":       this.domain.memoText,
                    "ulMemoTextEdited": this.domain.memoTextEdited,
                    "businessUnit":     this.userData.businessUnit,
                    "copyUlsn":         lodash.get(this.domain, "copyUlsn", null),
                    "orignalRecord":    lodash.get(this.domain, "recordCopiedFrom", {}),
                };

                if (this.domain.itemConfigRequired) {
                    params.itemConfigRequired = this.domain.itemConfigRequired;
                }

                return this.traceableBOMService.updateTraceableBOM(params).subscribe(data => {
                    if (data.message) {
                        if (data.message === 'UPDATE_ITEM_MASTER_CONFIG_REQUIRED') {
                            const message = this.vari[0][data.message].replace('%1%', this.domain.currentSelectedRecord.ulPartNumber);
                            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        this.domain.itemConfigRequired = 'T';
                                        return this.saveUpperLevelRecord();
                                    } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                                        this.domain.itemConfigRequired = 'F';
                                        return this.saveUpperLevelRecord();
                                    }
                                });
                        } else {
                            const message = this.vari[0][data.message] || data.message;
                            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        this.updateDmWhereUsedList();
                        this.domain.currentSelectedRecord = data.upperLevel;
                        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        if (this.domain.newRecord) {
                            let index = this.domain.traceableBOMUpperListGridData.findIndex(item => item.snBomUpperPk == 0);
                            this.domain.traceableBOMUpperListGridData.splice(index, 1, this.domain.currentSelectedRecord);
                        } else {
                            let index = this.domain.traceableBOMUpperListGridData.findIndex(item => {
                                return item.ulsn == this.domain.currentSelectedRecord.ulsn && item.businessUnit == this.domain.currentSelectedRecord.businessUnit;
                            });
                            if (index != -1) {
                                this.domain.traceableBOMUpperListGridData.splice(index, 1, this.domain.currentSelectedRecord);
                            } else {
                                this.domain.traceableBOMUpperListGridData.push(this.domain.currentSelectedRecord);
                            }
                        }
                        this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.findIndex(item => {
                            return item.ulsn == this.domain.currentSelectedRecord.ulsn && item.businessUnit == this.domain.currentSelectedRecord.businessUnit;
                        });
                        if (this.domain.currentRecordIndex != -1) {
                            this.domain.traceableBOMUpperGridResults.splice(this.domain.currentRecordIndex, 1, this.domain.currentSelectedRecord);
                        } else {
                            this.domain.traceableBOMUpperGridResults.push(this.domain.currentSelectedRecord);
                            this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.length - 1;
                        }
                        this.domain.traceableBOMUpperListOriginalGridData = this.domain.traceableBOMUpperListGridData.slice();
                        this.domain.traceableBOMUpperListGridData = this.domain.traceableBOMUpperListOriginalGridData.slice(); //this line add to select row after updating value through Modify key data.
                        
                        this.domain.traceableBOMLowerRelGridData = data.lowerLevels? data.lowerLevels: [];
                        this.domain.traceableBOMLowerRelOriginalGridData = data.lowerLevels? lodash.cloneDeep(this.domain.traceableBOMLowerRelGridData): [];
                        this.placeholderLowerPk = -1;
                        this.domain.currentSelectedLowerRecord = {};
                        this.domain.clearFlags();
                        this.domain.lowerRelDataEdited = false;
                        this.loadBomUpperMapSource();
                        this.domain.dispatchEvent('TRACEABLE_BOM_RECORD_CHANGED');
                        this.domain.dispatchEvent('TRACEABLE_BOM_LOWER_CHANGED');
                    }
                });
            } else {
                const message = this.vari[0]['INVALID_PART_NUMBER'];
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    reactivate() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].TRACEABLE_BOM);
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.toggleUpperLevelRecordStatus('A');
                }
            });
    }

    toggleUpperLevelRecordStatus(status: string) {
        this.domain.currentSelectedRecord.rstatus = status;
        let params: TcBOMUpdateRequestDTO = {
            "upper":            this.domain.currentSelectedRecord,
            "isNew":            this.domain.newRecord,
            "modKeyData":       this.domain.modKeyData,
            "lowerList":        this.domain.unfilteredLowerRecords || this.domain.traceableBOMLowerRelGridData || [],
            "ulMemoText":       this.domain.memoText,
            "ulMemoTextEdited": this.domain.memoTextEdited,
            "businessUnit":     this.userData.businessUnit,
            "copyUlsn":         this.domain.copyUlsn || null,
            "rStatusToggle":    true
        };

        return this.traceableBOMService.updateTraceableBOM(params).subscribe(data => {
            if (data.message) {
                const message = this.vari[0][data.message] || data.message;
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let index = this.domain.traceableBOMUpperListGridData.findIndex(data => data.snBomUpperPk === this.domain.currentSelectedRecord.snBomUpperPk);
                this.domain.traceableBOMUpperListGridData.splice(index, 1);
                index = this.domain.traceableBOMUpperGridResults.findIndex(data => data.snBomUpperPk === this.domain.currentSelectedRecord.snBomUpperPk);
                this.domain.traceableBOMUpperGridResults.splice(index, 1);
                if (this.domain.traceableBOMUpperGridResults.length) {
                    this.domain.currentSelectedRecord = this.domain.traceableBOMUpperGridResults[0];
                    this.domain.currentRecordIndex = 0;
                }
                this.domain.dispatchEvent('DELETE_DATA');
                this.domain.clearFlags();
            }
        });
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.toggleUpperLevelRecordStatus('I');
                }
            });
    }

    dataChanged() {
        this.domain.recordEdited = true;
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.getAllAttachmentBarSettings()).then(() => {
            this.domain.clearFlags();
            this.domain.traceableBOMUpperListGridData = this.domain.traceableBOMUpperListOriginalGridData.slice();
            this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData);
            this.domain.currentRecordIndex = this.domain.currentSelectedRecord ? this.domain.traceableBOMUpperGridResults.findIndex(row => row.ulsn == this.domain.currentSelectedRecord.ulsn) : 0;
            this.initAttachmentBars();
            this.loadTraceableConfiguration();
            this.domain.dispatchEvent('TRACEABLE_BOM_RECORD_CHANGED');
        });
    }

    updateMemoText() {
        this.domain.memoTextEdited = true;
        this.dataChanged();
    }

    isBackButtonDisable() {
       return this.domain.recordEdited || !this.domain.traceableBOMUpperGridResults.length || 1 > this.domain.currentRecordIndex || this.domain.lowerRelDataEdited || !this.domain.lowerRelSaveDeleteEnabled
    }

    isForwardButtonDisable() {
       return this.domain.recordEdited || !this.domain.traceableBOMUpperGridResults.length || this.domain.currentRecordIndex === this.domain.traceableBOMUpperGridResults.length - 1 || this.domain.lowerRelDataEdited || !this.domain.lowerRelSaveDeleteEnabled;
    }

    isBeginButtonDisable() {
        return this.domain.recordEdited || !this.domain.traceableBOMUpperGridResults.length || 1 > this.domain.currentRecordIndex || this.domain.lowerRelDataEdited || !this.domain.lowerRelSaveDeleteEnabled;
    }

    isEndButtonDisable() {
        return this.domain.recordEdited || !this.domain.traceableBOMUpperGridResults.length || this.domain.currentRecordIndex === this.domain.traceableBOMUpperGridResults.length - 1 || this.domain.lowerRelDataEdited || !this.domain.lowerRelSaveDeleteEnabled;
    }

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents = [this.ulAttachmentBar];
        this.ulAttachmentBar.settings.prevAttachGrp = this.ulAttachmentBar.settings.attachmentGrp;
        this.ulAttachmentBar.settings.attachmentGrp = this.domain.currentSelectedRecord.attachmentGrp;
        this.ulAttachmentBar.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.currentSelectedRecord.ulPartNumber,
            null, "BOM Upper Level Comments", null);
        if (this.domain.lowerRelAttachmentBarComponent) {
            dmAttachmentBarComponents.push(this.domain.lowerRelAttachmentBarComponent);
            this.domain.lowerRelAttachmentBarComponent.settings.prevAttachGrp = this.domain.lowerRelAttachmentBarComponent.settings.attachmentGrp;
            this.domain.lowerRelAttachmentBarComponent.settings.dmWhereUsedDTOList = [];
            for (let savedBOMLower of this.domain.traceableBOMLowerRelGridData) {
                let prevBOMLower = this.domain.traceableBOMLowerRelOriginalGridData?.find(lowerBom => lowerBom.snBomLowerPk == savedBOMLower.snBomLowerPk);
                if (!prevBOMLower || savedBOMLower.attachmentGrp != prevBOMLower.attachmentGrp) {
                    this.domain.lowerRelAttachmentBarComponent.settings.dmWhereUsedDTOList.push({
                        prevAttachGrp: prevBOMLower ? prevBOMLower.attachmentGrp : 0,
                        attachmentGrp: savedBOMLower.attachmentGrp,
                        moduleType:    this.domain.lowerRelAttachmentBarComponent.settings.moduleType,
                        businessUnit:  this.domain.lowerRelAttachmentBarComponent.settings.businessUnit,
                        partAssetNum:  savedBOMLower.llPartNumber,
                        attachBarName: "BOM Lower Level Comments",
                    });
                }
            }
        }
        TipAttachmentBarComponent.updateDmWhereUsedList(dmAttachmentBarComponents);
    }
}
