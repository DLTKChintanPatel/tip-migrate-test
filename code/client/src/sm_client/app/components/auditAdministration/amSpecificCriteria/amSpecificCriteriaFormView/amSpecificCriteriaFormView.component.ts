import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { AmSpecificCriteriaFormViewService } from './amSpecificCriteriaFormView.service';
import { AmSpecificCriteriaDomain } from '../amSpecificCriteria.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { StateTransitionInfo } from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import lodash from 'lodash';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GenericCodeMaintenanceFormViewComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { AmCriteria } from 'src/sm_client/app/common/dataservice/domain/amCriteria.model';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { showModal } from './../../../../utils/htmlComponentUtils';
import { AuditSpecificCriteriaUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditSpecificCriteriaUpdateRequestDTO.model';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { dateToFrmtDateDetailedWithoutAmPm, dateToFrmtDateYyyyMmDd, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { AmSpecificCriteriaCommonController } from '../amSpecificCriteriaCommon.controller';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

@Component({
    selector: 'am-specific-criteria-form-view',
    templateUrl: './amSpecificCriteriaFormView.html'
})
export class AmSpecificCriteriaFormView extends AmSpecificCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    domain: AmSpecificCriteriaDomain;
    uiRouter: UIRouter;
    vari: any[];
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
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("amSpecificCriteriaFormView", angularDataService, uiRouter, amSpecificCriteriaDomain, tipSharedService)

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
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.changeRecordTo(this.domain.getNewRecord(this.userData));
            this.createNewComment();
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
            this.setMemoAndAttachment();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            if (!this.validationCheck()){
                TipAttachmentBarComponent.saveAttachmentBars([this.instructionAttachmentBar, this.dmTemplateAttachmentBar])
                    .then(() => {
                        this.saveData();
                    });
            }
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            TipAttachmentBarComponent.cancelAttachmentBars([this.instructionAttachmentBar, this.dmTemplateAttachmentBar])
                .then(() => {
                    this.changeRecordTo(this.domain.getCurrentSelectedRecord());
                    this.setMemoAndAttachment();
                });
        });

        this.getAttachmentSettings();
        this.loadDescriptionListsData();
        this.changeRecordTo(this.domain.currentSelectedRecord);
        this.setMemoAndAttachment();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.memoTextEdited = false;
        }
        this.amSpecificCriteriaHistoryListGridHelper = new GridHelper(this.angularDataService, this.gridHistoryContainer, 
            this.gridHistoryGenericName, this.dataGrid.getGridInstance());
        this.setEditorConfig();
    }

    loadDescriptionListsData(): Promise<boolean> {
        this.skillLevelElementArrayList = [""];
        this.amSpecificCriteriaFormViewService.getAmCriteriaDropDownInfo()
            .subscribe( data =>{
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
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

    changeRecordTo(record: AmCriteria) {
        this.domain.record = record ? lodash.cloneDeep(record) : {};
        this.recordChanged(this.domain.record);
    }

    setMemoAndAttachment() : void {
        const isAttachmentReadOnly = 
            this.readOnly || this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) 
            || this.domain.currentSelectedRecord?.rstatus == 'I' 
            || this.domain.record.businessUnit != this.userData.businessUnit;

        this.instructionAttachSettings.attachmentGrp = lodash.get(this.domain.record, 'attachmentGrp', 0);
        this.instructionAttachSettings.businessUnit = lodash.get(this.domain.record, 'businessUnit');
        this.instructionAttachSettings.isViewOnly = isAttachmentReadOnly;
        this.dmTemplateAttachSettings.attachmentGrp = lodash.get(this.domain.record, 'attachmentGrpTemplate', 0);
        this.dmTemplateAttachSettings.businessUnit = lodash.get(this.domain.record, 'businessUnit');
        this.dmTemplateAttachSettings.isViewOnly = isAttachmentReadOnly;
        this.auditTextHistAttachSettings.attachmentGrp = lodash.get(this.domain.record, 'attachmentGrpTemplate', 0);
        this.auditTextHistAttachSettings.isViewOnly = isAttachmentReadOnly;
        this.getMemo();
    }

    getAttachmentSettings() {
        this.instructionAttachSettings = {
            isViewOnly:          this.readOnly || this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) || this.domain.currentSelectedRecord?.rstatus == 'I' || this.domain.record.businessUnit != this.userData.businessUnit,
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
            isViewOnly:          this.readOnly || this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) || this.domain.currentSelectedRecord?.rstatus == 'I' || this.domain.record.businessUnit != this.userData.businessUnit,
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
            this.messageDialogBoxService.show(this.vari[0].ENTER_CRIT_CODE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('critCode');
            });
            return true;
        }
        if (!this.domain.record.auditType && !this.domain.record.partNumber && !this.domain.record.supplier && !this.domain.record.location && !this.domain.record.processCode) {
            this.messageDialogBoxService.show(this.vari[0].INVALID_CRITERIA_HEADER, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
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
                $log.info('saveUpdateAmSpecificCriteria: ', data);
                if (data.message == 'DUPLICATE_RECORD_IN_OTHER_BU') {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace('%1%', 'Specific Criteria Code');
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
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
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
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
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        showModal('#amSpecificCriteriaAuditTrailModal');
                        this.auditMemoText = "";
                        this.amSpecificCriteriaHistoryList = data.amCriteriaList ? data.amCriteriaList : [];
                        this.amSpecificCriteriaHistoryListGridConfig = this.listGetGridConfig();
                    }
                });
        }
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridHistoryContainer);
        gridConfig.columns = this.amSpecificCriteriaFormViewService.getListGridColumns( this.vari[0] );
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
            $log.info( 'onContentReady', e );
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
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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

    recordChanged(record: AmCriteria) {
        this.domain.record = record;
        this.readOnly = 
            this.domain.isViewOnly() 
            || (objectIsEmpty(record) && !this.domain.isNewRecord())
            || this.domain.record.businessUnit != this.userData.businessUnit;
    }

    updateDmWhereUsedList(): void {
        this.instructionAttachmentBar.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, null, 
            this.domain.record.critCode, "Criteria Instructions", null);
        this.dmTemplateAttachmentBar.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, null, 
            this.domain.record.critCode, "Criteria DM Template", null);
        let dmAttachmentBarComponents = [this.instructionAttachmentBar, this.dmTemplateAttachmentBar];
        dmAttachmentBarComponents.forEach(att => {
            att.settings.prevAttachGrp = att.settings.attachmentGrp;
        });
        this.instructionAttachmentBar.settings.attachmentGrp = this.domain.record.attachmentGrp;
        this.dmTemplateAttachmentBar.settings.attachmentGrp = this.domain.record.attachmentGrpTemplate;
        TipAttachmentBarComponent.updateDmWhereUsedList(dmAttachmentBarComponents);
    }
}
