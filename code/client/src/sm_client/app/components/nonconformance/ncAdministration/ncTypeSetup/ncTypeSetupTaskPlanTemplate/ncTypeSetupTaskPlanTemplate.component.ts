// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from '../../../../../services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupTaskPlanTemplateService } from './ncTypeSetupTaskPlanTemplate.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { TaskPlanTemplateForNcTypeDTO } from 'src/sm_client/app/common/dataservice/dto/TaskPlanTemplateForNcTypeDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';
import { TipAttachmentSettings, TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import Query from "devextreme/data/query";
import { showModal, hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { NcTaskPlanTemplateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateResponseDTO.model';
import { NcTaskPlanTemplateUpper } from 'src/sm_client/app/common/dataservice/domain/ncTaskPlanTemplateUpper.model';
import { NcTaskPlanTemplateLower } from 'src/sm_client/app/common/dataservice/domain/ncTaskPlanTemplateLower.model';

@Component({
    selector: 'nc-type-setup-task-plan-template',
    templateUrl: './ncTypeSetupTaskPlanTemplate.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,        DxHtmlEditorModule,        GridComponent,        FormsModule
    ],    
})
export class NcTypeSetupTaskPlanTemplate extends NcTypeSetupCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<TaskPlanTemplateForNcTypeDTO, NcTypeSetupDomain, NcTypeSetupTaskPlanTemplateService> {

    domain: NcTypeSetupDomain;
    relationService: NcTypeSetupTaskPlanTemplateService;
    selectedRelationIndex: number;
    selectedRelation: TaskPlanTemplateForNcTypeDTO;
    selectedRelationOriginalData: TaskPlanTemplateForNcTypeDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: TaskPlanTemplateForNcTypeDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<TaskPlanTemplateForNcTypeDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    taskPlanTemplateUpperGridContainer: string;
    taskPlanTemplateLowerGridContainer: string;
    ncTaskTemplateCodeAttachSettings: TipAttachmentSettings;
    ncTaskTemplateCodeText : string;
    warningMessOkAction: Function;
    @ViewChild("ncTypeSetupTaskPlanTemplateGrid") dataGrid: GridComponent;
    @ViewChild("ncTypeTaskPlanCommentsEditor") ncTypeTaskPlanCommentsEditor: DxHtmlEditorComponent;
    @ViewChild("ncTypeCommentsAttachments") ncTypeCommentsAttachmentsComponent: TipAttachmentBarComponent;
    @ViewChild("warningMess") warningMessageModal: ElementRef;
    @ViewChild("taskPlanTemplateSelect") taskPlanTemplateSelect: ElementRef;
    @ViewChild("ncTypeTaskPlanTemplateUpperGrid") ncTypeTaskPlanTemplateUpperGrid: GridComponent;
    @ViewChild("ncTypeTaskPlanTemplateLowerGrid") ncTypeTaskPlanTemplateLowerGrid: GridComponent;

    warningMessage: string;
    taskPlanTemplateLookupKey: any;
    taskPlanTemplates: NcTaskPlanTemplateResponseDTO[];
    taskPlanTemplateLower: NcTaskPlanTemplateLower[];
    taskPlanTemplateUpper: NcTaskPlanTemplateUpper;
    taskPlanTemplateUpperGridConfig: TipGridConfig<NcTaskPlanTemplateUpper>;
    taskPlanTemplateLowerGridConfig: TipGridConfig<NcTaskPlanTemplateLower>;

    constructor(relationService: NcTypeSetupTaskPlanTemplateService, ncTypeSetupDomain: NcTypeSetupDomain, ncTypeSetupService: NcTypeSetupService, tipSharedService: TipSharedService, private router: Router) {
        super("ncTypeSetupTaskPlanTemplate", ncTypeSetupService, ncTypeSetupDomain, tipSharedService);
        this.relationService = relationService;
        this.domain = ncTypeSetupDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TASK_PLAN_TEMPLATE_NC_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TASK_PLAN_TEMPLATE_NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.taskPlanTemplateUpperGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER;
        this.taskPlanTemplateLowerGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER;

        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();
        this.warningMessOkAction = () => {};

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit() {
        this.setEditorConfig();
        this.initAttachmentBars();
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess() {
        // Use Appropriate menu item key for relation tab
        if (this.isNcTypeModuleViewOnly()) {
            this.relationIsScreenReadOnly = true;
        } else {
            if (this.domain.getCurrentSelectedRecord()) {
                this.relationIsScreenReadOnly = false;
            } else {
                this.relationIsScreenReadOnly = true;
            }
        }
    }

    loadGridData() {
        if (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().typeCode) {
            let params = {
                "ncType": this.domain.getCurrentSelectedRecord().typeCode,
                "businessUnit": this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.taskPlanTemplateList != null) {
                        this.gridData = data.taskPlanTemplateList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    warningMessClickOk () {
        let warningMessOkAction = this.warningMessOkAction;
        this.warningMessOkAction = () => {};
        warningMessOkAction();
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this.vari[0], this.domain);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<TaskPlanTemplateForNcTypeDTO,
            NcTypeSetupDomain, NcTypeSetupTaskPlanTemplateService>(this, gridColumns, this.domain);

        gridConfig.editing.allowUpdating = !this.relationIsScreenReadOnly;
        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("disposition", "allowEditing", false);
                e.component.columnOption("templateName", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("disposition", "allowEditing", true);
                e.component.columnOption("templateName", "allowEditing", true);
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        // Remove if not necessary
        gridConfig.onEditorPreparing = (e) => {
            if ( e.parentType == 'dataRow' && e.dataField == 'disposition' ) {
                e.editorElement.classList.add("uppercase");
                e.editorOptions.maxLength = 3;
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data["disposition"] = args.value ? args.value.toUpperCase() : null;
                    e.row.data.isEdited = "T";
                    this.dataChangedInGrid();
                };
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            let index = this.gridData.indexOf(e.data);
            if (index != this.selectedRelationIndex || this.domain.ncType.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };

        return gridConfig;
    }

    // Remove if not necessary to add findforms to any of the columns
    showFindFormEllipsis(data) {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        // populate with necesary fields
        let newRelation = {
            "ncTypeTaskPlanTemplatePk": 0,
            "ncType":                   this.domain.ncType.typeCode,
            "businessUnit":             this.domain.ncType.businessUnit,
            "disposition":              "",
            "templateName":             "",
            "dateModified":             null,
            "whoModified":              this.userData.loginId,
            "isNew":                    "T",
            "isEdited":                 "F",
            "isDelete":                 "F"
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        // Findform to insert single row if necessary
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    saveRelationChanges() {
        // Remove validation if not necessary
        if (!this.isTaskPlanListInvalid()) {
            // Use appropriate params
            let params = {
                "taskPlanTemplateList": this.gridData,
                "businessUnit":         this.domain.ncType.businessUnit,
            };
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadGridData();
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        }
    }

    isTaskPlanListInvalid() {
        let error = false;
        for (let i = 0;i < this.gridData.length;i++) {
            if (!this.gridData[i].disposition) {
                this.warningMessage = this.vari[0].INVALID_DISPOSITION;
                this.setDelayEditCell(i, 'disposition');
                showModal(this.warningMessageModal.nativeElement);
                error = true;
                break;
            } else if (!this.gridData[i].templateName) {
                this.warningMessage = this.vari[0].INVALID_TASK_PLAN_TEMPLATE;
                this.setDelayEditCell(i, 'templateName');
                showModal(this.warningMessageModal.nativeElement);
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0;i < this.gridData.length && !error;i++) {
                for (let j = 0; j!=i && j < this.gridData.length && this.gridData[i].isEdited == "T" && !error;j++) {
                    if ( this.gridData[j].disposition == this.gridData[i].disposition && this.gridData[j].templateName == this.gridData[i].templateName) {
                        this.warningMessage = this.vari[0].DUPLICATE_RECORD;
                        this.setDelayEditCell(i, 'disposition');
                        showModal(this.warningMessageModal.nativeElement);
                        error = true;
                        break;
                    }
                }
            }
        }
        return error;
    }

    setDelayEditCell(index, dataField) {
        let ncTypeTaskPlanTemplatePk = this.gridData[index].ncTypeTaskPlanTemplatePk;
        let rows = this.getFilteredTaskPlanTemplateNcTypeList();
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].ncTypeTaskPlanTemplatePk === ncTypeTaskPlanTemplatePk) {
                this.warningMessOkAction = () => {
                    this.dataGrid.getGridInstance().editCell(i, dataField);
                };
            }
        }
    }

    getFilteredTaskPlanTemplateNcTypeList () {
        let dataGrid = this.dataGrid.getGridInstance();
        if ( dataGrid ) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = Query(this.gridData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        // Use appropriate params
        this.selectedRelation.isDelete = "T";
        let params = {
            "taskPlanTemplateList": [this.selectedRelation],
            "businessUnit": this.selectedRelation.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid() {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.ncTypeTaskPlanCommentsEditor, editorConfig);
    }

    initAttachmentBars () {
        this.ncTaskTemplateCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.ncTaskTemplateCodeAttachSettings );
        this.domain.allAttachmentBars = [ this.ncTypeCommentsAttachmentsComponent ];
    }

    openTaskPlanTemplatesGrid (rowIndex) {
        if (this.relationIsScreenReadOnly) {
            return;
        }
        this.taskPlanTemplateLookupKey = this.dataGrid.getGridInstance().getKeyByRowIndex(rowIndex);
        this.taskPlanTemplates = [];
        this.taskPlanTemplateLower = null;
        this.taskPlanTemplateUpper = null;
        this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
        this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
        let request = {
            "ncType":       this.domain.ncType.typeCode,
            "businessUnit": this.userData.businessUnit
        };
        this.relationService.getTaskPlanTemplate( request )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: taskPlanTemplates', data );
                if ( data.message ) {
                    this.router.navigate(['error'], { queryParams: { "data": data.message }  });
                } else {
                    this.taskPlanTemplates = data.taskPlanTemplates;
                }
            } );
        showModal(this.taskPlanTemplateSelect.nativeElement);
    }

    getTaskPlanTemplateUpperGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateUpperGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.relationService.getTaskPlanGridTemplateUpperColumns( this.vari[0] );
        gridConfig.height = 250;
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                // let rows = gridGetSelectedRowsDataAll( this.taskPlanTemplateUpperGridContainer );
                let rows = this.ncTypeTaskPlanTemplateUpperGrid.getGridInstance().getSelectedRowsData();
                this.taskPlanTemplateUpper = rows[0].ncTaskPlanTemplateUpper;
                this.taskPlanTemplateLower = rows[0].ncTaskPlanTemplateLower;
            }
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateLowerGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.relationService.getTaskPlanGridTemplateLowerColumns( this.vari[0] );
        gridConfig.height = 250;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = e.component;
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
                let ncTaskCodeRowData = e.component.getSelectedRowsData()[0];
                // TODO: Fix hlog usage - $log.info( 'onContentRead Template', ncTaskCodeRowData );
                if ( ncTaskCodeRowData ) {
                    this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.ncTaskTemplateCodeAttachSettings.attachmentGrp = e.data.attachGrpTaskPlan;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged Template', e );
            this.loadNcTaskTemplateCodeMemoText( e );
        };

        return gridConfig;
    }

    loadNcTaskTemplateCodeMemoText ( e ) {
        e.currentSelectedRowKeys.forEach(( rowData ) => {
            let ncTaskTemplateCodeTextReqDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if ( ncTaskTemplateCodeTextReqDto.mtsn != null && ncTaskTemplateCodeTextReqDto.mtsn != 0 ) {
                this.relationService.getMemoText( ncTaskTemplateCodeTextReqDto )
                    .subscribe( data => {
                        rowData.ncTaskCodeText = data.text;
                        this.ncTaskTemplateCodeText = data.text;
                    } );
            } else {
                this.ncTaskTemplateCodeText = '';
                rowData.ncTaskCodeText = '';
            }
        } );
    }

    selectTaskPlanTemplate () {
        // TODO: Fix hlog usage - $log.info( 'insertTask Template' );
        hideModal(this.taskPlanTemplateSelect.nativeElement);
        if (this.taskPlanTemplateUpper) {
            this.dataGrid.getGridInstance().byKey(this.taskPlanTemplateLookupKey).then(data => {
                data.templateName = this.taskPlanTemplateUpper.templateName;
            });
        }
    }

    onTemplateNameValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.templateName = e.value.toUpperCase();
        this.selectedRelation.isEdited = 'T';
        this.domain.relationDataEdited = true;
        this.dataChangedInGrid();
    }

    dataChangedInGrid() {
        this.domain.relationDataEdited = true;
    }

    cleanup ( eventType, transitionInfo ) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
                if (this.domain.relationDataEdited) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
