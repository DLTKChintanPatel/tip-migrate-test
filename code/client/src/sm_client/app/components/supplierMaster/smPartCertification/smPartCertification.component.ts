import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, viewChild, effect } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmPartCertificationService } from "./smPartCertification.service";
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { AdditionalDmWhereUsedData, TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { SrPnCertParamsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srPnCertParamsResponseDTO.model';
import { SupplierPartCertificationListDTO } from 'src/sm_client/app/common/dataservice/dto/supplierPartCertificationListDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { SrCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryRequestDTO.model';
import { PartValidateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partValidateRequestDTO.model';
import { BaseSupplierRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseSupplierRequestDTO.model';
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';
import { GBusinessUnit } from 'src/sm_client/app/common/dataservice/domain/gBusinessUnit.model';
import { openTabFunction, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { SupplierPartCertificationDTO } from 'src/sm_client/app/common/dataservice/dto/supplierPartCertificationDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { EventInfo } from 'devextreme/events';
import dxHtmlEditor, { Properties } from 'devextreme/ui/html_editor';
import dxDataGrid, { CellClickEvent, ContentReadyEvent, EditorPreparingEvent, InitNewRowEvent, RowInsertingEvent, RowUpdatedEvent, RowUpdatingEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { GItemMaster } from 'src/sm_client/app/common/dataservice/domain/gItemMaster.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FeatureFlagService } from "src/sm_client/app/common/featureFlag/featureFlag.service";
import { FeatureFlagKeys } from "src/sm_client/app/common/featureFlag/feature-flag-keys";

@Component({
    selector: 'sm-part-certification',
    templateUrl: './smPartCertification.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        PartNumberFindFormComponent,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipTrimSpaceModule
    ],
})
export class SmPartCertificationComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smPartCertificationGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smPartCertificationGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smPartCertificationGridConfig = signal<TipGridConfig<SupplierPartCertificationDTO>>(null);
    smPartCertificationGridHelper: GridHelper;
    smPartCertificationGridData = signal<SupplierPartCertificationDTO[]>([]);
    smPartCertificationGridDataCopy: SupplierPartCertificationDTO[];
    buRecord: GBusinessUnit;
    commentAttachSettings: TipAttachmentSettings;
    commentText = signal<string>('');
    // Bug 2641012: monotonically increasing token so only the latest memo fetch is applied.
    private memoRequestSeq = 0;
    targetRow: SupplierPartCertificationDTO;
    selectedRowIndex: number;
    stateName: string;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmPartCertiViewOnly = signal<boolean>(false);
    multipleSelection = signal<boolean>(false);
    hostOrganizationList = signal<any[]>([]);
    selectedHostOrganization: any;
    certificationFlagOptions = signal<string[]>([]);
    selectedCertFlag: string;
    certRevCode: string;
    clearExistingCertRev: boolean;
    suppliermasterSelectedRow: any;
    pnCertParams: SrPnCertParamsResponseDTO;
    isSkipLotEnabled: boolean;
    gridSelectionMode: string;
    isMassInsert: boolean;
    selectedPartNumbers: GItemMaster[];
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormViewChild = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);

    commentAttachment = viewChild.required<TipAttachmentBarComponent>("commentAttachment");
    commentEditor = viewChild.required<DxHtmlEditorComponent>("commentEditor");
    smPartCertificationGrid = viewChild.required<GridComponent>('smPartCertificationGrid');
    partListGrid = viewChild.required<GridComponent>('partListGrid');

    constructor(public smPartCertificationService: SmPartCertificationService, domain: SupplierMasterDomainNew, tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService, router: Router, private featureFlagService: FeatureFlagService) {
        super("smPartCertification", domain, tipSharedService, notificationService, supplierMasterService, router);

        // Effect for LazyLoadedChildHelper initialization
        effect(() => {
            const element = this.partNumberFindFormViewChild();
            if (element) {
                this.partNumberFindForm.componentSetter(element);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.smPartCertificationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_PART_CERT_GRID_CONTAINER;
        this.smPartCertificationGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_PART_CERT_GENERIC_NAME;
        if (!this.domain.accessMap.tsPnCertifications7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.navigate(['/error'], { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsPnCertifications7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmPartCertiViewOnly.set(this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmPartCertiViewOnly();
        this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
        this.targetRow = null;
        this.isSkipLotEnabled = false;
        this.pnCertParams = {};
        this.smPartCertificationGridData.set([]);
        this.smPartCertificationGridDataCopy = [];
        this.applyMenuItemAccess();
        this.initAttachmentBars();

        this.subscribeToEventQueueService(this.domain, 'SITE_CODE_CHANGED',() => {
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.stateName);
                }
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmPartCertiViewOnly.set(!this.userCanEdit);
                if (this.isSmPartCertiViewOnly()) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.stateName);
                }
            }

            if (this.suppliermasterSelectedRow) {
                this.loadSupplierCertification();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'SUPPLIER_CHANGED', () => {
            this.commentAttachSettings = { ...this.commentAttachSettings, attachmentGrp: 0 };
            this.commentText.set('');
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.stateName);
                }
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmPartCertiViewOnly.set(!this.userCanEdit);
                if (this.isSmPartCertiViewOnly()) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.navigateWithReload(this.stateName);
                }
            }

            if (this.suppliermasterSelectedRow) {
                this.loadSupplierCertification();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_SAVE', () => {
            this.savePartCertification();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_CANCEL', () => {
            this.clickCancel();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smPartCertificationGridHelper = new GridHelper(this.angularDataService, this.smPartCertificationGridContainer, this.smPartCertificationGenericName, this.smPartCertificationGrid().getGridInstance());
        this.setEditorConfig();
        this.loadData().then(() => {
            this.smPartCertificationGridConfig.set(this.getPartCertGridConfig());
        });
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        let accessType: string = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly(): void {
        this.isSmPartCertiViewOnly.set(true);
        this.gridCanEdit = false;
    }

    initAttachmentBars(): void {
        this.commentAttachSettings = {
            "isViewOnly":          true,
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
        this.loadSupplierCertification();
        this.getPnCertParams();
        await this.loadHostOrganizationList();
    }

    loadSupplierCertification(): void {
        let params: BaseSupplierRequestDTO = {
            "loginId":                     this.userData.loginId,
            "supplierNumber":              this.domain.currentSupplierNumber,
            "siteCode":                    this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "businessUnit":                this.domain.supplierBusinessUnit,
            "masterBusinessUnit":          this.userData.masterBusinessUnit,
            "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
            "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode
        };
        // TODO manageSupplierBySiteCode should be from supplier BU, not user BU

        this.smPartCertificationService.getSMPartCertificationData(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.navToAddressTab();
                    }
                });
            } else {
                this.smPartCertificationGridData.set(data.pnCertifications);
                this.smPartCertificationGridDataCopy = lodash.cloneDeep(this.smPartCertificationGridData());
            }
        });
    }

    getPnCertParams() {
        if (!this.suppliermasterSelectedRow) {
            return;
        }
        let request: SrCategoryRequestDTO = {
            "loginId":                     this.userData.loginId,
            "supplierCategory":            this.suppliermasterSelectedRow.srCategory,
            "supplierNumber":              this.suppliermasterSelectedRow.supplier,
            "siteCode":                    this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "businessUnit":                this.userData.businessUnit,
            "masterBusinessUnit":          this.userData.masterBusinessUnit,
            "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
            "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode
        };

        this.smPartCertificationService.getPnCertParams(request).subscribe(data => {
            if (data.message) {
                this.navigate(['/error'], { "data": this.getVariMessage(data.message) });
            } else {
                this.pnCertParams = data;
                this.isSkipLotEnabled = (this.pnCertParams.useInSkipLot == 'T' && this.pnCertParams.skipLotUseSupplier == 'T') ? true : false;
            }
        });
    }

    async loadHostOrganizationList(): Promise<void> {
        this.hostOrganizationList.set([]);
        let codeRequestDTO: CodeRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        const data = await firstValueFrom(this.smPartCertificationService.getHostOrganizationList(codeRequestDTO));
        if (data.message) {
            this.navigate(['/error'], { "data": this.getVariMessage(data.message) });
        } else {
            this.buRecord = data.buRecord;
            if (this.buRecord.hostOrganizationAslDefault) {
                this.hostOrganizationList.update(list => [...list, { "name": this.buRecord.hostOrganizationAslDefault }]);
            }
            if (this.buRecord.hostOrganizationAslEnabled == 'T' && this.buRecord.hostOrganizationAslList) {
                let secondary: string[] = this.buRecord.hostOrganizationAslList.split(";");
                let new_arr: any[] = [];
                for (let name of secondary) {
                    let isExistInHostOrganizationList: any[] = this.hostOrganizationList().filter(obj => obj.name === name);
                    if (isExistInHostOrganizationList.length == 0) {
                        new_arr.push({ "name": name });
                    }
                }
                this.hostOrganizationList.update(list => [...list, ...new_arr]);
            }
            this.hostOrganizationList.update(list => list.sort((a, b) => (a.name > b.name) ? 1 : -1));
        }
    }

    isGridEditable(): boolean {
        return this.gridCanEdit;
    }

    getPartCertGridConfig(): TipGridConfig<SupplierPartCertificationDTO> {
        let gridConfig: TipGridConfig<SupplierPartCertificationDTO> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.smPartCertificationService.getListGridColumns(this.lang(), this.hostOrganizationList());
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.isGridEditable.bind(this)
        };

        let superOnContentReady: any = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<SupplierPartCertificationDTO, SupplierPartCertificationDTO>) => {
            superOnContentReady(e);
            e.component.columnOption("skipLotApproved", "visible", this.isSkipLotEnabled);
            if (!this.isSkipLotEnabled) {
                e.component.columnOption("skipLotApproved", "showInColumnChooser", this.isSkipLotEnabled);
            }
            let keys: SupplierPartCertificationDTO[] = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.updateViews();
                this.selectedRowIndex = 0;
            }
        };

        gridConfig.onEditorPreparing = (e: EditorPreparingEvent<SupplierPartCertificationDTO, SupplierPartCertificationDTO>) => {
            if (e.parentType == "dataRow") {
                if (e.dataField == "partNumber" || e.dataField == "hostOrganization") {
                    e.editorOptions.disabled = !e.row.isNewRow;
                }
                if (e.dataField == "pnCertRevCode") {
                    e.editorOptions.maxLength = 10;
                    $(e.editorElement).addClass("uppercase");
                }
                if (e.dataField == "partNumber" || e.dataField == "mfgPartNumber") {
                    e.editorOptions.maxLength = 50;
                    $(e.editorElement).addClass("uppercase");
                }
            }
        };

        gridConfig.onCellClick = (e: CellClickEvent<SupplierPartCertificationDTO, SupplierPartCertificationDTO>) => {
            let selectionMode: any = e.component.option('selection.mode');
            if (selectionMode != 'multiple') {
                e.component.selectRows([e.key], false);
            }
        };

        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<SupplierPartCertificationDTO, SupplierPartCertificationDTO>) => {
            let doSave: boolean = false;
            if (e.selectedRowsData.length > 0) {
                let currentRow: number = e.component.getRowIndexByKey(e.selectedRowKeys[0]);
                if ((typeof this.selectedRowIndex != 'undefined') && (this.selectedRowIndex !== currentRow) && (currentRow != -1)) {
                    doSave = true;
                    e.component.saveEditData().then(() => {
                        this.targetRow = e.currentDeselectedRowKeys[0];
                        let promise: Promise<void> = Promise.resolve();
                        if (this.targetRow) {
                            promise = TipAttachmentBarComponent.saveAttachmentBars(this.getAllAttachmentBars());
                        }
                        promise.then(() => {
                            this.targetRow = null;
                            this.selectedRowIndex = currentRow;
                            // Bug 2641012: flag ON => a plain row selection must NOT POST the entire
                            // certification grid. For suppliers with thousands of parts that save
                            // can fail on an invalid part and abort the chained memo fetch, leaving
                            // the previously-selected part's comments shown for every part. Only save
                            // when the user actually edited cert data / comments / attachments.
                            // Flag OFF => original behavior (always save on selection).
                            let saveComplete: Promise<void> =
                                (!this.featureFlagService.isEnabled(FeatureFlagKeys.SM_2641012) || this.domain.dataEdited)
                                    ? this.savePartCertification(true)
                                    : Promise.resolve();
                            saveComplete.then(() => {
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

        gridConfig.onInitNewRow = (e: InitNewRowEvent<SupplierPartCertificationDTO, SupplierPartCertificationDTO>) => {
            e.data.businessUnit = this.userData.businessUnit;
            e.data.loginId = this.userData.loginId;
            e.data.supplierNumber = this.suppliermasterSelectedRow.supplier;
            e.data.siteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode;
            e.data.skipLotApproved = 'F';
            e.data.certificationFlag = 'F';
            if (this.hostOrganizationList().length == 1) {
                e.data.hostOrganization = this.hostOrganizationList()[0].name;
            }
        };

        gridConfig.onRowInserting = (e: RowInsertingEvent<SupplierPartCertificationDTO, SupplierPartCertificationDTO>) => {
            let defer: any = $.Deferred();
            this.validateNewRow(e, defer);
            e.cancel = defer.promise();
        };

        gridConfig.onRowUpdating = (e: RowUpdatingEvent<SupplierPartCertificationDTO, SupplierPartCertificationDTO>) => {
            e.cancel = true;
            if ((e.oldData.mfgPartNumber != e.newData.mfgPartNumber)) {
                let params: PartValidateRequestDTO = {
                    "partNumber":    e.oldData.partNumber,
                    "mfgPartNumber": e.newData.mfgPartNumber,
                    "businessUnit":  this.userData.businessUnit
                };
                this.smPartCertificationService.validatePartNumber(params, true).subscribe(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                        e.component.cancelEditData();
                    } else {
                        e.cancel = false;
                    }
                });
            } else {
                e.cancel = false;
            }
        };

        gridConfig.onRowUpdated = (e: RowUpdatedEvent<SupplierPartCertificationDTO, SupplierPartCertificationDTO>) => {
            this.domain.dataEdited = true;
        };

        gridConfig.stateStoring = this.smPartCertificationGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smPartCertificationGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    validateNewRow(e: RowInsertingEvent<SupplierPartCertificationDTO, SupplierPartCertificationDTO>, defer): void {
        if (!e.data.partNumber) {
            this.warningMessage = this.getVariMessage('PART_CERTIFICATION_BLANK_WARN');
            defer.reject(this.warningMessage);
        } else {
            let params: PartValidateRequestDTO = {
                "partNumber":    e.data.partNumber,
                "mfgPartNumber": e.data.mfgPartNumber,
                "businessUnit":  this.userData.businessUnit
            };
            this.smPartCertificationService.validatePartNumber(params, true).subscribe(data => {
                let message: string = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.getVariMessage(message);
                    }
                    defer.reject(this.warningMessage);
                } else {
                    e.cancel = false;
                    defer.resolve();
                    this.savePartCertification(true);
                }
            });
        }
    }

    getSelectedRow(): SupplierPartCertificationDTO {
        let rows: SupplierPartCertificationDTO[] = this.smPartCertificationGrid().getGridInstance().getSelectedRowsData();
        return rows[0];
    }

    updateViews(): void {
        let row: SupplierPartCertificationDTO = this.getSelectedRow();
        if (row) {
            this.updateMemoText(row);
            this.commentAttachSettings = {
                ...this.commentAttachSettings,
                attachmentGrp: row.pnCertAttachmentGrp,
                businessUnit: row.businessUnit,
                isViewOnly: this.isSmPartCertiViewOnly()
            };
        }
    }

    updateMemoText(rowData: SupplierPartCertificationDTO): void {
        // Bug 2641012: tag each memo fetch and only apply the most recent one. Under load/lag a
        // slow getMemoText for a previously-selected part could otherwise resolve last and
        // overwrite the currently-selected part's comment, so every part shows the same comment.
        const seq = ++this.memoRequestSeq;
        let commentTextReqDto: MemoRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         rowData.pnCertMtsn,
            "businessUnit": rowData.businessUnit
        };
        if (commentTextReqDto.mtsn != null && commentTextReqDto.mtsn != 0) {
            this.smPartCertificationService.getMemoText(commentTextReqDto).subscribe(data => {
                // Bug 2641012: flag ON => only apply the most recent memo fetch (seq guard) so a slow
                // fetch for a previously-selected part cannot overwrite the current part's comment.
                // Flag OFF => original behavior (always apply the response).
                if (!this.featureFlagService.isEnabled(FeatureFlagKeys.SM_2641012) || seq === this.memoRequestSeq) {
                    this.commentText.set(data.text);
                }
            });
        } else {
            this.commentText.set('');
        }
    }

    setEditorConfig(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        editorConfig.onContentReady = (e: EventInfo<dxHtmlEditor>) => {
            let instance: dxHtmlEditor = e.component;
            let quillInstane: any = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateCommentsText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentEditor(), editorConfig);
    }

    updateCommentsText(): void {
        let row: SupplierPartCertificationDTO = this.getSelectedRow();
        if (row != null) {
            row.commentTextChanged = true;
            row.commentText = this.commentText();
            this.dataModified();
        }
    }

    commentAttachmentSaveEvent(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        let row: SupplierPartCertificationDTO = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if (row != null) {
            row.pnCertAttachmentGrp = attachmentGrp;
            this.commentAttachSettings = { ...this.commentAttachSettings, attachmentGrp };
            this.dataModified();
        }
    }

    dataModified(): void {
        this.domain.dataEdited = true;
    }

    getAllAttachmentBars(): TipAttachmentBarComponent[] {
        return [ this.commentAttachment() ];
    }

    async savePartCertification(hideLoadPanel?: boolean): Promise<void> {
        let request: SupplierPartCertificationListDTO = {
            "loginId":                     this.userData.loginId,
            "businessUnit":                this.userData.businessUnit,
            "supplierNumber":              this.suppliermasterSelectedRow.supplier,
            "siteCode":                    this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
            "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode,
            "partCertifications":          this.smPartCertificationGridData(),
            "useInSkipLot":                this.pnCertParams.useInSkipLot,
            "skipLotUseSupplier":          this.pnCertParams.skipLotUseSupplier,
            "skipFrequency":               this.pnCertParams.skipFrequency,
            "qualLotsReq":                 this.pnCertParams.qualLotsReq,
            "overrideDays":                this.pnCertParams.overrideDays
        };
        const data = await firstValueFrom(this.smPartCertificationService.savePartCertification(request, hideLoadPanel));
        if (data.message) {
            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            if (data.messageType == 'INFO' && data.refreshGrid) {
                this.updateDmWhereUsedList();
                this.smPartCertificationGridData.set(data.pnCertifications);
                this.smPartCertificationGridDataCopy = lodash.cloneDeep(this.smPartCertificationGridData());
            }
        } else {
            if (data.refreshGrid) {
                this.updateDmWhereUsedList();
                this.smPartCertificationGridData.set(data.pnCertifications);
                this.smPartCertificationGridDataCopy = lodash.cloneDeep(this.smPartCertificationGridData());
            }
            this.domain.dataEdited = false;
        }
    }

    clickDelete(): void {
        let rowKeys: SupplierPartCertificationDTO[] = this.smPartCertificationGrid().getGridInstance().getSelectedRowKeys();
        if (rowKeys.length > 0) {
            this.showMessageBox('DELETE_RECORD_CONFIRM', MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    rowKeys.forEach(row => {
                        let index: number = this.smPartCertificationGridData().indexOf(row);
                        this.smPartCertificationGridData.update(data => {
                            const newData = [...data];
                            newData.splice(index, 1);
                            return newData;
                        });
                    });
                }
                this.savePartCertification(true);
            });
        }
    }

    clickCancel(): void {
        this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState());
    }

    insertRow(): void {
        if (this.userData?.consolidatedSecurityGroup?.itarAllowFindPartForm == 'T') {
            this.findPartNumberForm();
        } else {
            this.smPartCertificationGrid().getGridInstance().addRow();
        }
    }

    findPartNumberForm(): void {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm(this.multipleSelection() ? true : false, {"fromScreen": "smpartcertification"});
        });
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent): void {
        if (selectedRows) {
            this.selectedPartNumbers = selectedRows;
            this.massUpdatePopup(true);
        }
    }

    toggleSelection(): void {
        let dataGrid: dxDataGrid = this.smPartCertificationGrid().getGridInstance();
        if (this.multipleSelection()) {
            dataGrid.option('selection.allowSelectAll', true);
            dataGrid.option('selection.mode', 'multiple');
            dataGrid.option('selection.showCheckBoxesMode', 'always');
        } else {
            dataGrid.option('selection.mode', 'single');
        }
    }

    massUpdatePopup(isMassInsert?: boolean): void {
        this.isMassInsert = isMassInsert ? isMassInsert : false; // False = Mass update, True = Mass Insert
        this.certificationFlagOptions.set(['T', 'F']);
        this.selectedCertFlag = '';
        this.clearExistingCertRev = false;
        this.certRevCode = null;
        this.selectedHostOrganization = null;
        showModal('#massUpdate');
    }

    massUpdate(): void {
        if (this.isMassInsert) {
            this.massInsert();
            return;
        }
        if (this.selectedCertFlag || this.certRevCode || this.clearExistingCertRev) {
            let keys: SupplierPartCertificationDTO[] = this.smPartCertificationGrid().getGridInstance().getSelectedRowKeys() ?? [];
            for (let key of keys) {
                key.certificationFlag = this.selectedCertFlag ? this.selectedCertFlag : key.certificationFlag;
                key.pnCertRevCode = this.clearExistingCertRev ? "" : (this.certRevCode ? this.certRevCode : key.pnCertRevCode);
            }
            this.savePartCertification(true);
        }
    }

    massInsert(): void {
        if (this.selectedPartNumbers.length > 0) {
            this.selectedPartNumbers?.forEach(key => this.initNewRow(key));
            this.savePartCertification(true);
        }
    }

    initNewRow(rowData: GItemMaster) {
        let newRow: SupplierPartCertificationDTO = {
            "partNumber":        rowData.partNumber,
            "partDescription":   rowData.partDesc,
            "businessUnit":      this.userData.businessUnit,
            "loginId":           this.userData.loginId,
            "supplierNumber":    this.suppliermasterSelectedRow.supplier,
            "siteCode":          this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "skipLotApproved":   'F',
            "certificationFlag": this.selectedCertFlag ? this.selectedCertFlag : 'F',
            "pnCertRevCode":     this.clearExistingCertRev ? null : (this.certRevCode ? this.certRevCode : null),
            "hostOrganization":  this.hostOrganizationList().length == 1 ? this.hostOrganizationList()[0].name : this.selectedHostOrganization
        };
        // check for duplicate partNumber/MfgPartNumber/BU/Host organization combination
        let isAlreadyExist: boolean = this.smPartCertificationGridData().some(row => {
            //Based on comment in TWJ-9923 we are removing MfgPartNumber portion
            return newRow.partNumber == row.partNumber && newRow.businessUnit == row.businessUnit && newRow.hostOrganization == row.hostOrganization;
        });
        if (isAlreadyExist) {
            this.showMessageBox('DUPLICATE_PART_CERTIFICATION', MESSAGE_DIALOG_BOX.OK);
        } else {
            this.smPartCertificationGridData.update(data => [...data, newRow]);
        }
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

    openTab(evt, idName) {
        openTabFunction(evt, idName);
    }

    updateDmWhereUsedList(): void {
        const commentSettings = this.commentAttachment().settings();
        this.commentAttachSettings = {
            ...commentSettings,
            prevAttachGrp: commentSettings.attachmentGrp,
            dmWhereUsedDTOList: []
        };
        for (let savedRow of this.smPartCertificationGridData() ) {
            let prevRow = this.smPartCertificationGridDataCopy?.find(row => row.srPnCertPk == savedRow.srPnCertPk);
            let additionalDmWhereUsedData : AdditionalDmWhereUsedData = {
                paramTypeCode: null,
                partAssetNum: savedRow.partNumber,
                critTaskSerial: null,
                attachBarName: "Part Certification Comments",
                seqSuppNum: this.domain.currentSupplier.supplier
            }
            if (!prevRow || savedRow.pnCertAttachmentGrp != prevRow.pnCertAttachmentGrp) {
                this.commentAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevRow ? prevRow.pnCertAttachmentGrp : 0,
                    attachmentGrp: savedRow.pnCertAttachmentGrp,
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
}
