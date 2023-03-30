// LINT_TAG 8648B7BCD68EC05DC4E1CD83AB498EF824D9A853CB5AF3FED2FB20256A403F75
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import Enums from '../../common/enums';
import ComponentController from '../../components.controller';
import BaseComponentController from '../../baseComponent.controller';
import { AfterViewInit, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import angular from 'angular';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MessageDialogBoxAngularService } from '../../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { caSupplierRecoverySaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caSupplierRecoverySaveRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { CaSuprecPopDetailAudit } from 'src/sm_client/app/common/dataservice/domain/caSuprecPopDetailAudit.model';
import { CaSuprecPopHeader } from 'src/sm_client/app/common/dataservice/domain/caSuprecPopHeader.model';
import { CaSuprecPopHeaderAudit } from 'src/sm_client/app/common/dataservice/domain/caSuprecPopHeaderAudit.model';
import { CaSuprecPopDetailDTO } from 'src/sm_client/app/common/dataservice/dto/caSuprecPopDetailDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { CaClsLetterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caClsLetterRequestDTO.model';
import { map } from 'rxjs/operators';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';

type DateType = "dateModified" | "dateCompleted";
interface ExtdCaSuprecPopHeader extends Omit<CaSuprecPopHeader, DateType> {
    dateModified?: any;
    dateCompleted?: any;
}

export class CaSupplierRecoveryPopUpComponent extends BaseComponentController implements OnInit {
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxAngularService;
    caSupplierRecoveryContainer: GRID_CONTAINERS_GENERIC_NAMES;
    caSupplierRecoveryGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    headerAuditGridContainer: string;
    detailAuditGridContainer: string;
    caSupplierRecoveryGridConfig: any;
    headerAuditGridConfig: any;
    caSupplierRecoveryDetailGridData: CaSuprecPopDetailDTO[];
    caSupplierRecoveryPopupData: ExtdCaSuprecPopHeader;
    caSupplierRecoveryPopupAuditData: CaSuprecPopHeaderAudit[];
    caSupplierRecoveryDetailAuditData: CaSuprecPopDetailAudit[];
    caSupplierRecoveryPopupCodes: any;
    newRec: number;
    recordEdited: boolean;
    isSummaryRemarksModified: boolean;
    gridDataEdited: boolean;
    isItemRemarksModified: boolean;
    saveDataDisable: boolean;
    newGridRecord: boolean;
    isRecordReadOnly: any;
    summaryRemarksAttachmentSettings: any;
    summaryRemarksAttachmentAuditSettings: any;
    itemRemarksAttachmentSettings: any;
    itemRemarksAttachmentAuditSettings: any;
    summaryRemarks: any;
    defaultDocumentType: any;
    selectedRecordIndex: number;
    selectedRecord: any;
    itemSpecificRemarks: any;
    selectedRecordCopy: any;
    summaryRemarksAudit: any;
    itemSpecificRemarksAudit: any;
    disableDeleteButton: boolean;
    gridDataCopyBeforeInserting: any[];
    selectedHeaderAudit: any;
    @ViewChild("itemRemarksMemoContainer") itemRemarksMemoContainerComponent: DxHtmlEditorComponent;
    @ViewChild("summaryRemarksMemoContainer") summaryRemarksMemoContainerComponent: DxHtmlEditorComponent;
    @ViewChild("summaryRemarksAttachmentComponent") summaryRemarksAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("itemRemarksAttachmentComponent") itemRemarksAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('caSupplierRecoveryGrid') caSupplierRecoveryDataGrid: GridComponent;

    constructor(tipSharedService: TipSharedService) {
        super( "caSupplierRecoveryPopup", tipSharedService.dataService, tipSharedService.uiRouter, null, tipSharedService );

        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
        this.angularDataService = tipSharedService.angularDataService;
    }

    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
    }


    configure() {
        this.caSupplierRecoveryContainer = GRID_CONTAINERS_GENERIC_NAMES.POP_UP_78_SUPPLIER_RECOVERY_CONTAINER;
        this.caSupplierRecoveryGenericName = GRID_CONTAINERS_GENERIC_NAMES.POP_UP_78_SUPPLIER_RECOVERY_GENERIC_NAME;
        this.headerAuditGridContainer = 'headerAuditGridContainer';
        this.detailAuditGridContainer = 'detailAuditGridContainer';
        this.caSupplierRecoveryPopupCodes = parentScope.caSupplierRecoveryPopupCodes;
        this.caSupplierRecoveryGridConfig = this.getCaSupplierRecoveryPopUpGridConfig();
        this.headerAuditGridConfig = this.getCaSupplierRecoveryPopUpHeaderAuditGridConfig();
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
        this.isRecordReadOnly = parentScope.isStatusViewOnly;
        this.getPopupData();
        this.initializeAttachmentBars();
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
        parentScope.setupAttachBars(this.summaryRemarksAttachmentSettings);

        this.summaryRemarksAttachmentAuditSettings = {
            "isViewOnly":          true,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        parentScope.setupAttachBars(this.summaryRemarksAttachmentAuditSettings);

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
        parentScope.setupAttachBars(this.itemRemarksAttachmentSettings);

        this.itemRemarksAttachmentAuditSettings = {
            "isViewOnly":          true,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        parentScope.setupAttachBars(this.itemRemarksAttachmentAuditSettings);
    }


    clickCaSupplierRecoveryPopUpOkFunction(): void {
        if (!this.gridDataEdited && this.recordEdited) {
            this.caSupplierRecoveryPopupData.whoModified = this.userData.loginId;
            this.caSupplierRecoveryPopupData.dateCompleted = this.angularDataService.dateToFrmtDate(this.caSupplierRecoveryPopupData.dateCompleted);
            let params: caSupplierRecoverySaveRequestDTO = {
                "caSupplierRecoveryPopupData": this.caSupplierRecoveryPopupData,
                "isSummaryRemarksModified":    this.isSummaryRemarksModified,
                "summaryRemarks":              this.summaryRemarks,
                "casn":                        parentScope.caLineItem.casn,
                "caLetter":                    parentScope.caLineItem.caLetter,
                "businessUnit":                parentScope.caLineItem.businessUnit
            };
            this.angularDataService.saveCaSupplierRecoveryPopupData(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    hideModal("#caSupplierRecoveryPopUpForm");
                }
            });
        } else {
            if (this.gridDataEdited) {
                this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
            } else {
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
            "casn":              parentScope.caLineItem.casn,
            "caLetter":          parentScope.caLineItem.caLetter,
            "referenceDocument": "",
            "documentType":      this.defaultDocumentType,
            "dateAdded":         this.angularDataService.dateToFrmtDate( today ),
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
            "businessUnit":      parentScope.caLineItem.businessUnit,
            "enteredByName":     this.userData.firstName + ' ' + this.userData.lastName,
            "itemMtsn":          0,
            "itemAttachmentGrp": 0,
            "supplier":          parentScope.caRecord.caSupplier,
            "siteCode":          parentScope.caRecord.siteCode,
            "canumber":          parentScope.caRecord.canumber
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
        let tempSummaryRemarks: string | Date = "";
        if (this.recordEdited) {
            tempDateCompleted = this.caSupplierRecoveryPopupData.dateCompleted;
            tempAttachGrp = this.caSupplierRecoveryPopupData.summaryAttachmentGrp;
            tempSummaryRemarks = this.summaryRemarks;
        }
        let params: caSupplierRecoverySaveRequestDTO = {
            "supplierRecoveryDetailRecord": this.selectedRecord,
            "casn":                         parentScope.caLineItem.casn,
            "caLetter":                     parentScope.caLineItem.caLetter,
            "businessUnit":                 parentScope.caLineItem.businessUnit,
            "isDeleting":                   true
        };
        this.angularDataService.saveCaSupplierRecoveryPopupData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.caSupplierRecoveryPopupData = data.caSupplierRecoveryPopupHeaderData || []; //! not in dto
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
                    dataGrid.selectRows(this.selectedRecord, false);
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
                "casn":                         parentScope.caLineItem.casn,
                "caLetter":                     parentScope.caLineItem.caLetter,
                "businessUnit":                 parentScope.caLineItem.businessUnit,
                "isDeleting":                   false,
                "isItemRemarksModified":        this.isItemRemarksModified,
                "itemSpecificRemarks":          this.itemSpecificRemarks
            };
            this.angularDataService.saveCaSupplierRecoveryPopupData(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.gridDataEdited = false;
                    this.isItemRemarksModified = false;
                    this.newGridRecord = false;
                    this.saveDataDisable = true;
                    this.caSupplierRecoveryPopupData = data.caSupplierRecoveryPopupHeaderData || []; //! not in dto
                    this.caSupplierRecoveryDetailGridData = data.caSupplierRecoveryPopupDetailData;
                    this.caSupplierRecoveryPopupAuditData = data.caSupplierRecoveryPopupHeaderAuditData;
                    this.caSupplierRecoveryDetailAuditData =  data.caSupplierRecoveryPopupDetailAuditData;
                    let dataGrid = this.caSupplierRecoveryDataGrid.getGridInstance();
                    dataGrid.refresh();
                    dataGrid.repaint();
                    if (this.caSupplierRecoveryDetailGridData.length > 0) {
                        this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
                        let dataGrid = this.caSupplierRecoveryDataGrid.getGridInstance();
                        dataGrid.selectRows(this.selectedRecord, false);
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
                let dataGrid = this.caSupplierRecoveryDataGrid.getGridInstance(); //!migrate latter
                dataGrid.selectRows(this.selectedRecord, false);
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
            "casn":         parentScope.caLineItem.casn,
            "caLetter":     parentScope.caLineItem.caLetter,
            "businessUnit": parentScope.caLineItem.businessUnit
        };
        this.angularDataService.getCaSupplierRecoveryPopupData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.caSupplierRecoveryPopupData = data.caSupplierRecoveryPopupHeaderData || {};
                this.caSupplierRecoveryDetailGridData = data.caSupplierRecoveryPopupDetailData;
                this.caSupplierRecoveryPopupAuditData = data.caSupplierRecoveryPopupHeaderAuditData;
                this.caSupplierRecoveryDetailAuditData =  data.caSupplierRecoveryPopupDetailAuditData;
                let dataGrid = this.caSupplierRecoveryDataGrid.getGridInstance(); //! migrate latter
                dataGrid.refresh();
                dataGrid.repaint();
                if (isNullOrEmpty(this.caSupplierRecoveryPopupData)) {
                    this.caSupplierRecoveryPopupData = {
                        "casn":               parentScope.caLineItem.casn,
                        "caLetter":           parentScope.caLineItem.caLetter,
                        "canumber":           parentScope.caRecord.canumber,
                        "supplier":           parentScope.caRecord.caSupplier,
                        "siteCode":           parentScope.caRecord.siteCode,
                        "businessUnit":       parentScope.caLineItem.businessUnit,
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
                    parentScope.setupAttachBars(this.summaryRemarksAttachmentSettings);
                }
                this.caSupplierRecoveryPopupData.dateCompleted = frmtDateToDate(this.caSupplierRecoveryPopupData.dateCompleted);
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
                "businessUnit": parentScope.caLineItem.businessUnit
            };

            this.angularDataService.getMemoText(params).pipe(map(response => response.body)).subscribe( data => {
                this.summaryRemarks = data.text;
            });
        }
    }

    loadSummaryRemarksAudit(mtsn): void {
        let params = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": parentScope.caLineItem.businessUnit
        };

        this.angularDataService.getMemoText(params).pipe(map(response => response.body)).subscribe( data => {
            this.summaryRemarksAudit = data.text;
        });
    }

    loadItemRemarks(mtsn): void {
        let params = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": parentScope.caLineItem.businessUnit
        };

        this.angularDataService.getMemoText(params).pipe(map(response => response.body)).subscribe( data => {
            this.itemSpecificRemarks = data.text;
        });
    }

    loadItemRemarksAudit(mtsn): void {
        let params = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": parentScope.caLineItem.businessUnit
        };

        this.angularDataService.getMemoText(params).pipe(map(response => response.body)).subscribe( data => {
            this.itemSpecificRemarksAudit = data.text;
        });
    }

    
    itemRemarksTextUpdated(): void {
        this.isItemRemarksModified = true;
        this.gridDataEdited = true;
        this.saveDataDisable = false;
    }

    setItemRemarksAuditConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'vm.itemSpecificRemarksAudit',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getItemRemarksConfig(): void {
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
        };
        setHtmlConfigToComponent(this.itemRemarksMemoContainerComponent, editorConfig);
    }

    getSummaryRemarksAuditConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'vm.summaryRemarksAudit',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getSummaryRemarksConfig(): void {
        let self = this;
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
        };
        setHtmlConfigToComponent(this.summaryRemarksMemoContainerComponent, editorConfig);
    }

    summaryRemarksTextUpdated(): void {
        this.isSummaryRemarksModified = true;
        this.recordEdited = true;
    }

    getCaSupplierRecoveryPopUpGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.caSupplierRecoveryContainer); //Load default config from Grid Component
        gridConfig.columns = this.getCaSupplierRecoveryPopUpGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 250;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !this.newRec) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRecordIndex = 0;
                this.selectedRecord = this.caSupplierRecoveryDetailGridData[this.selectedRecordIndex];
            } else {
                if (this.gridDataEdited == false) {
                    e.component.selectRowsByIndexes([this.newRec]);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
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
                        parentScope.setupAttachBars(this.itemRemarksAttachmentSettings);
                    });
                } else {
                    this.itemSpecificRemarks = "";
                    this.itemRemarksAttachmentSettings.attachmentGrp = 0;
                    parentScope.setupAttachBars(this.itemRemarksAttachmentSettings);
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
            $log.info('onRowClick', e);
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
            } else {
                e.cancel = true;
            }
            this.selectedRecordCopy = angular.copy(this.selectedRecord);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = this.caSupplierRecoveryDetailGridData.indexOf(e.data);
            if (this.gridDataEdited == true && index != this.selectedRecordIndex) {
                e.cancel = true;
            }
            this.gridDataCopyBeforeInserting = angular.copy(this.caSupplierRecoveryDetailGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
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
                        "dataSource":  parentScope.caSupplierRecoveryPopupCodes,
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
            $log.info('onEditorPreparing', e);

            if (e.dataField == "recoveryStatus") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.recoveryStatus = args.value ? args.value.toUpperCase() : "";
                    e.row.data.processedBy = this.userData.loginId;
                    let today = new Date();
                    e.row.data.dateProcessed = this.angularDataService.dateToFrmtDate( today );
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == "dateProcessed") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.dateProcessed = args.value ? this.angularDataService.dateToFrmtDate( args.value ) : null;
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == "referenceDocument") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.referenceDocument = args.value ? args.value.toUpperCase() : "";
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == "processedBy") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.processedBy = args.value ? args.value.toLowerCase() : "";
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == 'laborHours') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.laborHours = this.roundNumberToTwoDecimalPlace(args.value);
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == 'laborRate') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.laborRate = this.roundNumberToTwoDecimalPlace(args.value);
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == 'otherCost') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.otherCost = this.roundNumberToTwoDecimalPlace(args.value);
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else if (e.dataField == 'materialCost') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.materialCost = this.roundNumberToTwoDecimalPlace(args.value);
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            }  else if (e.dataField == 'recoveredAmount') {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.recoveredAmount = this.roundNumberToTwoDecimalPlace(args.value);
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            } else {
                var onValueChanged = e.editorOptions.onValueChanged;
                e.editorOptions.onValueChanged = function (args) {
                    onValueChanged.apply(this, arguments);
                    $log.info('onValueChanged', args);
                    this.gridDataEdited = true;
                    this.saveDataDisable = false;
                };
            }
        };
        return gridConfig;
    }

    getCaSupplierRecoveryPopUpHeaderAuditGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.bindingOptions = {
            "dataSource": 'vm.caSupplierRecoveryPopupAuditData'
        };
        gridConfig.columns = this.getCaSupplierRecoveryHeaderAuditPopUpGridColumns( this.vari[0] );
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 250;
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged e', e);
            this.selectedHeaderAudit = e.selectedRowsData[0];

            const data = this.selectedHeaderAudit;
            if (data && data.summaryMtsn != 0) {
                this.loadSummaryRemarksAudit(data.summaryMtsn);
            } else {
                this.summaryRemarksAudit = "";
            }
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReadyAudit', e);
            const selectedRowKeys = e.component.getSelectedRowKeys();
            if (selectedRowKeys == undefined || selectedRowKeys.length === 0) {
                e.component.selectRowsByIndexes(0);
            }
            $log.info('selected row data', e.component.getSelectedRowsData()[0]);
            const data = e.component.getSelectedRowsData()[0];
            if (data) {
                this.loadSummaryRemarksAudit(data.summaryMtsn);
            }
        };
        return gridConfig;
    }


    roundNumberToTwoDecimalPlace(number) {
        return Math.round((number +  Number.EPSILON) * 100) / 100;
    }
    
    getCaSupplierRecoveryDetailAuditPopUpGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'left',
                "dataField":    'referenceDocument',
                "caption":      lang['REFERENCE_DOCUMENT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'documentType',
                "caption":      lang['DOCUMENT_TYPE'],
                "allowEditing": false,
                "cssClass":     'readonly'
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
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang['DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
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
                "alignment":    'center',
                "dataField":    'laborHours',
                "dataType":     'number',
                "caption":      lang['LABOR_HOURS'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'laborRate',
                "dataType":     'number',
                "caption":      lang['LABOR_RATE'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'laborCost',
                "dataType":     'number',
                "caption":      lang['LABOR_COST'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'otherCost',
                "dataType":     'number',
                "caption":      lang['OTHER_COST'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'materialCost',
                "dataType":     'number',
                "caption":      lang['MATERIAL_COST'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'totalCost',
                "dataType":     'number',
                "caption":      lang['TOTAL_COST'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'recoveryStatus',
                "caption":      lang['RECOVERY_STATUS'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'recoveredAmount',
                "dataType":     'number',
                "caption":      lang['RECOVERED_AMOUNT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'processedBy',
                "caption":      lang['PROCESSED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateProcessed',
                "dataType":     'date',
                "caption":      lang['DATE_PROCESSED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getCaSupplierRecoveryHeaderAuditPopUpGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'left',
                "dataField":    'revision',
                "caption":      lang['REVISION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'totalCostIncurred',
                "dataType":     'number',
                "caption":      lang['TOTAL_COST_INCURRED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'totalCostRecovered',
                "dataType":     'number',
                "caption":      lang['TOTAL_RECOVERED_AMOUNT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'recoveryPct',
                "dataType":     'number',
                "caption":      lang['RECOVERY_PERCENTAGE'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'totalLabor',
                "dataType":     'number',
                "caption":      lang['TOTAL_LABOR_HOURS'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'totalLaborCost',
                "dataType":     'number',
                "caption":      lang['TOTAL_LABOR_COST'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'totalOther',
                "dataType":     'number',
                "caption":      lang['TOTAL_OTHER_COST'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'totalMaterial',
                "dataType":     'number',
                "caption":      lang['TOTAL_MATERIAL_COST'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateCompleted',
                "dataType":     'date',
                "caption":      lang['DATE_COMPLETED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "dataType":           'date',
                "caption":            lang['DATE_REVISED'],
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": data => this.angularDataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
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
                "dataField": 'processedBy',
                "caption":   lang['PROCESSED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateProcessed',
                "dataType":  'date',
                "caption":   lang['DATE_PROCESSED']
            }
        ];
        return columns;
    }
}

export function openCaSupplierRecoveryPopUp(pageScope) {
    parentScope = pageScope;

    childScope.configure();
}

export default CaSupplierRecoveryPopUpController;
