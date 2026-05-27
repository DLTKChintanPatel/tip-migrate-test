import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ExportLicenseFormViewService } from './exportLicenseFormView.service';
import { ExportLicenseDomain } from '../exportLicense.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import * as lodash from 'lodash';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { Router } from '@angular/router';
import { AcExportLicense } from 'src/sm_client/app/common/dataservice/domain/acExportLicense.model';
import { openTabFunction, showModal } from './../../../../utils/htmlComponentUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { frmtDateToDateWithoutTime } from 'src/sm_client/app/utils/dateUtils';
import { ExportLicenseCommonController } from '../exportLicenseCommon.controller';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { ExportLicenseGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseGetRequestDTO.model';
import { AcExportLicenseAudit } from 'src/sm_client/app/common/dataservice/domain/acExportLicenseAudit.model';
import { AcExportLicenseDetailDTO } from 'src/sm_client/app/common/dataservice/dto/acExportLicenseDetailDTO.model';
import { AcExportClassificationFindFormEvent, ExportClassificationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/exportClassificationFindForm/exportClassificationFindForm.component';
import { ValueChangedEvent } from 'devextreme/ui/html_editor';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';

@Component({
    selector: 'export-license-form-view',
    templateUrl: './exportLicenseFormView.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        TipAttachmentBarComponent,
        GridComponent,
        ExportClassificationFindFormComponent,
        DxHtmlEditorModule,
        TipInfoDrilldownComponent
    ]
})
export class ExportLicenseFormView extends ExportLicenseCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    domain: ExportLicenseDomain;
    navigationService: NavigationService;
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("commentAttachment") commentAttachment: TipAttachmentBarComponent;
    @ViewChild("auditCommentAttachment") auditCommentAttachment: TipAttachmentBarComponent;
    @ViewChild("commentHtmlEditor") commentHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("auditCommentHtmlEditor") auditCommentHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
	@ViewChild(ExportClassificationFindFormComponent) exportClassificationFindFormComponent: ExportClassificationFindFormComponent;
    @ViewChild('auditExportLicenseGrid') dataGridExportLicense: GridComponent;
    @ViewChild('auditUpperPartNumListGrid') dataGridUpperPartNumRel: GridComponent;
    @ViewChild('auditLowerPartNumListGrid') dataGridLowerPartNumRel: GridComponent;
    @ViewChild('auditLoginIdRelListGrid') dataGridLoginIdRel: GridComponent;
    @ViewChild('auditCountryCodeRelListGrid') dataGridCountryCodeRel: GridComponent;
    memoLoading: boolean;
    commentAttachSettings: TipAttachmentSettings;
    auditCommentAttachSettings: TipAttachmentSettings;
    auditExportLicenseGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    auditExportLicenseGridGenericeName: GRID_CONTAINERS_GENERIC_NAMES;
    auditLoginIdRelationListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    auditLoginIdRelationGridGenericeName: GRID_CONTAINERS_GENERIC_NAMES;
    auditCountryCodeRelationListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    auditCountryCodeRelationGridGenericeName: GRID_CONTAINERS_GENERIC_NAMES;
    auditUpperPartNumRelListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    auditUpperLevelPartNumberGridGenericeName: GRID_CONTAINERS_GENERIC_NAMES;
    auditLowerPartNumRelListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    auditLowerLevelPartNumberGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    auditMemoText: string;
    auditExportLicenseListGridHelper: GridHelper;
    auditLoginIdRelationListGridHelper: GridHelper;
    auditCountryCodeListGridHelper: GridHelper;
    auditUpperPartNumberListGridHelper: GridHelper;
    auditLowerPartNumberListGridHelper: GridHelper;
    auditExportLicenseGridConfig: TipGridConfig<AcExportLicense>;
    auditExportLicenseGridData: AcExportLicenseAudit[];
    auditLoginIdRelationListGridConfig: TipGridConfig<AcExportLicense>;
    auditLoginIdRelationListGridData: AcExportLicenseDetailDTO[];
    auditCountryCodeRelationListGridConfig: TipGridConfig<AcExportLicense>;
    auditCountryCodeRelationList: AcExportLicenseDetailDTO[];
    auditUpperPartNumRelListGridConfig: TipGridConfig<AcExportLicense>;
    auditUpperPartNumRelList: AcExportLicenseDetailDTO[];
    auditLowerPartNumRelListGridConfig: TipGridConfig<AcExportLicense>;
    auditLowerPartNumRelList: AcExportLicenseDetailDTO[];
    auditSubTabGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    auditExportLicenseRelations: AcExportLicenseDetailDTO[];
    fromUS: boolean;
    currentSelecteAuditExportLicenseRecord: AcExportLicenseAudit;
    currentAuditExportLicenseRecordIndex: number;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(private exportLicenseFormViewService: ExportLicenseFormViewService, exportLicenseDomain: ExportLicenseDomain, 
        tipSharedService: TipSharedService, router: Router) {
        super("exportLicenseFormView", exportLicenseDomain, tipSharedService, exportLicenseFormViewService, router)

        this.domain = exportLicenseDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain.record = this.domain.getNewRecord(this.userData);
        
        this.auditExportLicenseGridContainer = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_EXPORT_LICENSE_GRID_CONTAINER;
        this.auditExportLicenseGridGenericeName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_EXPORT_LICENSE_GRID_GENERIC_NAME;
        
        this.auditLoginIdRelationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_LOGIN_ID_RELATION_GRID_CONTAINER;
        this.auditLoginIdRelationGridGenericeName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_LOGIN_ID_RELATION_GRID_GENERIC_NAME;

        this.auditCountryCodeRelationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_COUNTRY_CODE_RELATION_GRID_CONTAINER;
        this.auditCountryCodeRelationGridGenericeName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_COUNTRY_CODE_RELATION_GRID_GENERIC_NAME;

        this.auditUpperPartNumRelListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_UPPER_PART_NUM_RELATION_GRID_CONTAINER;
        this.auditUpperLevelPartNumberGridGenericeName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_UPPER_PART_NUM_RELATION_GRID_GENERIC_NAME;

        this.auditLowerPartNumRelListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_LOWER_PART_NUM_RELATION_GRID_CONTAINER;
        this.auditLowerLevelPartNumberGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_LOWER_PART_NUM_RELATION_GRID_GENERIC_NAME;
        this.domain.memoText = "";
        this.auditMemoText = "";
        this.currentSelecteAuditExportLicenseRecord = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            const blank = this.domain.getNewRecord(this.userData);
            this.changeRecordTo(blank);
            this.codeMaintenanceFormViewComponent?.changeRecordTo(blank);
            this.createNewComment();
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
            this.codeMaintenanceFormViewComponent?.changeRecordTo(this.domain.currentSelectedRecord);
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            if (this.validateCreatingData()){
                TipAttachmentBarComponent.saveAttachmentBars([this.commentAttachment])
                    .then(() => {
                        this.saveData();
                    });
            }
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            TipAttachmentBarComponent.cancelAttachmentBars([this.commentAttachment])
                .then(() => {
                    const current = this.domain.getCurrentSelectedRecord();
                    this.changeRecordTo(current);
                    this.codeMaintenanceFormViewComponent?.changeRecordTo(current);
                    this.setMemoAndAttachment();
                });
        });

        this.changeRecordTo(this.domain.currentSelectedRecord);
        this.getAttachmentSettings();
        this.setMemoAndAttachment();
        this.loadExportLicenseData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.memoTextEdited = false;
        }
        this.auditExportLicenseListGridHelper = new GridHelper(this.angularDataService, this.auditExportLicenseGridContainer, 
            this.auditExportLicenseGridGenericeName, this.dataGridExportLicense.getGridInstance());
        this.auditLoginIdRelationListGridHelper = new GridHelper(this.angularDataService, this.auditLoginIdRelationListGridContainer, 
            this.auditLoginIdRelationGridGenericeName, this.dataGridLoginIdRel.getGridInstance());
        this.auditCountryCodeListGridHelper = new GridHelper(this.angularDataService, this.auditCountryCodeRelationListGridContainer, 
            this.auditCountryCodeRelationGridGenericeName, this.dataGridCountryCodeRel.getGridInstance());
        this.auditUpperPartNumberListGridHelper = new GridHelper(this.angularDataService, this.auditUpperPartNumRelListGridContainer, 
            this.auditUpperLevelPartNumberGridGenericeName, this.dataGridUpperPartNumRel.getGridInstance());
        this.auditLowerPartNumberListGridHelper = new GridHelper(this.angularDataService, this.auditLowerPartNumRelListGridContainer, 
            this.auditLowerLevelPartNumberGridGenericName, this.dataGridLowerPartNumRel.getGridInstance());
        this.setEditorConfig();
        this.setAuditEditorConfig();
        this.domain.commentAttachment = this.commentAttachment;
    }

    getMemo() {
        if (this.domain.record) {
            if (this.domain.record.exportCommentMtsn > 0) {
                const requestedMtsn = this.domain.record.exportCommentMtsn;
                let params: MemoRequestDTO = {
                    moduleType:     "AC",
                    businessUnit:   this.domain.record.businessUnit,
                    rStatus:        "A",
                    mtsn: requestedMtsn,
                };
                this.exportLicenseFormViewService.getStandardRemarkMemo(params).subscribe(data => {
                    // Discard the response if the user clicked + to create a new record while this
                    if (this.domain.isNewRecord() || this.domain.record?.exportCommentMtsn !== requestedMtsn) {
                        return;
                    }
                    if (data.message) {
                        this.setCommentsElement("");
                    } else {
                        this.setCommentsElement(data.text);
                    }
                });
            } else {
                this.setCommentsElement("");
            }
        }
    }

    setCommentsElement(memoHtml: string) {
        this.memoLoading = true;
        this.domain.memoText = memoHtml;
        // The [(value)] two-way binding does not reliably push the new HTML into the underlying Quill
        if (this.commentHtmlEditorComponent?.instance) {
            this.commentHtmlEditorComponent.instance.option('value', memoHtml || '');
        }
        setTimeout(() => {
            this.memoLoading = false;
        }, 300);
    }

    getAuditMemoText() {
        if (this.domain.record && this.currentSelecteAuditExportLicenseRecord && this.currentSelecteAuditExportLicenseRecord.exportCommentMtsn > 0) {
            let params: MemoRequestDTO = {
                moduleType:     "AC",
                businessUnit:   this.currentSelecteAuditExportLicenseRecord.businessUnit,
                rStatus:        "A",
                mtsn:           this.currentSelecteAuditExportLicenseRecord.exportCommentMtsn,
            };
            this.exportLicenseFormViewService.getStandardRemarkMemo(params).subscribe(data => {
                if (data.message) {
                    this.auditMemoText = "";
                } else {
                    this.auditMemoText = data.text;
                }
            });
        } else {
            this.auditMemoText = "";
        }
    }

    auditTrail() {
        if (!this.auditSubTabGridContainer) {
            this.auditSubTabGridContainer = this.auditExportLicenseGridContainer;
        }
        this.auditExportLicenseGridData = [];
        this.auditExportLicenseGridConfig = this.getAuditExportLicenseGridConfig();
        this.auditLoginIdRelationListGridData = [];
        this.auditLoginIdRelationListGridConfig = this.getAuditLoginIdRelationListGridConfigs();
        this.auditCountryCodeRelationList = [];
        this.auditCountryCodeRelationListGridConfig = this.getAuditCountryCodeRelationListGridConfigs();
        this.auditUpperPartNumRelList = [];
        this.auditUpperPartNumRelListGridConfig = this.getAuditUpperPartNumRelListGridConfigs();
        this.auditLowerPartNumRelList = [];
        this.auditLowerPartNumRelListGridConfig = this.getAuditLowerPartNumRelListGridConfigs();

        let params: ExportLicenseGetRequestDTO = {
            "elsn":         this.domain.record.elsn,
            "businessUnit": this.domain.record.businessUnit
        };
        this.exportLicenseFormViewService.getExportLicenseAuditTrailData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('getExportLicenseAuditTrailData ', data);
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.auditExportLicenseGridData = data.exportLicenseHistoryList ? data.exportLicenseHistoryList : [];
                    this.auditExportLicenseGridConfig = this.getAuditExportLicenseGridConfig();
                    showModal('#exportLicenseAuditTrailModal');
                }
            });
    }

    getAuditExportLicenseGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.auditExportLicenseGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.exportLicenseFormViewService.getExportLicenseAuditGridColumns(this.lang());
        gridConfig.height = 300;
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };

        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (this.auditExportLicenseGridData.length > 0) {
                if (keys.length == 0 && this.currentSelecteAuditExportLicenseRecord == null) {
                    e.component.selectRowsByIndexes([0]);
                    this.currentAuditExportLicenseRecordIndex = 0;
                    this.currentSelecteAuditExportLicenseRecord = (this.auditExportLicenseGridData && this.auditExportLicenseGridData.length > 0) ? this.auditExportLicenseGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes([this.auditExportLicenseGridData.findIndex(auditRecord => auditRecord.acExportLicensePk == this.currentSelecteAuditExportLicenseRecord.acExportLicensePk)]);
                    this.currentAuditExportLicenseRecordIndex = this.auditExportLicenseGridData.indexOf(this.currentSelecteAuditExportLicenseRecord);
                    this.currentSelecteAuditExportLicenseRecord = this.auditExportLicenseGridData[this.auditExportLicenseGridData.indexOf(this.currentSelecteAuditExportLicenseRecord)];
                }
                if (this.currentSelecteAuditExportLicenseRecord) {
                    this.loadExpoLicenseData();
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            this.currentAuditExportLicenseRecordIndex = this.auditExportLicenseGridData.indexOf(e.selectedRowsData[0]);
            this.currentSelecteAuditExportLicenseRecord = this.auditExportLicenseGridData[this.auditExportLicenseGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (e.data) {
                    this.currentSelecteAuditExportLicenseRecord = e.data;
                    this.loadExpoLicenseData();
                }
            }
        };

        gridConfig.stateStoring = this.auditExportLicenseListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.auditExportLicenseListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadExpoLicenseData() {
        // TODO: Fix hlog usage - $log.info('loadExpoLicenseData');
        this.auditCommentAttachSettings.attachmentGrp = this.currentSelecteAuditExportLicenseRecord?.attachmentGrp;
        this.getAuditMemoText();
        let params: ExportLicenseGetRequestDTO = {
            "elsn":         this.currentSelecteAuditExportLicenseRecord?.elsn,
            "businessUnit": this.currentSelecteAuditExportLicenseRecord?.businessUnit,
            "revision":     this.currentSelecteAuditExportLicenseRecord?.revision
        };
        this.exportLicenseFormViewService.getExportLicenseData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('getExportLicenseData: ', data);
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.auditExportLicenseRelations = data.exportLicenseRelations;
                    this.auditLoginIdRelationListGridData = this.auditExportLicenseRelations ? this.auditExportLicenseRelations.filter(this.getLoginRecordsFromDomain) : [];
                    this.auditCountryCodeRelationList = this.auditExportLicenseRelations ? this.auditExportLicenseRelations.filter(this.getCountryRecordsFromDomain) : [];
                    this.auditUpperPartNumRelList = this.auditExportLicenseRelations ? this.auditExportLicenseRelations.filter(this.getUpperPartRecordsFromDomain) : [];
                    this.auditLowerPartNumRelList = this.auditExportLicenseRelations ? this.auditExportLicenseRelations.filter(this.getLowerPartRecordsFromDomain) : [];
                }
            });
    }

    //Audit Trail Login Id Relation
    getAuditLoginIdRelationListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.auditLoginIdRelationListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.exportLicenseFormViewService.getAuditLoginIdRelationListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.stateStoring = this.auditLoginIdRelationListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.auditLoginIdRelationListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    //Audit Trail Upper Part Num Rel
    getAuditUpperPartNumRelListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.auditUpperPartNumRelListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.exportLicenseFormViewService.getAuditUpperPartNumRelListColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.stateStoring = this.auditUpperPartNumberListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.auditUpperPartNumberListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    //Audit Trail Lower Part Num Rel
    getAuditLowerPartNumRelListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.auditLowerPartNumRelListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.exportLicenseFormViewService.getAuditLowerPartNumRelListColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.columnChooser = {
            enabled: false
        };

        gridConfig.stateStoring = this.auditLowerPartNumberListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.auditLowerPartNumberListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    //Audit Trail Country Code Relation
    getAuditCountryCodeRelationListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.auditCountryCodeRelationListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.exportLicenseFormViewService.getCountryCodeExportRelListColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        gridConfig.stateStoring = this.auditCountryCodeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.auditCountryCodeListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    auditSubTabChanged(subTab: string) {
        switch (subTab) {
            case "exportLicense":
                this.auditSubTabGridContainer = this.auditExportLicenseGridContainer;
                break;
            case "partNumRel":
                this.auditSubTabGridContainer = this.auditUpperPartNumRelListGridContainer;
                break;
            case "loginIdRel":
                this.auditSubTabGridContainer = this.auditLoginIdRelationListGridContainer;
                break;
            case "countryCodeRel":
                this.auditSubTabGridContainer = this.auditCountryCodeRelationListGridContainer;
                break;
        }
    }

    setMemoAndAttachment() : void {
        this.commentAttachSettings.attachmentGrp = lodash.get(this.domain.record, 'attachmentGrp', 0);
        this.getMemo();
    }

    getAttachmentSettings() {
        this.commentAttachSettings = {
            isViewOnly:          this.domain.readOnly || this.objectIsNullOrEmpty(this.domain.record) || 
                                 this.domain.record?.RStatus == 'I' || this.domain.record.businessUnit != this.userData.businessUnit,
            moduleType:          "AC",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  true,
            businessUnit:        lodash.get(this.domain.record, 'businessUnit', ''),
            attachmentGrp:       lodash.get(this.domain.record, 'attachmentGrp', 0),
            viewingDoc:          false
        };
        this.auditCommentAttachSettings = {
            isViewOnly:          true,
            moduleType:          "AC",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  true,
            businessUnit:        lodash.get(this.currentSelecteAuditExportLicenseRecord, 'businessUnit', ''),
            attachmentGrp:       lodash.get(this.currentSelecteAuditExportLicenseRecord, 'attachmentGrp', 0),
            viewingDoc:          false
        };
        this.setupAttachBars(this.commentAttachSettings);
        this.setupAttachBars(this.auditCommentAttachSettings);
    }

    commentAttachmentSaveEvent(event: number) {
        this.commentAttachSettings.attachmentGrp = event;
        this.domain.record.attachmentGrp = event;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    createNewComment() : void {
        this.domain.memoText = "";
        this.domain.memoTextEdited = false;
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    if (!this.memoLoading) {
                        this.memoTextModified();
                    }
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.commentHtmlEditorComponent, editorConfig);
    }
    
    setAuditEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.auditCommentHtmlEditorComponent, editorConfig);
    }

    memoTextModified() {
        this.domain.memoTextEdited = true;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    getDuplicateRecords(list) {
        list.sort();
        let results = [];
        for (let i = 0; i < list.length - 1; i++) {
            if (list[i + 1] == list[i]) {
                results.push(list[i]);
            }
        }
        return results;
    }

    getDuplicateParts() {
        var upperParts = this.domain.exportLicenseRelations.filter(this.getUpperPartRecordsFromDomain).map(x => x.partNumber);
        var upperDuplicates = this.getDuplicateRecords(upperParts);
        if (upperDuplicates.length > 0) {
            let warningMessage = this.lang().DUPLICATE_UPPER_PART_NUMBER_RECORDS_EXISTS;
            warningMessage = warningMessage.replace("%1%", upperDuplicates.join());
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return upperDuplicates;
        }

        var lowerParts = this.domain.exportLicenseRelations.filter(this.getLowerPartRecordsFromDomain).map(x => x.partNumber);
        var lowerDuplicates = this.getDuplicateRecords(lowerParts);
        if (lowerDuplicates.length > 0) {
            let warningMessage = this.lang().DUPLICATE_LOWER_PART_NUMBER_RECORDS_EXISTS;
            warningMessage = warningMessage.replace("%1%", lowerDuplicates.join());
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return lowerDuplicates;
        }
        return [];
    }

    getDuplicateCountryCodes() {
        let countryCodes = this.domain.exportLicenseRelations.filter(this.getCountryRecordsFromDomain).map(x => x.countryCode);
        let countryCodeDuplicates = this.getDuplicateRecords(countryCodes);
        if (countryCodeDuplicates.length > 0) {
            let warningMessage = this.lang().DUPLICATE_COUNTRY_CODE_RECORD_EXPORT_REL_EXIST;
            warningMessage = warningMessage.replace("%1%", countryCodeDuplicates.join());
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return countryCodeDuplicates;
        }
        return [];
    }

    isValidExpLicenceExpireDate(prepareDate: Date, expireDate: Date) {
        return !prepareDate || !expireDate || !(frmtDateToDateWithoutTime(prepareDate) > frmtDateToDateWithoutTime(expireDate));
    }

    validateCreatingData() {
        let isValid = true;
        if (this.domain.record && this.domain.record.acExportLicensePk == 0 && !this.domain.record.exportLicense) {
            isValid = false;
        }

        if (!isValid) {
            let warningMessage = this.getVariMessage("PLEASE_ENTER_EXPORT_LICENSE");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return isValid;
        }

        if (this.domain.record && !this.isValidExpLicenceExpireDate(this.domain.record.exportDatePrepared,
            this.domain.record.exportDateValid)) {
            isValid = false;
            let warningMessage = this.getVariMessage("EXPORT_LICENSE_PREPARE_EXPIRE_WARN");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return isValid;
        }

        var duplicateParts = this.getDuplicateParts();
        let duplicateCountry = this.getDuplicateCountryCodes();
        isValid = (duplicateParts.length == 0 && duplicateCountry.length == 0);
        return isValid;
    }

    openExportClassificationFindForm(fromUS?: boolean) {
        this.fromUS = fromUS;
        this.exportClassificationFindFormComponent.openExportClassificationFindForm();
    }
    
    exportClassificationFindFormGridClickOK(rows: AcExportClassificationFindFormEvent) {
        if (this.fromUS) {
            this.domain.record.exportClassificationUs = rows[0].exportClassification;
        } else {
            this.domain.record.exportClassificationUk = rows[0].exportClassification;
        }
    }

    drilldownRevisedBy (revisedBy: string) {
        this.infoDrilldown.viewInfoDrilldown( revisedBy, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    prevRecord() {
        if (this.auditExportLicenseGridData && this.auditExportLicenseGridData.length > 1 && this.currentAuditExportLicenseRecordIndex > 0) {
            this.currentAuditExportLicenseRecordIndex--;
            this.currentSelecteAuditExportLicenseRecord = this.auditExportLicenseGridData[this.currentAuditExportLicenseRecordIndex];
            this.updateGridRow();
            this.loadExpoLicenseData();
        }
    }

    nextRecord() {
        if (this.auditExportLicenseGridData && this.auditExportLicenseGridData.length > 1 && this.currentAuditExportLicenseRecordIndex < this.auditExportLicenseGridData.length - 1) {
            this.currentAuditExportLicenseRecordIndex++;
            this.currentSelecteAuditExportLicenseRecord = this.auditExportLicenseGridData[this.currentAuditExportLicenseRecordIndex];
            this.updateGridRow();
            this.loadExpoLicenseData();
        }
    }

    firstRecord() {
        if (this.auditExportLicenseGridData && this.auditExportLicenseGridData.length > 1) {
            this.currentAuditExportLicenseRecordIndex = 0;
            this.currentSelecteAuditExportLicenseRecord = this.auditExportLicenseGridData[this.currentAuditExportLicenseRecordIndex];
            this.updateGridRow();
            this.loadExpoLicenseData();
        }
    }

    lastRecord() {
        if (this.auditExportLicenseGridData && this.auditExportLicenseGridData.length > 1) {
            this.currentAuditExportLicenseRecordIndex = this.auditExportLicenseGridData.length - 1;
            this.currentSelecteAuditExportLicenseRecord = this.auditExportLicenseGridData[this.currentAuditExportLicenseRecordIndex];
            this.updateGridRow();
            this.loadExpoLicenseData();
        }
    }

    allowPrev() {
        return (this.auditExportLicenseGridData && this.currentAuditExportLicenseRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.auditExportLicenseGridData && this.currentAuditExportLicenseRecordIndex < (this.auditExportLicenseGridData.length - 1)) ? true : false;
    }

    updateGridRow() {
        this.dataGridExportLicense.getGridInstance().selectRows([this.currentSelecteAuditExportLicenseRecord], false);
    }

    openTab(event: ValueChangedEvent, id: "auditExportLicense" | "auditTrailPartNumRel" | "auditTrailLoginIdRel" | "auditTrailCountryCodeRel") {
        openTabFunction(event, id);
    }
}
