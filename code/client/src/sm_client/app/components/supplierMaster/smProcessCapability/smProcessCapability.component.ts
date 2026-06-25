import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, viewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmProcessCapabilityService } from "./smProcessCapability.service";
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { AdditionalDmWhereUsedData, TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { BaseSupplierRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseSupplierRequestDTO.model';
import { SrPCodeStatus } from 'src/sm_client/app/common/dataservice/domain/srPCodeStatus.model';
import { GProcessCodes } from 'src/sm_client/app/common/dataservice/domain/gProcessCodes.model';
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';
import { ProcessCapabilityUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processCapabilityUpdateRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { ProcessCapabilityDTO } from 'src/sm_client/app/common/dataservice/dto/processCapabilityDTO.model';
import { EventInfo } from 'devextreme/events';
import dxHtmlEditor, { Properties } from 'devextreme/ui/html_editor';
import dxDataGrid, { ContentReadyEvent, EditingStartEvent, EditorPreparingEvent, RowClickEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'sm-process-capability',
    templateUrl: './smProcessCapability.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        GridComponent,
        TipAttachmentBarComponent,
        TipTrimSpaceModule
    ]
})
export class SmProcessCapabilityComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smProcessCapabilityGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smProcessCapabilityGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smProcessCapabilityGridConfig = signal<TipGridConfig<ProcessCapabilityDTO>>(null);
    smProcessCapabilityGridHelper: GridHelper;
    smProcessCapabilityGridData = signal<ProcessCapabilityDTO[]>([]);
    smProcessCapabilityGridDataCopy: ProcessCapabilityDTO[];
    processCodesSelectGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    processCodesSelectGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    processCodesSelectGridConfig = signal<TipGridConfig<GProcessCodes>>(null);
    processCodesSelectGridHelper: GridHelper;
    processCodesSelectGridData = signal<GProcessCodes[]>([]);
    commentAttachSettings: TipAttachmentSettings;
    capabilityCodes: SrPCodeStatus[];
    targetRow: ProcessCapabilityDTO;
    selectedRowIndex: number;
    newProcessCode: string;
    commentsText = signal<string>('');
    stateName: string;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmProcessViewOnly = signal<boolean>(false);

    commentAttachment = viewChild.required<TipAttachmentBarComponent>("commentAttachment");
    commentsEditor = viewChild.required<DxHtmlEditorComponent>("commentsEditor");
    smProcessCapabilityGrid = viewChild.required<GridComponent>('smProcessCapabilityGrid');
    processCodesSelectGrid = viewChild.required<GridComponent>('processCodesSelectGrid');
    
    constructor(public smProcessCapabilityService: SmProcessCapabilityService, domain: SupplierMasterDomainNew, tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService, router: Router) {
        super("smProcessCapability", domain, tipSharedService, notificationService, supplierMasterService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.smProcessCapabilityGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_PROCESS_CAPABILITY_GRID_CONTAINER;
        this.smProcessCapabilityGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_PROCESS_CAPABILITY_GENERIC_NAME;
        this.processCodesSelectGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_CODES_SELECT_GRID_CONTAINER;
        this.processCodesSelectGenericName = GRID_CONTAINERS_GENERIC_NAMES.PROCESS_CODES_SELECT_GENERIC_NAME;
        this.smProcessCapabilityGridData.set([]);
        this.smProcessCapabilityGridDataCopy = [];
        this.capabilityCodes = [];
        this.targetRow = null;
        if (!this.domain.accessMap.tsProcessCapability7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.navigate(['/error'], { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsProcessCapability7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmProcessViewOnly.set(this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmProcessViewOnly();
        this.activate();
        this.initAttachmentBars();
        this.loadProcessCapabilities();
        this.loadCapabilityList();

        this.subscribeToEventQueueService(this.domain, 'SITE_CODE_CHANGED',() => {
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmProcessViewOnly.set(!this.userCanEdit);
                if (this.isSmProcessViewOnly()) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
                }
            }
            this.loadProcessCapabilities();
        });

        this.subscribeToEventQueueService(this.domain, 'SUPPLIER_CHANGED', () => {
            this.commentAttachSettings.attachmentGrp = 0;
            this.commentsText.set('');
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmProcessViewOnly.set(!this.userCanEdit);
                if (this.isSmProcessViewOnly()) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
                }
            }
            this.loadProcessCapabilities();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_SAVE', () => {
            this.saveProcessCapability(false);
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_CANCEL', () => {
            this.cancelProcessCapability();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smProcessCapabilityGridHelper = new GridHelper(this.angularDataService, this.smProcessCapabilityGridContainer, this.smProcessCapabilityGenericName, this.smProcessCapabilityGrid().getGridInstance());
        this.processCodesSelectGridHelper = new GridHelper(this.angularDataService, this.processCodesSelectGridContainer, this.processCodesSelectGenericName, this.processCodesSelectGrid().getGridInstance());
        this.loadData().then(() => {
            this.smProcessCapabilityGridConfig.set(this.getListGridConfig());
        });
        this.processCodesSelectGridConfig.set(this.getProcessCodesSelectGridConfig());
        this.setEditorConfig();
    }

    activate(): void {
        super.activate();
        this.applyMenuItemAccess();
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V" || this.userData.menuAccessMap.SRtsProcessCapability7.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly(): void {
        this.isSmProcessViewOnly.set(true);
        this.gridCanEdit = false;
        this.commentAttachSettings.isViewOnly = true;
    }

    initAttachmentBars(): void {
        this.commentAttachSettings = {
            "isViewOnly":          this.isSmProcessViewOnly(),
            "moduleType":          "SR",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        super.setupAttachBars(this.commentAttachSettings);
    }

    async loadData(): Promise<void> {
        this.loadProcessCapabilities();
        await this.loadCapabilityList();
    }

    loadProcessCapabilities(): void {
        let params: BaseSupplierRequestDTO = {
            "supplierNumber":           this.domain.currentSupplierNumber,
            "siteCode":                 this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "businessUnit":             this.domain.supplierBusinessUnit,
            "loginId":                  this.userData.loginId,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
        };
       
        this.smProcessCapabilityService.loadProcessCapabilities(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.navToAddressTab();
                    }
                });
            } else {
                this.smProcessCapabilityGridData.set(data.supplierProcessCapability);
                this.smProcessCapabilityGridDataCopy = lodash.cloneDeep(this.smProcessCapabilityGridData());
            }
        });
    }

    async loadCapabilityList(): Promise<void> {
        let params: CodeRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.domain.supplierBusinessUnit
        };

        const data = await firstValueFrom(this.smProcessCapabilityService.getCapabilities(params));
        // TODO: Fix hlog usage - $log.info('Received: ', data);
        this.capabilityCodes = data.capabilityCodes;
        this.capabilityCodes.sort((a, b) => (a.statusCode > b.statusCode) ? 1 : -1);
    }

    isGridEditable(): boolean {
        return this.gridCanEdit;
    }

    getListGridConfig(): TipGridConfig<ProcessCapabilityDTO> {
        let gridConfig: TipGridConfig<ProcessCapabilityDTO> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.smProcessCapabilityService.getListGridColumns(this.lang(), this.capabilityCodes);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.isGridEditable.bind(this)
        };
        gridConfig.onEditorPreparing = (e: EditorPreparingEvent<ProcessCapabilityDTO, ProcessCapabilityDTO>) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.dataField == "status") {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    this.selectCapabilityDescription(e.row.data, args.value);
                    this.dataModified();
                    e.component.selectRows([e.row.data], false);
                };
            }
        };
        gridConfig.onEditingStart = (e: EditingStartEvent<ProcessCapabilityDTO, ProcessCapabilityDTO>) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            let currentRow: number = e.component.getRowIndexByKey(e.key);
            if (this.selectedRowIndex !== currentRow) {
                e.component.selectRows([e.key], false);
            }
        };
        let superOnContentReady: any = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<ProcessCapabilityDTO, ProcessCapabilityDTO>) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys: ProcessCapabilityDTO[] = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRowIndex = 0;
            }
        };
        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<ProcessCapabilityDTO, ProcessCapabilityDTO>) => {
            let doSave: boolean = false;
            if (e.selectedRowsData.length > 0) {
                let currentRow: number = e.component.getRowIndexByKey(e.selectedRowKeys[0]);
                if ((typeof this.selectedRowIndex != 'undefined') && (this.selectedRowIndex !== currentRow) && (currentRow != -1)) {
                    doSave = true;
                    e.component.saveEditData().then(() =>  {
                        this.targetRow = e.currentDeselectedRowKeys[0];
                        let promise: Promise<void> = Promise.resolve();
                        if (this.targetRow) {
                            promise = TipAttachmentBarComponent.saveAttachmentBars(this.getAllAttachmentBars());
                        }
                        promise.then(() => {
                            this.targetRow = null;
                            this.selectedRowIndex = currentRow;
                            this.saveProcessCapability(true).then(() => {
                                if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
                                    e.component.selectRowsByIndexes([this.selectedRowIndex]);
                                }
                                this.updateViews();
                            });
                        });
                    });
                }
            }
            if (!doSave) {
                if (e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0) {
                    e.component.selectRowsByIndexes([this.selectedRowIndex]);
                }
                this.updateViews();
            }
        };
        gridConfig.onRowClick = (e: RowClickEvent<ProcessCapabilityDTO, ProcessCapabilityDTO>) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };
        gridConfig.stateStoring = this.smProcessCapabilityGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smProcessCapabilityGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    selectCapabilityDescription(rowData: ProcessCapabilityDTO, newCapabilityCode: string): void {
        for (let capabilityCode of this.capabilityCodes) {
            if (capabilityCode.statusCode == newCapabilityCode) {
                rowData.statusDescription = capabilityCode.statusDesc;
                rowData.status = capabilityCode.statusCode;
                break;
            }
        }
    }

    getSelectedRow(): ProcessCapabilityDTO {
        let rows: ProcessCapabilityDTO[] = this.smProcessCapabilityGrid().getGridInstance().getSelectedRowsData();
        return rows[0];
    }

    updateViews(): void {
        let row: ProcessCapabilityDTO = this.getSelectedRow();
        if (row) {
            this.updateMemoText(row);
            this.commentAttachSettings.attachmentGrp = row.attachmentGrp;
            this.commentAttachSettings.businessUnit = row.businessUnit;
        }
    }

    updateMemoText(rowData: ProcessCapabilityDTO): void {
        let commentTextReqDto: MemoRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         rowData.processMtsn,
            "businessUnit": rowData.businessUnit
        };
        if (commentTextReqDto.mtsn != null && commentTextReqDto.mtsn != 0) {
            this.smProcessCapabilityService.getMemoText(commentTextReqDto).subscribe(data => {
                    this.commentsText.set(data.text);
                });
        } else {
            this.commentsText.set('');
        }
    }

    setEditorConfig(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        editorConfig.onContentReady = (e: EventInfo<dxHtmlEditor>) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            let instance: dxHtmlEditor = e.component;
            let quillInstane: any = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateCommentsText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentsEditor(), editorConfig);
    }

    updateCommentsText(): void {
        let row: ProcessCapabilityDTO = this.getSelectedRow();
        if (row != null) {
            row.commentsRevised = true;
            row.commentsText = this.commentsText();
            this.dataModified();
        }
    }

    commentAttachmentSaveEvent(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        let row: ProcessCapabilityDTO = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if (row != null) {
            row.attachmentGrp = attachmentGrp;
            this.dataModified();
        }
    }

    dataModified(): void {
        this.domain.dataEdited = true;
    }

    getAllAttachmentBars(): TipAttachmentBarComponent[] {
        return [ this.commentAttachment() ];
    }

    async saveProcessCapability(hideLoadPanel: boolean): Promise<ProcessCapabilityDTO[]> {
        // TODO: Fix hlog usage - $log.info('saveTaskPlans');
        this.fillMemoText();
        let request: ProcessCapabilityUpdateRequestDTO = {
            "loginId":             this.userData.loginId,
            "businessUnit":        this.userData.businessUnit,
            "supplierNumber":      this.domain.currentSupplier.supplier,
            "siteCode":            this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "processCapabilities": this.smProcessCapabilityGridData()
        };
        const data = await firstValueFrom(this.smProcessCapabilityService.saveProcessCapability(request, hideLoadPanel));
        // TODO: Fix hlog usage - $log.info('Received: ', data);
        if (data.message) {
            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            if (data.messageType == 'INFO') {
                if (data.success) {
                    this.updateDmWhereUsedList();
                    this.smProcessCapabilityGridData.set(data.supplierProcessCapabilities);
                    this.smProcessCapabilityGridDataCopy = lodash.cloneDeep(this.smProcessCapabilityGridData());
                }
                this.domain.dataEdited = false;
            }
        } else {
            if (data.success) {
                this.updateDmWhereUsedList();
                this.smProcessCapabilityGridData.set(data.supplierProcessCapabilities);
                this.smProcessCapabilityGridDataCopy = lodash.cloneDeep(this.smProcessCapabilityGridData());
            }
            this.domain.dataEdited = false;
        }
        return this.smProcessCapabilityGridData()
    }

    fillMemoText(): void {
        let row: ProcessCapabilityDTO = this.getSelectedRow();
        if (row != null) {
            row.commentsText = this.commentsText();
        }
    }

    cancelProcessCapability(): void {
        this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
    }

    clickDeleteModal(): void {
        this.showMessageBox('DELETE_RECORD_CONFIRM', MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteProcessCapability();
            }
        });
    }

    deleteProcessCapability(): void {
        let dataGrid: dxDataGrid =  this.smProcessCapabilityGrid().getGridInstance();
        let rowData: ProcessCapabilityDTO[] = dataGrid.getSelectedRowKeys();
        if (rowData) {
            let index: number = dataGrid.getRowIndexByKey(rowData[0]);
            this.smProcessCapabilityGridData.update(data => data.filter((_, i) => i !== index));
            this.saveProcessCapability(true);
        }
    }

    openProcessCodeSelectGrid(): void {
        if (this.userData?.consolidatedSecurityGroup?.itarAllowFindProcessForm === 'T') {
            // Allow user to select from list
            this.processCodesSelectGridData.set([]);
            this.smProcessCapabilityService.getProcessCodes().subscribe(data => {
                if (data.message) {
                    this.navigate(['/error'], { "data": data.message });
                } else {
                    this.processCodesSelectGridData.set(data.processCodesList);
                }
            });
            showModal('#ProcessCodesSelect');
        } else {
            // Allow user to insert manually
            showModal('#InsertProcessCode');
        }
    }

    getProcessCodesSelectGridConfig(): TipGridConfig<GProcessCodes> {
        let gridConfig: TipGridConfig<GProcessCodes> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.smProcessCapabilityService.getProcessCodesSelectGridColumns(this.lang());
        gridConfig.paging = {
            "pageSize": 5
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.stateStoring = this.processCodesSelectGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.processCodesSelectGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    insertSingleProcessCode(): void {
        let processCapabilityObject: GProcessCodes = {
            "processCode":      this.newProcessCode.toUpperCase(),
            "businessUnit":     this.userData.businessUnit
        };
        let rowData: GProcessCodes[] = [];
        rowData.push(processCapabilityObject);
        this.insertProcessCodes(rowData, true);
    }

    insertProcessCodes(rowData?: GProcessCodes[], insertingSingle?: boolean): void {
        // TODO: Fix hlog usage - $log.info('insertTask');
        let selectedRows: GProcessCodes[] = null;
        if (insertingSingle) {
            selectedRows = rowData;
        } else {
            selectedRows = this.processCodesSelectGrid().getGridInstance().getSelectedRowsData();
        }
        if (!selectedRows) {
            return;
        }
        let existingProcessCodes: string[] = this.smProcessCapabilityGridData().map(process => process.processCode);
        let hasDuplicate: boolean = false;
        for (let row of selectedRows) {
            let processCapabilityObject: ProcessCapabilityDTO = {
                "srPCodesPk":          0,
                "processCode":         row.processCode,
                "supplierNumber":      this.domain.currentSupplier.supplier,
                "siteCode":            this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
                "addDate":             null,
                "status":              null,
                "statusDescription":   null,
                "loginId":             this.userData.loginId,
                "rstatus":             "A",
                "businessUnit":        this.userData.businessUnit,
                "processMtsn":         0,
                "attachmentGrp":       0,
                "origBusinessUnit":    row.businessUnit,
                "processDescription":  row.processDesc,
                "commentsText":        null,
                "commentsRevised":     false,
                "isAttachmentRevised": false,
                "processSpec":         row.processSpec,
                "processSRev":         row.processSRev,
                "processCategory":     row.processCategory,
                "processIntS":         row.processIntS,
                "processIntSRev":      row.processIntSRev
            };
            let isDuplicate: boolean = existingProcessCodes.indexOf(processCapabilityObject.processCode) != -1;
            if (!isDuplicate) {
                this.smProcessCapabilityGridData.update(data => [...data, processCapabilityObject]);
            } else {
                hasDuplicate = true;
            }
        }
        if (hasDuplicate) {
            this.showMessageBox('DUPLICATE_PROCESS_CODE_ERROR', MESSAGE_DIALOG_BOX.OK);
        }
        this.saveProcessCapabilityNew(true);
    }

    saveProcessCapabilityNew(hideLoadPanel: boolean): void {
        // TODO: Fix hlog usage - $log.info('saveTaskPlans');
        this.fillMemoText();
        let request: ProcessCapabilityUpdateRequestDTO = {
            "loginId":             this.userData.loginId,
            "businessUnit":        this.userData.businessUnit,
            "supplierNumber":      this.domain.currentSupplier.supplier,
            "siteCode":            this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "processCapabilities": this.smProcessCapabilityGridData()
        };
        this.smProcessCapabilityService.saveProcessCapability(request, hideLoadPanel).subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.smProcessCapabilityGridData.update(data => data.slice(0, -1));
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    if (data.messageType == 'INFO' && data.success) {
                        this.updateDmWhereUsedList();
                        this.smProcessCapabilityGridData.set(data.supplierProcessCapabilities);
                        this.smProcessCapabilityGridDataCopy = lodash.cloneDeep(this.smProcessCapabilityGridData());
                    }
                } else {
                    if (data.success) { 
                        this.updateDmWhereUsedList();
                        this.smProcessCapabilityGridData.set(data.supplierProcessCapabilities);
                        this.smProcessCapabilityGridDataCopy = lodash.cloneDeep(this.smProcessCapabilityGridData());
                    }
                }
            });
    }

    updateDmWhereUsedList(): void {
        const commentSettings = this.commentAttachment().settings();
        this.commentAttachSettings = {
            ...commentSettings,
            prevAttachGrp: commentSettings.attachmentGrp,
            dmWhereUsedDTOList: []
        };
        for (let savedRow of this.smProcessCapabilityGridData()) {
            let prevRow = this.smProcessCapabilityGridDataCopy?.find(row => row.srPCodesPk == savedRow.srPCodesPk);
            let additionalDmWhereUsedData: AdditionalDmWhereUsedData = {
                paramTypeCode: null,
                partAssetNum: savedRow.processCode,
                critTaskSerial: null,
                attachBarName: "Process Capability Comments",
                seqSuppNum: this.domain.currentSupplier.supplier
            }
            if (!prevRow || savedRow.attachmentGrp != prevRow.attachmentGrp) {
                this.commentAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevRow ? prevRow.attachmentGrp : 0,
                    attachmentGrp: savedRow.attachmentGrp,
                    moduleType:    this.commentAttachSettings.moduleType,
                    businessUnit:  this.commentAttachSettings.businessUnit,
                    ...additionalDmWhereUsedData,
                });
            }
        }

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentAttachSettings],
            this.commentAttachment().attachmentService,
            this.commentAttachment().lang()
        );
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.domain.dataEdited) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.showMessageBox("WARN_ON_NAVIGATION", MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.YES) {
                            TipAttachmentBarComponent.cancelAttachmentBars(this.getAllAttachmentBars()).then(() => {
                                this.domain.dataEdited = false;
                                this.domain.isCreating = false;
                                this.cancelProcessCapability();
                                this.navigate([transitionInfo.goingToState]);
                            });
                        }
                    });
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
