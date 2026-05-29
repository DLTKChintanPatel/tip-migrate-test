import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmSpecificCriteriaFormViewService } from './amSpecificCriteriaFormView.service';
import { AmSpecificCriteriaDomain } from '../amSpecificCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { StateTransitionInfo } from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent, DxCheckBoxModule } from 'devextreme-angular';
import * as lodash from 'lodash';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { AmCriteria } from 'src/sm_client/app/common/dataservice/domain/amCriteria.model';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { showModal } from './../../../../utils/htmlComponentUtils';
import { AuditSpecificCriteriaUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditSpecificCriteriaUpdateRequestDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { dateToFrmtDateDetailedWithoutAmPm, dateToFrmtDateYyyyMmDd, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { AmSpecificCriteriaCommonController } from '../amSpecificCriteriaCommon.controller';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'am-specific-criteria-form-view',
    templateUrl: './amSpecificCriteriaFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    TipAttachmentBarComponent,
    GridComponent,
    DxHtmlEditorModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    TipTrimSpaceModule
  ]
})
export class AmSpecificCriteriaFormView extends AmSpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    domain: AmSpecificCriteriaDomain;
    navigationService: NavigationService;
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild("instructionAttachment") instructionAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("dmTemplateAttachment") dmTemplateAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("instructionHtmlEditor") instructionHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    prevMemoText: string;
    memoLoading: boolean;
    instructionAttachSettings: TipAttachmentSettings;
    dmTemplateAttachSettings: TipAttachmentSettings;
    auditTextHistAttachSettings: TipAttachmentSettings;
    gridHistoryContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridHistoryGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    skillLevelElementArrayList: string[];
    skillLevelList: GInspSkillLevel;
    skillLevelDesc: string;
    auditMemoText: string;
    amSpecificCriteriaHistoryListGridConfig: TipGridConfig<AmCriteria>;
    amSpecificCriteriaHistoryList: AmCriteria[];
    expanded: boolean;
    amSpecificCriteriaHistoryListGridHelper: GridHelper;
    dxTextBoxHeight: number;

    constructor(private amSpecificCriteriaFormViewService: AmSpecificCriteriaFormViewService, angularDataService: AngularDataService,
        amSpecificCriteriaDomain: AmSpecificCriteriaDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("amSpecificCriteriaFormView", angularDataService, navigationService, amSpecificCriteriaDomain, tipSharedService, router);

        this.domain = amSpecificCriteriaDomain;
        this.angularDataService = angularDataService;
        this.domain.record = this.domain.getNewRecord(this.userData);
        this.gridHistoryContainer = GRID_CONTAINERS_GENERIC_NAMES.AM_SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.gridHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.AM_SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.domain.memoText = "";
        this.prevMemoText = "";
        this.auditMemoText = "";
        this.skillLevelDesc = "";
        this.expanded = false;
        this.dxTextBoxHeight = 250;
        // Bug 2674600: initialize to [] so dxDataGrid's [dataSource] starts as an empty array, not
        // undefined. If we leave it undefined on first render, dxDataGrid latches "no data source"
        // and the [dataSource] update on first View History click is ignored — grid stays blank.
        this.amSpecificCriteriaHistoryList = [];
    }

    ngOnInit(): void {
        super.onInit();
        this.loadDescriptionListsData();
        // Bug 2674600: create the history gridHelper and set its gridConfig BEFORE the view renders.
        // If we wait for ngAfterViewInit, the hidden <tip-grid> inside the audit-trail modal will have
        // already rendered with a null gridConfig, causing dxDataGrid to initialize without stateStoring.
        // From that point, customLoad never fires (no getGridLayout API call) and the grid renders blank
        // on first open. By setting gridConfig here, tip-grid's first render uses the real config with
        // stateStoring present, so dxDataGrid registers customLoad during its initial creation.
        //
        // GridHelper's customLoad only uses angularDataService + genericConfigName (not the dxDataGrid
        // instance), so it's safe to construct with null here; we patch in the real instance during
        // ngAfterViewInit when the viewChild is available, in case toolbar handlers need it later.
        this.amSpecificCriteriaHistoryListGridHelper = new GridHelper(this.angularDataService, this.gridHistoryContainer,
            this.gridHistoryGenericName, null as any);
        this.amSpecificCriteriaHistoryListGridConfig = this.listGetGridConfig();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.memoTextEdited = false;
        }
        // Bug 2674600: helper was already constructed in ngOnInit so dxDataGrid would see stateStoring
        // on first render. Patch the real dxDataGrid instance in now that the viewChild is available —
        // toolbar handlers and other GridHelper methods that operate on the grid need this.
        this.amSpecificCriteriaHistoryListGridHelper.instance = this.dataGrid.getGridInstance();
        this.setEditorConfig();
    }

    loadDescriptionListsData(): Promise<boolean> {
        this.skillLevelElementArrayList = [""];
        this.amSpecificCriteriaFormViewService.getAmCriteriaDropDownInfo()
            .subscribe( data =>{
                if ( data.message ) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    Promise.resolve(false);
                } else {
                    this.skillLevelList = data.skillLevelList;
                    this.skillLevelElementArrayList = this.skillLevelList.map(item => item.skillLevel);
                    this.skillLevelElementArrayList.push("");
                    this.skillLevelElementArrayList.sort();
                    Promise.resolve(true);
                }
            });
        return Promise.resolve(false);
    }

    skillLevelChanged() {
        let skill: GInspSkillLevel = this.skillLevelList.filter(item => item.skillLevel == this.domain.record.skillLevel);
        this.skillLevelDesc =  skill ? skill.skillDesc : "";
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    setMemoAndAttachment() : void {
        this.getMemo();
        this.getAttachmentSettings();
    }

    getAttachmentSettings() {
        this.instructionAttachSettings = {
            isViewOnly:          this.readOnly,
            moduleType:          "AM",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  true,
            businessUnit:        lodash.get(this.domain.record, 'businessUnit', ''),
            attachmentGrp:       lodash.get(this.domain.record, 'attachmentGrp', 0),
            viewingDoc:          false
        };
        this.dmTemplateAttachSettings = {
            isViewOnly:          this.readOnly,
            moduleType:          "AM",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  true,
            businessUnit:        lodash.get(this.domain.record, 'businessUnit', ''),
            attachmentGrp:       lodash.get(this.domain.record, 'attachmentGrpTemplate', 0),
            viewingDoc:          false,
            useDmTemplate:       true,
            excludeDocRev:       true
        };
        this.auditTextHistAttachSettings = {
            isViewOnly:          true,
            moduleType:          "AM",
            canInsertAttachment: true,
            maxAttachmentSize:   0,
            allowProprietary:    false,
            canShowProprietary:  true,
            businessUnit:        lodash.get(this.domain.record, 'businessUnit', ''),
            attachmentGrp:       lodash.get(this.domain.record, 'attachmentGrpTemplate', 0),
            viewingDoc:          false
        };
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.dmTemplateAttachSettings);
        this.setupAttachBars(this.auditTextHistAttachSettings);
    }

    createNewComment() : void {
        this.domain.memoText = "";
        this.domain.memoTextEdited = false;
    }

    objectIsNullOrEmptyCaller(record: AmCriteria): boolean {
        return this.objectIsNullOrEmpty(this.domain.currentSelectedRecord);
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
        setHtmlConfigToComponent(this.instructionHtmlEditorComponent, editorConfig);
    }

    memoTextModified() {
        this.domain.memoTextEdited = true;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    instructionAttachmentSaveEvent(event) {
        this.domain.record.attachmentGrp = event;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    dmTemplateAttachmentSaveEvent(event) {
        this.domain.record.attachmentGrpTemplate = event;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    validationCheck() {
        if (!this.domain.record.critCode || !this.domain.record.critCode.trim()) {
            this.messageDialogBoxService.show(this.lang().ENTER_CRIT_CODE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('critCode');
            });
            return true;
        }
        if (!this.domain.record.auditType && !this.domain.record.partNumber && !this.domain.record.supplier && !this.domain.record.location && !this.domain.record.processCode) {
            this.messageDialogBoxService.show(this.lang().INVALID_CRITERIA_HEADER, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        if (this.domain.record && this.domain.record.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.record.partNumber);
        }
        if (this.domain.record && this.domain.record.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.record.supplier);
        }
        if (this.domain.record && this.domain.record.processCode){
            this.angularDataService.addMRUEntry('processCodeMRU', this.domain.record.processCode);
        }
        let recordCopy: AmCriteria = lodash.cloneDeep(this.domain.record);
        recordCopy.critDate = dateToFrmtDateDetailedWithoutAmPm( recordCopy.critDate);
        let params: AuditSpecificCriteriaUpdateRequestDTO = {
            "amCriteria":     recordCopy,
            "businessUnit":   this.userData.businessUnit,
            "memoText":       this.domain.memoText,
            "memoTextEdited": this.domain.memoTextEdited,
            "isDeleting":     false,
            "histReactivate": "",
        };
        this.amSpecificCriteriaFormViewService.updateAmSpecificCriteria(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('saveUpdateAmSpecificCriteria: ', data);
                if (data.message == 'DUPLICATE_RECORD_IN_OTHER_BU') {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace('%1%', 'Specific Criteria Code');
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.updateDmWhereUsedList();
                    data.amCriteria.critDate = dateToFrmtDateYyyyMmDd(frmtDateToDate(data.amCriteria.critDate));
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.amCriteria, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data.amCriteria);
                    this.domain.clearFlags();
                }
            });
    }

    filterBy(record: AmCriteria, item: AmCriteria) {
        return item.critCode == record.critCode && record.critRev == record.critRev;
    }

    getMemo() {
        this.domain.memoTextEdited = false;
        if (this.domain.record.instMtsn && this.domain.record.instMtsn > 0) {
            let params: MemoRequestDTO = {
                "rStatus":      "A",
                "mtsn":         this.domain.record.instMtsn,
                "moduleType":   "AM",
                "businessUnit": this.domain.record.businessUnit
            };
            this.amSpecificCriteriaFormViewService.getMemo( params )
                .subscribe( data => {
                    if ( data.message ) {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.setInstructionElement(data?.memoHtml);
                        this.prevMemoText = data?.memoHtml;
                    }
                } );
        } else {
            this.setInstructionElement("");
        }
    }

    setInstructionElement(memoHtml: string) {
        this.memoLoading = true;
        this.domain.memoText = memoHtml;
        setTimeout(() => {
            this.memoLoading = false;
        }, 100);
    }

    openAmSpecificCriteriaHistory () {
        if ( this.domain.record && this.domain.record.critCode ) {
            let params = {
                "critSn":       this.domain.record.critSn,
                "businessUnit": this.domain.record.businessUnit
            };
            this.amSpecificCriteriaFormViewService.getAmSpecificCriteriaHistory( params )
                .subscribe( data =>{
                    if ( data.message ) {
                        let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.auditMemoText = "";
                        this.amSpecificCriteriaHistoryList = [];
                        if (data.amCriteriaList) {
                            this.amSpecificCriteriaHistoryList = data.amCriteriaList;
                        }
                        // Bug 2674600: dxDataGrid inside a hidden Bootstrap modal renders with 0
                        // size and never paints rows; the populated [dataSource] is applied but
                        // ignored until something (a click on the html-editor, a resize) forces
                        // a measure + repaint — that's why data only showed on the second click.
                        // Hook the one-time shown.bs.modal event so we refresh the grid *after*
                        // the modal animation finishes and the grid container has real width/
                        // height. Same pattern as amCommonCriteriaFormView.openAuditTrail.
                        $('#amSpecificCriteriaAuditTrailModal').one('shown.bs.modal', () => {
                            this.dataGrid?.getGridInstance()?.refresh();
                        });
                        showModal('#amSpecificCriteriaAuditTrailModal');
                    }
                });
        }
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridHistoryContainer);
        gridConfig.columns = this.amSpecificCriteriaFormViewService.getListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        // gridConfig.pageSize = 10;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 && this.amSpecificCriteriaHistoryList && this.amSpecificCriteriaHistoryList.length > 0 ) {
                e.component.selectRowsByIndexes( [0] );
                let rowData = e.component.getSelectedRowsData()[0];
                if (rowData) {
                    this.loadAuditInstructionMemoText(rowData);
                }
            } else {
                this.loadAuditInstructionMemoText(keys[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadAuditInstructionMemoText(e.data);
            }
        };
        gridConfig.stateStoring = this.amSpecificCriteriaHistoryListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.amSpecificCriteriaHistoryListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadAuditInstructionMemoText (rowData: AmCriteria) {
        if (rowData.instMtsn && rowData.instMtsn != 0) {
            let memoTextReqDto: MemoRequestDTO = {
                "moduleType":   "AM",
                "rStatus":      "A",
                "mtsn":         rowData.instMtsn,
                "businessUnit": rowData.businessUnit
            };
            this.auditTextHistAttachSettings.attachmentGrp = rowData.attachmentGrp;
            this.auditTextHistAttachSettings.businessUnit = rowData.businessUnit;
            return this.amSpecificCriteriaFormViewService.getMemoText( memoTextReqDto )
                .subscribe( data => {
                    this.auditMemoText = data.text;
                });
        } else {
            this.auditMemoText = "";
        }
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.dxTextBoxHeight = 1000;
        } else {
            this.dxTextBoxHeight = 250;
        }
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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

    recordChanged(record: AmCriteria) {
        this.domain.record = record;
        this.readOnly = 
            this.domain.isViewOnly() 
            || (objectIsEmpty(record) && !this.domain.isNewRecord())
            || this.domain.record.businessUnit != this.userData.businessUnit
            || this.domain.record.rstatus == 'I';
        this.setMemoAndAttachment();
    }

    updateDmWhereUsedList(): void {
        const instructionSettings = this.instructionAttachmentBar.settings();
        this.instructionAttachSettings = {
            ...instructionSettings,
            prevAttachGrp: instructionSettings.attachmentGrp,
            attachmentGrp: this.domain.record.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                this.domain.record.critCode, "Criteria Instructions", null)
        };

        const templateSettings = this.dmTemplateAttachmentBar.settings();
        this.dmTemplateAttachSettings = {
            ...templateSettings,
            prevAttachGrp: templateSettings.attachmentGrp,
            attachmentGrp: this.domain.record.attachmentGrpTemplate,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, null,
                this.domain.record.critCode, "Criteria DM Template", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.instructionAttachSettings, this.dmTemplateAttachSettings],
            this.instructionAttachmentBar.attachmentService,
            this.instructionAttachmentBar.lang()
        );
    }
}
