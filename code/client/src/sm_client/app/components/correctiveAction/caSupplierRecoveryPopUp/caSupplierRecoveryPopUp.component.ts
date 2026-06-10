'use strict';
import BaseComponentController from '../../baseComponent.controller';
import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { caSupplierRecoverySaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caSupplierRecoverySaveRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { CaSuprecPopDetailAudit } from 'src/sm_client/app/common/dataservice/domain/caSuprecPopDetailAudit.model';
import { CaSuprecPopHeader } from 'src/sm_client/app/common/dataservice/domain/caSuprecPopHeader.model';
import { CaSuprecPopHeaderAudit } from 'src/sm_client/app/common/dataservice/domain/caSuprecPopHeaderAudit.model';
import { CaSuprecPopDetailDTO } from 'src/sm_client/app/common/dataservice/dto/caSuprecPopDetailDTO.model';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { CaClsLetterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caClsLetterRequestDTO.model';
import { map } from 'rxjs/operators';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CaLineItem } from '../correctiveActionCommon.controller';
import { ExtendedCaRecord } from '../correctiveAction.domain';
import { SupplierRecoveryDocTypeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/supplierRecoveryDocTypeResponseDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipAuditTrailComponent } from '../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import * as lodash from 'lodash';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { ContentReadyEvent } from 'devextreme/ui/data_grid';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

type DateType = "dateModified" | "dateCompleted";
interface ExtdCaSuprecPopHeader extends Omit<CaSuprecPopHeader, DateType> {
    dateModified?: any;
    dateCompleted?: any;
}

export type CaSupRecPopUpInitParamType = {
    caSupplierRecoveryPopupCodes?: SupplierRecoveryDocTypeResponseDTO[];
    caLineItem?: CaLineItem;
    caRecord?: ExtendedCaRecord;
    isStatusViewOnly?: boolean;
}

@Component({
	selector: 'ca-supplier-recovery-popUp',
	templateUrl: './caSupplierRecoveryPopUp.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        TipDateFieldModule,
        DxHtmlEditorModule,        GridComponent,
        FormsModule
    ],    
})

export class CaSupplierRecoveryPopUpComponent extends BaseComponentController implements OnInit {
	@Output() onOkClicked = new EventEmitter<void>();

    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    caSupplierRecoveryContainer: GRID_CONTAINERS_GENERIC_NAMES;
    caSupplierRecoveryGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    headerAuditGridContainer: string;
    detailAuditGridContainer: string;
    caSupplierRecoveryDetailGridData: CaSuprecPopDetailDTO[];
    caSupplierRecoveryPopupData: ExtdCaSuprecPopHeader;
    caSupplierRecoveryPopupAuditData: CaSuprecPopHeaderAudit[];
    caSupplierRecoveryDetailAuditData: CaSuprecPopDetailAudit[];
    caSupplierRecoveryPopupCodes: SupplierRecoveryDocTypeResponseDTO[];
    newRec: number;
    recordEdited: boolean;
    isSummaryRemarksModified: boolean;
    gridDataEdited: boolean;
    isItemRemarksModified: boolean;
    saveDataDisable: boolean;
    newGridRecord: boolean;
    summaryRemarksAttachmentSettings: TipAttachmentSettings;
    itemRemarksAttachmentSettings: TipAttachmentSettings;
    selectedRecordIndex: number;
    selectedRecord: CaSuprecPopDetailDTO;
    disableDeleteButton: boolean;
    @ViewChild("itemRemarksMemoContainer") itemRemarksMemoContainerComponent: DxHtmlEditorComponent;
    @ViewChild("summaryRemarksMemoContainer") summaryRemarksMemoContainerComponent: DxHtmlEditorComponent;
    @ViewChild("summaryRemarksAttachmentComponent") summaryRemarksAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("itemRemarksAttachmentComponent") itemRemarksAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('caSupplierRecoveryGrid') caSupplierRecoveryDataGrid: GridComponent;
    isStatusViewOnly: boolean;
    caLineItem: CaLineItem;
    caRecord: ExtendedCaRecord;
    caSupplierRecoveryGridConfig: TipGridConfig<CaSuprecPopDetailDTO>;
    isRecordReadOnly: boolean;
    summaryRemarks: string;
    defaultDocumentType: string;
    itemSpecificRemarks: string;
    selectedRecordCopy: CaSuprecPopDetailDTO;
    gridDataCopyBeforeInserting: CaSuprecPopDetailDTO[];
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    caSupplierRecoveryGridHelper: GridHelper;
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }

    constructor(tipSharedService: TipSharedService, router: Router) {
        super("caSupplierRecoveryPopup", tipSharedService.angularDataService, tipSharedService.navigationService, null, tipSharedService, router);

        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
    }

    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.caSupplierRecoveryPopupData = {};
        this.selectedRecord = {};
    }

    configure() {
        this.caSupplierRecoveryContainer = GRID_CONTAINERS_GENERIC_NAMES.POP_UP_78_SUPPLIER_RECOVERY_CONTAINER;
        this.caSupplierRecoveryGenericName = GRID_CONTAINERS_GENERIC_NAMES.POP_UP_78_SUPPLIER_RECOVERY_GENERIC_NAME;
        this.headerAuditGridContainer = 'headerAuditGridContainer';
        this.detailAuditGridContainer = 'detailAuditGridContainer';
        this.caSupplierRecoveryGridHelper = new GridHelper(this.angularDataService, this.caSupplierRecoveryContainer, this.caSupplierRecoveryGenericName, this.caSupplierRecoveryDataGrid.getGridInstance());
        this.caSupplierRecoveryPopupCodes = this.caSupplierRecoveryPopupCodes;
        this.caSupplierRecoveryGridConfig = this.getCaSupplierRecoveryPopUpGridConfig();
        this.caSupplierRecoveryDetailGridData = [];
        this.caSupplierRecoveryPopupData = {}
        this.caSupplierRecoveryPopupAuditData = [];
        this.caSupplierRecoveryDetailAuditData = [];
        this.newRec = 0;
        this.recordEdited = false;
        this.isSummaryRemarksModified = false;
        this.gridDataEdited = false;
        this.isItemRemarksModified = false;
        this.saveDataDisable = true;
        this.newGridRecord = false;
        this.isRecordReadOnly = this.isStatusViewOnly;
        this.getPopupData();
        this.initializeAttachmentBars();
        this.setSummaryRemarksConfig();
        this.setItemRemarksConfig();
    }

    initializeAttachmentBars() {
        this.summaryRemarksAttachmentSettings = {
            "isViewOnly":          this.isRecordReadOnly,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.summaryRemarksAttachmentSettings);

        this.itemRemarksAttachmentSettings = {
            "isViewOnly":          this.isRecordReadOnly,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.itemRemarksAttachmentSettings);

    }

    clickCaSupplierRecoveryPopUpOkFunction(): void {
        if (!this.gridDataEdited && this.recordEdited) {
            this.caSupplierRecoveryPopupData.whoModified = this.userData.loginId;
            this.caSupplierRecoveryPopupData.dateCompleted = dateToFrmtDate(this.caSupplierRecoveryPopupData.dateCompleted);
            let params: caSupplierRecoverySaveRequestDTO = {
                "caSupplierRecoveryPopupData": this.caSupplierRecoveryPopupData,
                "isSummaryRemarksModified":    this.isSummaryRemarksModified,
                "summaryRemarks":              this.summaryRemarks,
                "casn":                        this.caLineItem.casn,
                "caLetter":                    this.caLineItem.caLetter,
                "businessUnit":                this.caLineItem.businessUnit
            };
            this.angularDataService.saveCaSupplierRecoveryPopupData(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.updateDmWhereUsedList(false);
					this.onOkClicked.emit();
                    hideModal("#caSupplierRecoveryPopUpForm");
                }
            });
        } else {
            if (this.gridDataEdited) {
                this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
            } else {
				this.onOkClicked.emit();
                hideModal("#caSupplierRecoveryPopUpForm");
            }
        }
    }

    addSupplierRecoveryRecord(): void {
        this.gridDataEdited = true;
        this.newGridRecord = true;
        this.saveDataDisable = false;
        let today = new Date();
        let params = {
            "casn":              this.caLineItem.casn,
            "caLetter":          this.caLineItem.caLetter,
            "referenceDocument": "",
            "documentType":      this.defaultDocumentType,
            "dateAdded":         dateToFrmtDate( today ),
            "description":       "",
            "enteredBy":         this.userData.loginId,
            "laborHours":        null,
            "laborRate":         null,
            "laborCost":         null,
            "otherCost":         null,
            "materialCost":      null,
            "totalCost":         null,
            "recoveryStatus":    "I",
            "RecoveredAmount":   "",
            "processedBy":       "",
            "dateProcessed":     null,
            "businessUnit":      this.caLineItem.businessUnit,
            "enteredByName":     this.userData.firstName + ' ' + this.userData.lastName,
            "itemMtsn":          0,
            "itemAttachmentGrp": 0,
            "supplier":          this.caRecord.caSupplier,
            "siteCode":          this.caRecord.siteCode,
            "canumber":          this.caRecord.canumber
        };
        this.caSupplierRecoveryDetailGridData.push(params);
        this.selectedRecordIndex = this.caSupplierRecoveryDetailGridData.length - 1;
        this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
        this.newRec = this.selectedRecordIndex;
        let dataGrid = this.caSupplierRecoveryDataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRecordIndex]);
    }

    confirmDeleteSupplierRecoveryRecord(): void {
        let warningMessage: string =  this.getVariMessage("DELETE_REC_YES_NO");
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSupplierRecoveryRecord();
                }
            });
    }

    deleteSupplierRecoveryRecord(): void {
        let tempDateCompleted: string | Date = "";
        let tempAttachGrp: number = null;
        let tempSummaryRemarks: string = "";
        if (this.recordEdited) {
            tempDateCompleted = this.caSupplierRecoveryPopupData.dateCompleted;
            tempAttachGrp = this.caSupplierRecoveryPopupData.summaryAttachmentGrp;
            tempSummaryRemarks = this.summaryRemarks;
        }
        let params: caSupplierRecoverySaveRequestDTO = {
            "supplierRecoveryDetailRecord": this.selectedRecord,
            "casn":                         this.caLineItem.casn,
            "caLetter":                     this.caLineItem.caLetter,
            "businessUnit":                 this.caLineItem.businessUnit,
            "isDeleting":                   true
        };
        this.angularDataService.saveCaSupplierRecoveryPopupData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.caSupplierRecoveryPopupData = data.caSupplierRecoveryPopupHeaderData || {};
                this.caSupplierRecoveryDetailGridData = data.caSupplierRecoveryPopupDetailData;
                this.caSupplierRecoveryPopupAuditData = data.caSupplierRecoveryPopupHeaderAuditData;
                this.caSupplierRecoveryDetailAuditData =  data.caSupplierRecoveryPopupDetailAuditData;
                let dataGrid = this.caSupplierRecoveryDataGrid.getGridInstance();
                dataGrid.refresh();
                dataGrid.repaint();
                if (this.caSupplierRecoveryDetailGridData.length > 0) {
                    if (this.selectedRecordIndex == 0) {
                        this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                    } else {
                        this.selectedRecordIndex--;
                        this.newRec = this.selectedRecordIndex;
                        this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                    }
                    let dataGrid = this.caSupplierRecoveryDataGrid.getGridInstance();
                    dataGrid.selectRows([this.selectedRecord], false);
                }
                if (this.recordEdited) {
                    this.caSupplierRecoveryPopupData.dateCompleted = tempDateCompleted;
                    this.caSupplierRecoveryPopupData.summaryAttachmentGrp = tempAttachGrp;
                    this.summaryRemarks = tempSummaryRemarks;
                } else {
                    this.caSupplierRecoveryPopupData.dateCompleted = frmtDateToDate(this.caSupplierRecoveryPopupData.dateCompleted);
                }
            }
        });
    }

    saveUpdateSupplierRecoveryRecord(): void {
        if (this.selectedRecord.referenceDocument && this.selectedRecord.referenceDocument != null && ((this.selectedRecord.documentType && this.selectedRecord.documentType == null) || !this.selectedRecord.documentType)) {
            this.showWarningMessage("DOC_TYPE_REQUIRED_IF_REF_DOC_VALUE");
        } else if (this.selectedRecord.recoveryStatus == "R" && ((this.selectedRecord.recoveredAmount && this.selectedRecord.recoveredAmount == 0) || !this.selectedRecord.recoveredAmount)) {
            this.showWarningMessage("RECOVERED_AMT_REQUIRED_FOR_RECOVERY");
        } else if (this.selectedRecord.laborHours && this.selectedRecord.laborHours > 0 && ((this.selectedRecord.laborRate && this.selectedRecord.laborRate == 0) || !this.selectedRecord.laborRate)) {
            this.showWarningMessage("LABOR_RATE_REQUIRED_FOR_LABOR_HOURS");
        } else {
            let tempDateCompleted: string | Date = "";
            let tempAttachGrp: number = null;
            let tempSummaryRemarks = "";
            if (this.recordEdited) {
                tempDateCompleted = this.caSupplierRecoveryPopupData.dateCompleted;
                tempAttachGrp = this.caSupplierRecoveryPopupData.summaryAttachmentGrp;
                tempSummaryRemarks = this.summaryRemarks;
            }
            this.selectedRecord.whoModified = this.userData.loginId;
            this.newRec = this.selectedRecordIndex;
            let params = {
                "supplierRecoveryDetailRecord": this.selectedRecord,
                "casn":                         this.caLineItem.casn,
                "caLetter":                     this.caLineItem.caLetter,
                "businessUnit":                 this.caLineItem.businessUnit,
                "isDeleting":                   false,
                "isItemRemarksModified":        this.isItemRemarksModified,
                "itemSpecificRemarks":          this.itemSpecificRemarks
            };
            this.angularDataService.saveCaSupplierRecoveryPopupData(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.updateDmWhereUsedList(true);
                    this.gridDataEdited = false;
                    this.isItemRemarksModified = false;
                    this.newGridRecord = false;
                    this.saveDataDisable = true;
                    this.caSupplierRecoveryPopupData = data.caSupplierRecoveryPopupHeaderData || {};
                    this.caSupplierRecoveryDetailGridData = data.caSupplierRecoveryPopupDetailData;
                    this.caSupplierRecoveryPopupAuditData = data.caSupplierRecoveryPopupHeaderAuditData;
                    this.caSupplierRecoveryDetailAuditData =  data.caSupplierRecoveryPopupDetailAuditData;
                    let dataGrid = this.caSupplierRecoveryDataGrid.getGridInstance();
                    dataGrid.refresh();
                    dataGrid.repaint();
                    if (this.caSupplierRecoveryDetailGridData.length > 0) {
                        this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                        let dataGrid = this.caSupplierRecoveryDataGrid.getGridInstance();
                        dataGrid.selectRows([this.selectedRecord], false);
                    }
                    if (this.recordEdited) {
                        this.caSupplierRecoveryPopupData.dateCompleted = tempDateCompleted;
                        this.caSupplierRecoveryPopupData.summaryAttachmentGrp = tempAttachGrp;
                        this.summaryRemarks = tempSummaryRemarks;
                    } else {
                        this.caSupplierRecoveryPopupData.dateCompleted = frmtDateToDate(this.caSupplierRecoveryPopupData.dateCompleted);
                    }
                }
            });
        }
    }

    rowCancelChanges(): void {
        if (this.newGridRecord == true) {
            this.caSupplierRecoveryDetailGridData.splice(this.selectedRecordIndex, 1);
            if (this.caSupplierRecoveryDetailGridData.length > 0) {
                if (this.selectedRecordIndex == 0) {
                    this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                } else {
                    this.selectedRecordIndex--;
                    this.newRec = this.selectedRecordIndex;
                    this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                }
                let dataGrid = this.caSupplierRecoveryDataGrid.getGridInstance();
                dataGrid.selectRows([this.selectedRecord], false);
            }
        } else {
            this.selectedRecord = this.selectedRecordCopy;
            this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex] = this.selectedRecordCopy;
        }

        this.gridDataEdited = false;
        this.newGridRecord = false;
        this.saveDataDisable = true;
        this.isItemRemarksModified = false;
    }

    showWarningMessage(message?: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }

    getPopupData(): void {
        let params: CaClsLetterRequestDTO = {
            "casn":         this.caLineItem.casn,
            "caLetter":     this.caLineItem.caLetter,
            "businessUnit": this.caLineItem.businessUnit
        };
        this.angularDataService.getCaSupplierRecoveryPopupData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.caSupplierRecoveryPopupData = data.caSupplierRecoveryPopupHeaderData || {};
                this.caSupplierRecoveryDetailGridData = data.caSupplierRecoveryPopupDetailData;
                this.caSupplierRecoveryPopupAuditData = data.caSupplierRecoveryPopupHeaderAuditData;
                this.caSupplierRecoveryDetailAuditData =  data.caSupplierRecoveryPopupDetailAuditData;
                let dataGrid = this.caSupplierRecoveryDataGrid.getGridInstance();
                dataGrid.refresh();
                dataGrid.repaint();
                if (isObjectNullOrEmpty(this.caSupplierRecoveryPopupData)) {
                    this.caSupplierRecoveryPopupData = {
                        "casn":               this.caLineItem.casn,
                        "caLetter":           this.caLineItem.caLetter,
                        "canumber":           this.caRecord.canumber,
                        "supplier":           this.caRecord.caSupplier,
                        "siteCode":           this.caRecord.siteCode,
                        "businessUnit":       this.caLineItem.businessUnit,
                        "totalCostIncurred":  0,
                        "recoveryPct":        0,
                        "totalLaborCost":     0,
                        "totalMaterial":      0,
                        "totalCostRecovered": 0,
                        "totalLabor":         0,
                        "totalOther":         0
                    };
                    this.recordEdited = true;
                } else {
                    this.summaryRemarksAttachmentSettings.attachmentGrp = this.caSupplierRecoveryPopupData.summaryAttachmentGrp;
                    this.setupAttachBars(this.summaryRemarksAttachmentSettings);
                }
                // this.caSupplierRecoveryPopupData.dateCompleted = frmtDateToDate(this.caSupplierRecoveryPopupData.dateCompleted);
                if (this.caSupplierRecoveryPopupCodes.length == 0) {
                    this.showWarningMessage("NO_DOCUMENT_TYPE_CODES_EXIST");
                    this.isRecordReadOnly = true;
                }
                this.getDefaultDocumentType();
                this.loadSummaryRemarks();
            }
        });
    }

    getDefaultDocumentType(): void {
        this.defaultDocumentType = "";
        for (let i = 0; i < this.caSupplierRecoveryPopupCodes.length; i++) {
            if (this.caSupplierRecoveryPopupCodes[i].isDefault == "T") {
                this.defaultDocumentType = this.caSupplierRecoveryPopupCodes[i].codeId;
            }
        }
    }

    recordIsEdited(): void {
        this.recordEdited = true;
    }

    saveSummaryRemarksAttachment(attachmentGrp: number): void {
        this.caSupplierRecoveryPopupData.summaryAttachmentGrp = attachmentGrp;
        this.recordEdited = true;
    }

    saveItemRemarksAttachment(attachmentGrp: number): void {
        this.selectedRecord.itemAttachmentGrp = attachmentGrp;
        this.gridDataEdited = true;
        this.saveDataDisable = false;
    }

    loadSummaryRemarks(): void {
        if (this.caSupplierRecoveryPopupData && this.caSupplierRecoveryPopupData.summaryMtsn > 0) {
            let params = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.caSupplierRecoveryPopupData.summaryMtsn,
                "businessUnit": this.caLineItem.businessUnit
            };

            this.angularDataService.getMemoText(params).pipe(map(response => response.body)).subscribe( data => {
                this.summaryRemarks = data.text;
            });
        }
    }

    loadItemRemarks(mtsn): void {
        let params = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.caLineItem.businessUnit
        };

        this.angularDataService.getMemoText(params).pipe(map(response => response.body)).subscribe( data => {
            this.itemSpecificRemarks = data.text;
        });
    }

    itemRemarksTextUpdated(): void {
        this.isItemRemarksModified = true;
        this.gridDataEdited = true;
        this.saveDataDisable = false;
    }

    setItemRemarksConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.itemRemarksTextUpdated();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.itemRemarksMemoContainerComponent, editorConfig);
    }

    setSummaryRemarksConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.summaryRemarksTextUpdated();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.summaryRemarksMemoContainerComponent, editorConfig);
    }

    summaryRemarksTextUpdated(): void {
        this.isSummaryRemarksModified = true;
        this.recordEdited = true;
    }

    getCaSupplierRecoveryPopUpGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.caSupplierRecoveryContainer); //Load default config from Grid Component
        gridConfig.columns = this.getCaSupplierRecoveryPopUpGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 250;
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            if(this.caSupplierRecoveryDetailGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && !this.newRec) {
                    e.component.selectRowsByIndexes([0]);
                    this.selectedRecordIndex = 0;
                    this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                } else {
                    if (this.gridDataEdited == false) {
                        e.component.selectRowsByIndexes([this.newRec]);
                        this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.newRec];
                    }
                }
            } else {
                this.selectedRecordIndex = -1;
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (this.gridDataEdited == false) {
                let currentSelectedRecord = this.caSupplierRecoveryDetailGridData.filter(record => {
                    return record.caSuprecPopDetailPk === e.selectedRowsData[0].caSuprecPopDetailPk;
                });
                this.selectedRecordIndex = this.caSupplierRecoveryDetailGridData.indexOf(currentSelectedRecord[0]);
                this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                if (e.selectedRowKeys.length > 0) {
                    e.component.byKey(e.selectedRowKeys[0]).then(keyData => {
                        if (keyData.itemMtsn != null && keyData.itemMtsn != 0) {
                            this.loadItemRemarks(keyData.itemMtsn);
                        } else {
                            this.itemSpecificRemarks = "";
                        }

                        this.itemRemarksAttachmentSettings.attachmentGrp = keyData.itemAttachmentGrp;
                        this.setupAttachBars(this.itemRemarksAttachmentSettings);
                    });
                } else {
                    this.itemSpecificRemarks = "";
                    this.itemRemarksAttachmentSettings.attachmentGrp = 0;
                    this.setupAttachBars(this.itemRemarksAttachmentSettings);
                }
            } else {
                e.component.selectRowsByIndexes([this.selectedRecordIndex]);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
            } else {
                this.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != this.userData.businessUnit) || this.isRecordReadOnly ) {
                this.disableDeleteButton = true;
                e.component.columnOption("referenceDocument", "allowEditing", false);
                e.component.columnOption("documentType", "allowEditing", false);
                e.component.columnOption("description", "allowEditing", false);
                e.component.columnOption("laborHours", "allowEditing", false);
                e.component.columnOption("laborRate", "allowEditing", false);
                e.component.columnOption("otherCost", "allowEditing", false);
                e.component.columnOption("materialCost", "allowEditing", false);
                e.component.columnOption("recoveryStatus", "allowEditing", false);
                e.component.columnOption("recoveredAmount", "allowEditing", false);
                e.component.columnOption("processedBy", "allowEditing", false);
                e.component.columnOption("dateProcessed", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("referenceDocument", "allowEditing", true);
                e.component.columnOption("documentType", "allowEditing", true);
                e.component.columnOption("description", "allowEditing", true);
                e.component.columnOption("laborHours", "allowEditing", true);
                e.component.columnOption("laborRate", "allowEditing", true);
                e.component.columnOption("otherCost", "allowEditing", true);
                e.component.columnOption("materialCost", "allowEditing", true);
                e.component.columnOption("recoveryStatus", "allowEditing", true);
                e.component.columnOption("recoveredAmount", "allowEditing", true);
                e.component.columnOption("processedBy", "allowEditing", true);
                e.component.columnOption("dateProcessed", "allowEditing", true);
            }
            if (this.gridDataEdited == false) {
                this.newRec = this.caSupplierRecoveryDetailGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([this.newRec]);
            }
            this.selectedRecordCopy = lodash.cloneDeep(this.selectedRecord);
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            let index = this.caSupplierRecoveryDetailGridData.indexOf(e.data);
            if (this.gridDataEdited == true && index != this.selectedRecordIndex) {
                e.cancel = true;
            }
            this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.caSupplierRecoveryDetailGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns,  (index, col) => {
                if (col.dataField === 'recoveryStatus') {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'I', "value": 'In-Process' },
                            { "key": 'R', "value": 'Recovered' },
                            { "key": 'N', "value": 'Not Recovered' }
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if (col.dataField === 'documentType') {
                    col.lookup = {
                        "dataSource":  this.caSupplierRecoveryPopupCodes,
                        "valueExpr":   'codeId',
                        "displayExpr": (item) => {
                            if (item) {
                                return item.codeId + (item.codeDesc ? " - " + item.codeDesc : "");
                            }
                        }
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);

            if (e.dataField == "recoveryStatus") {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.recoveryStatus = args.value ? args.value.toUpperCase() : "";
                    e.row.data.processedBy = this.userData.loginId;
                    let today = new Date();
                    e.row.data.dateProcessed = this.angularDataService.dateToFrmtDate( today );
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == "dateProcessed") {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.dateProcessed = args.value ? this.angularDataService.dateToFrmtDate( args.value ) : null;
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == "referenceDocument") {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.referenceDocument = args.value ? args.value.toUpperCase() : "";
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == "processedBy") {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.processedBy = args.value ? args.value.toLowerCase() : "";
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == 'laborHours') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.laborHours = this.roundNumberToTwoDecimalPlace(args.value);
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == 'laborRate') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.laborRate = this.roundNumberToTwoDecimalPlace(args.value);
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == 'otherCost') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.otherCost = this.roundNumberToTwoDecimalPlace(args.value);
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == 'materialCost') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.materialCost = this.roundNumberToTwoDecimalPlace(args.value);
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            }  else if (e.dataField == 'recoveredAmount') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.recoveredAmount = this.roundNumberToTwoDecimalPlace(args.value);
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else {
                let onValueChanged = e.editorOptions.onValueChanged;
                e.editorOptions.onValueChanged = (args) => {
                    onValueChanged(args);
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            }
        };
        gridConfig.stateStoring = this.caSupplierRecoveryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.caSupplierRecoveryGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    roundNumberToTwoDecimalPlace(number) {
        return Math.round((number +  Number.EPSILON) * 100) / 100;
    }
    // these all method is used in html but no implemented in componenet. so we add these placeholder methods
    viewHeaderHistory(){}
    allowPrev(){ 
        return !this.recordEdited && this.selectedRecordIndex > 0;
    }
    allowNext(){ 
        return !this.recordEdited && this.caSupplierRecoveryDetailGridData && (this.selectedRecordIndex < this.caSupplierRecoveryDetailGridData.length - 1); 
    }
    firstRecord(){
        this.selectedRecordIndex = 0;
        this.setRecord(this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex]);
    }
    prevRecord(){
        this.selectedRecordIndex--;
        this.setRecord(this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex]);
    }
    nextRecord(){
        this.selectedRecordIndex++;
        this.setRecord(this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex]);
    }
    lastRecord(){
        this.selectedRecordIndex = this.caSupplierRecoveryDetailGridData.length - 1;
        this.setRecord(this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex]);
    }

    showAuditTrail(): void {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("CA_SUPREC", this.caSupplierRecoveryPopupData.casn, this.caSupplierRecoveryPopupData.businessUnit)
            })
    }

    getCaSupplierRecoveryPopUpGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'left',
                "dataField": 'referenceDocument',
                "caption":   lang['REFERENCE_DOCUMENT']
            },
            {
                "alignment": 'center',
                "dataField": 'documentType',
                "caption":   lang['DOCUMENT_TYPE']
            },
            {
                "alignment":    'center',
                "dataField":    'dateAdded',
                "dataType":     'date',
                "caption":      lang['DATE_ADDED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment":    'center',
                "dataField":    'enteredBy',
                "caption":      lang['ENTERED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'enteredByName',
                "caption":      lang['ENTERED_BY_NAME'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'laborHours',
                "dataType":  'number',
                "caption":   lang['LABOR_HOURS'],
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment": 'center',
                "dataField": 'laborRate',
                "dataType":  'number',
                "caption":   lang['LABOR_RATE'],
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment":    'center',
                "dataField":    'laborCost',
                "dataType":     'number',
                "caption":      lang['LABOR_COST'],
                "allowEditing": false,
                "cssClass":     'readonly',
                "format":       {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment": 'center',
                "dataField": 'otherCost',
                "dataType":  'number',
                "caption":   lang['OTHER_COST'],
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment": 'center',
                "dataField": 'materialCost',
                "dataType":  'number',
                "caption":   lang['MATERIAL_COST'],
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment":    'center',
                "dataField":    'totalCost',
                "dataType":     'number',
                "caption":      lang['TOTAL_COST'],
                "allowEditing": false,
                "cssClass":     'readonly',
                "format":       {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment": 'center',
                "dataField": 'recoveryStatus',
                "caption":   lang['RECOVERY_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'recoveredAmount',
                "dataType":  'number',
                "caption":   lang['RECOVERED_AMOUNT'],
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment": 'center',
                "dataField": 'dateProcessed',
                "dataType":  'date',
                "caption":   lang['DATE_PROCESSED']
            },
            {
                "alignment": 'center',
                "dataField": 'processedBy',
                "caption":   lang['PROCESSED_BY']
            }
        ];
        return columns;
    }

    showCaSupplierRecoveryPopUp(param: CaSupRecPopUpInitParamType) {
        showModal("#caSupplierRecoveryPopUpForm");
        this.caSupplierRecoveryPopupCodes = param.caSupplierRecoveryPopupCodes;
        this.caLineItem = param.caLineItem;
        this.caRecord = param.caRecord;
        this.isStatusViewOnly = param.isStatusViewOnly;
        this.caSupplierRecoveryPopupData = {};
        this.selectedRecord = {};
        this.summaryRemarks = null;
        this.configure();
    }

    setRecord(record: any) {
        this.selectedRecord = record;
        //this.getPopupData();
        let dataGrid = this.caSupplierRecoveryDataGrid.getGridInstance();
        dataGrid.selectRows(record, false);
    }

    setCurrentSelectedRecord(currentSelectedRecord: any) {
        this.selectedRecord = currentSelectedRecord;
    }

    disableAddSupplierRecoveryButton() {
        return this.isRecordReadOnly || this.gridDataEdited == true;
    }

    disableRemoveSupplierRecoveryButton() {
        return this.disableDeleteButton || this.isRecordReadOnly || this.gridDataEdited == true;
    }

    disableOkButton() {
        return this.isRecordReadOnly;
    }

    updateDmWhereUsedList(itemRemarks: boolean): void {
        if (itemRemarks) {
            const itemSettings = this.itemRemarksAttachmentComponent.settings();
            this.itemRemarksAttachmentSettings = {
                ...itemSettings,
                prevAttachGrp: itemSettings.attachmentGrp,
                attachmentGrp: this.selectedRecord.itemAttachmentGrp
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.itemRemarksAttachmentSettings],
                this.itemRemarksAttachmentComponent.attachmentService,
                this.itemRemarksAttachmentComponent.lang()
            );
        } else {
            const summarySettings = this.summaryRemarksAttachmentComponent.settings();
            this.summaryRemarksAttachmentSettings = {
                ...summarySettings,
                prevAttachGrp: summarySettings.attachmentGrp,
                attachmentGrp: this.caSupplierRecoveryPopupData.summaryAttachmentGrp
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.summaryRemarksAttachmentSettings],
                this.summaryRemarksAttachmentComponent.attachmentService,
                this.summaryRemarksAttachmentComponent.lang()
            );
        }
    }
}

