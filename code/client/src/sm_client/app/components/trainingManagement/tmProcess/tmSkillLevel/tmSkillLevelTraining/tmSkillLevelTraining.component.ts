import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
import { DxHtmlEditorComponent } from "devextreme-angular";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { CourseTemplateFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/courseTemplateFindForm/courseTemplateFindForm.component";
import { SkillClassificationFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/skillClassificationFindForm/skillClassificationFindForm.component";
import { SkillLevelFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component";
import { TrainingTypeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/trainingTypeFindForm/trainingTypeFindForm.component";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { getGridInstance, GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { TmSkillLevelDomain } from "../tmSkillLevel.domain";
import { TmSkillLevelService } from "../tmSkillLevel.service";
import { TmSkillLevelCommonController } from "../tmSkillLevelCommonController";
import { TmSkillLevelTrainingService } from "./tmSkillLevelTraining.service";
import lodash from 'lodash';
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TmSkillToCourseTemplate } from "src/sm_client/app/common/dataservice/domain/tmSkillToCourseTemplate.model";
import { TmSkillToPrereqSkill } from "src/sm_client/app/common/dataservice/domain/tmSkillToPrereqSkill.model";
import { TmSkillToProc } from "src/sm_client/app/common/dataservice/domain/tmSkillToProc.model";
import { FindFormSkillLevelRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormSkillLevelRequestDTO.model";
import { GetSkillTrainingGridDataResponseDTO } from "src/sm_client/app/common/dataservice/dto/getSkillTrainingGridDataResponseDTO.model";
import $log from 'hlog';
import { ValueChangedEvent } from "devextreme/ui/text_box";
import { GInspSkillLevel } from "src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model";
import { TmTrainingType } from "src/sm_client/app/common/dataservice/domain/tmTrainingType.model";
import { GInspSkillClass } from "src/sm_client/app/common/dataservice/domain/gInspSkillClass.model";
import { TmCourseTemplates } from "src/sm_client/app/common/dataservice/domain/tmCourseTemplates.model";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import dxDataGrid from "devextreme/ui/data_grid";
import { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";

interface TypeCodeDropDownItem {
    id: string;
    name: string;
}

type TmSkillLevelTrainingGridRecord = TmSkillToProc | TmSkillToPrereqSkill | TmSkillToCourseTemplate;

@Component({
    selector: 'tm-skill-level-training',
    templateUrl: './tmSkillLevelTraining.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        SkillLevelFindFormComponent,
        TrainingTypeFindFormComponent,
        SkillClassificationFindFormComponent,
        CourseTemplateFindFormComponent,
        TipTrueFalseValueDirective
    ],
})
export class TmSkillLevelTraining extends TmSkillLevelCommonController implements OnInit, OnDestroy, AfterViewInit {

    tmSkillLevelTrainingService: TmSkillLevelTrainingService;
    domain: TmSkillLevelDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    trainingCommentAttachmentSetting: TipAttachmentSettings;

    trainingTypeCodeArray: TypeCodeDropDownItem[];
    durationTypeArray: TypeCodeDropDownItem[];
    requiredArray: TypeCodeDropDownItem[];
    frequencyTypeArray: TypeCodeDropDownItem[];

    @ViewChild('skillLevelTrainingCommentsTextContainer') trainingCommentComponent: DxHtmlEditorComponent;
    @ViewChild('skillLevelTrainingCommentAttach') trainingCommentAttachmentComponet: TipAttachmentBarComponent;
    @ViewChild('applicableProcListGrid') applicableProcListDataGrid: GridComponent;
    @ViewChild('preqSkillsReqListGrid') preqSkillReqListDataGrid: GridComponent;
    @ViewChild('courseTempListGrid') courseTempListDataGrid: GridComponent;

    applicableProcListGridHelper: GridHelper;
    applicableProcListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    applicableProcListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    preSkillsReqListGridHelper: GridHelper;
    preqSkillsReqListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    preqSkillsReqListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    courseTempListGridHelper: GridHelper;
    courseTempListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    courseTempListGenericName: GRID_CONTAINERS_GENERIC_NAMES;

    applicableProcListGridConfig:  TipGridConfig<TmSkillToProc>;
    preqSkillsReqListGridConfig:  TipGridConfig<TmSkillToPrereqSkill>;
    courseTempListGridConfig: TipGridConfig<TmSkillToCourseTemplate>;

    selectedRelationIndexForApplicableGrid: number;
    newRecIndexForApplicableGrid: number;
    selectedRelationIndexForPreReqGrid: number;
    newRecIndexForPreReqGrid: number;
    selectedRelationIndexForCourseTempGrid: number;
    newRecIndexForCourseTempGrid: number;

    tmSkillLevelFindFormComponent = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(element: SkillLevelFindFormComponent) {
        this.tmSkillLevelFindFormComponent.componentSetter(element);
    };

    tmSkillClassificationFindFormComponent = new LazyLoadedChildHelper<SkillClassificationFindFormComponent>();
    @ViewChild(SkillClassificationFindFormComponent) set skillClassificationFindFormInit(element: SkillClassificationFindFormComponent) {
        this.tmSkillClassificationFindFormComponent.componentSetter(element);
    }

    tipTrainingTypeFindFormComponent = new LazyLoadedChildHelper<TrainingTypeFindFormComponent>();
    @ViewChild(TrainingTypeFindFormComponent) set trainingTypeFindFormInit(element: TrainingTypeFindFormComponent) {
        this.tipTrainingTypeFindFormComponent.componentSetter(element);
    }

    tipCourseTemplateFindFormComponent = new LazyLoadedChildHelper<CourseTemplateFindFormComponent>();
    @ViewChild(CourseTemplateFindFormComponent) set courseTemplateFindFormInit(element: CourseTemplateFindFormComponent) {
        this.tipCourseTemplateFindFormComponent.componentSetter(element);
    }

    trainingText: string;
    dateModified?: string;
    gridCanEdit: boolean;
    disableDeleteButton: boolean;
    skillToPrereqSkillgridDataKey: TmSkillToPrereqSkill;
    courseTemplateGridDataKey: TmSkillToCourseTemplate;

    constructor(tmSkillLevelTrainingService: TmSkillLevelTrainingService,
        tmSkillLevelDomain: TmSkillLevelDomain, tipSharedService: TipSharedService, tmSkillLevelService: TmSkillLevelService, router: Router) {
            super("tmSkillLevelDetail", tmSkillLevelDomain, tipSharedService, tmSkillLevelService, router);
            this.angularDataService = tipSharedService.angularDataService;
            this.domain = tmSkillLevelDomain;
            this.tmSkillLevelTrainingService = tmSkillLevelTrainingService;
    }

    ngOnInit(): void {
        super.onInit();
        this.applicableProcListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_APPLICABLE_PROCEDURES_GRID_CONTAINER;
        this.applicableProcListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_APPLICABLE_GRID_GENERIC_NAME;
        this.preqSkillsReqListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PRE_REQ_SKILLS_LIST_GRID_CONTAINER;
        this.preqSkillsReqListGenericName = GRID_CONTAINERS_GENERIC_NAMES.PRE_REQ_SKILL_LIST_GENERIC_NAME;
        this.courseTempListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.COUTRSE_TEMP_LIST_GRID_CONTAINER;
        this.courseTempListGenericName = GRID_CONTAINERS_GENERIC_NAMES.COURSE_TEMP_LIST_GENERIC_NAME;

        this.prepareDropDownItems();
        this.gridCanEdit = !this.isTmSkillLevelViewOnly();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadGridConfigAndGetData();
            this.loadCommentData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initAttachmentBars();
        this.setEditorConfigForCommentText();
        this.applicableProcListGridHelper = new GridHelper(this.angularDataService, this.applicableProcListGridContainer, this.applicableProcListGenericName,
            this.applicableProcListDataGrid.getGridInstance());
        this.preSkillsReqListGridHelper = new GridHelper(this.angularDataService, this.preqSkillsReqListGridContainer, this.preqSkillsReqListGenericName,
            this.preqSkillReqListDataGrid.getGridInstance());
        this.courseTempListGridHelper = new GridHelper(this.angularDataService, this.courseTempListGridContainer, this.courseTempListGenericName,
            this.courseTempListDataGrid.getGridInstance());
        this.loadGridConfigAndGetData();
        this.loadCommentData();
    }

    prepareDropDownItems(): void {
        this.trainingTypeCodeArray = [
            {
                "id":   '',
                "name": ''
            },
            {
                "id":   'M',
                "name": this.lang().MANDATORY
            },
            {
                "id":   'O',
                "name": this.lang().OPTIONAL
            }
        ];

        this.durationTypeArray = [
            {
                "id":   '',
                "name": ''
            },
            {
                "id":   'H',
                "name": this.lang().HOURS
            },
            {
                "id":   'D',
                "name": this.lang().DAYS
            },
            {
                "id":   'W',
                "name": this.lang().WEEKS
            },
            {
                "id":   'M',
                "name": this.lang().MONTHS
            },
            {
                "id":   'Y',
                "name": this.lang().YEARS
            }
        ];

        this.requiredArray = [
            {
                "id":   '',
                "name": ''
            },
            {
                "id":   'T',
                "name": this.lang().TRUE
            },
            {
                "id":   'F',
                "name": this.lang().FALSE
            }
        ];

        this.frequencyTypeArray = [
            {
                "id":   '',
                "name": ''
            },
            {
                "id":   'D',
                "name": this.lang().DAYS
            },
            {
                "id":   'W',
                "name": this.lang().WEEKS
            },
            {
                "id":   'M',
                "name": this.lang().MONTHS
            },
            {
                "id":   'Y',
                "name": this.lang().YEARS
            }
        ];
    }

    initAttachmentBars (): void {
        this.trainingCommentAttachmentSetting = {
            "isViewOnly":          this.isTmSkillLevelViewOnly(),
            "moduleType":          "TM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            // "isNotLegacy":         true
        };

        this.setupAttachBars( this.trainingCommentAttachmentSetting );
        this.domain.allAttachmentBarComponents = [ this.trainingCommentAttachmentComponet ];
        this.domain.trainingCommentAttachmentComponet = this.trainingCommentAttachmentComponet;
        this.domain.trainingCommentAttachmentSetting = this.trainingCommentAttachmentSetting;
    }

    loadCommentData (): void {
        this.trainingCommentAttachmentSetting.attachmentGrp = this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.attachmentGrp2 : 0;
        this.trainingCommentAttachmentSetting.businessUnit = this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit;
        if (!isNullOrEmpty(this.domain.currentSelectedRecord) && this.domain.currentSelectedRecord.isTrainingTextRevised != "T" && this.domain.saveDataDisable) {
            if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.skillTrainMtsn > 0) {
                let memoRequestDto: MemoRequestDTO = {
                    "moduleType":   "TM",
                    "rStatus":      "A",
                    "mtsn":         this.domain.currentSelectedRecord.skillTrainMtsn,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                    this.tmSkillLevelService.getMemo( memoRequestDto )
                        .subscribe( response => {
                            this.trainingText = response.memoHtml;
                        } );
                } else {
                    this.trainingText  = "";
                }
            } else {
                this.trainingText = "";
            }
        } else {
            this.trainingText = lodash.get(this.domain.currentSelectedRecord, "trainingText", "");
        }
    }

    trainingAttachmentSaveEvent(attachmentGrp: number): void {
        this.domain.currentSelectedRecord.attachmentGrp2 = attachmentGrp;
        this.domain.currentSelectedRecord.isAttachment2Modified = "T";
        this.dataModified();
    }

    tariningChanged(): void {
        this.domain.currentSelectedRecord.isTrainingTextRevised = "T";
        this.domain.currentSelectedRecord.trainingText = this.trainingText;
        this.dataModified();
    }

    dataModified (): void {
        if (!this.isTmSkillLevelViewOnly() ) {
            this.domain.dataChanged = true;
            // this.domain.recordModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            this.domain.recordEdited = true;
            // this.domain.currentSelectedRecord.isFirstReceiptModified = true;
        }
    }

    loadGridConfigAndGetData(): void {
        if (this.domain.currentSelectedRecord) {
            this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
            this.dateModified = this.domain.currentSelectedRecord.dateModified ? dateToFrmtDateDetailed(this.domain.currentSelectedRecord.dateModified) : null;
        }
        this.initializeGridRelatedVariables();

        this.applicableProcListGridConfig =  this.getApplicableProcGridConfig(this);
        this.preqSkillsReqListGridConfig =  this.getPreqSkillsReqGridConfig(this);
        this.courseTempListGridConfig = this.getCourseTempListGridConfig(this);
        this.loadCommentData();
        this.loadGridData();
    }

    initializeGridRelatedVariables(): void {
        //applicable proc grid
        this.domain.applicableProcList = [];
        this.selectedRelationIndexForApplicableGrid = 0;
        this.newRecIndexForApplicableGrid = 0;
        this.domain.isGridDataModifiedApplicableGrid = false;

        //pre skill req grid
        this.domain.preqSkillsReqList = [];
        this.selectedRelationIndexForPreReqGrid = 0;
        this.newRecIndexForPreReqGrid = 0;
        this.domain.isGridDataModifiedPreReqGrid = false;

        //course temp grid
        this.domain.courseTempList = [];
        this.selectedRelationIndexForCourseTempGrid = 0;
        this.newRecIndexForCourseTempGrid = 0;
        this.domain.isGridDataModifiedCourseTempGrid = false;
    }

    loadGridData(): void {
        if (this.domain.currentSelectedRecord) {
            let params: FindFormSkillLevelRequestDTO = {
                "skillLevel":   this.domain.currentSelectedRecord.skillLevel,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.tmSkillLevelTrainingService.getSkillTrainingGridData(params).subscribe(data =>{
                let response: GetSkillTrainingGridDataResponseDTO = data;
                if (response.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(response.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.applicableProcList = response.tmSkillToProcList ? response.tmSkillToProcList : [];
                    this.domain.preqSkillsReqList = response.tmSkillToPrereqSkillList ? response.tmSkillToPrereqSkillList : [];
                    this.domain.courseTempList = response.tmSkillToCourseTemplateList ? response.tmSkillToCourseTemplateList : [];
                }
            });
        }
    }

    getApplicableProcGridConfig(self: TmSkillLevelTraining): TipGridConfig<TmSkillToProc> {
        let gridConfig: TipGridConfig<TmSkillToProc> = GridComponent.getGridDefaultConfig(this.applicableProcListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillLevelTrainingService.getApplicableColumnList( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 200;
        gridConfig.paging =  {
           pageSize: 10
        }
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = this.applicableProcListDataGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndexForApplicableGrid) {
                self.selectedRelationIndexForApplicableGrid = 0;
                e.component.selectRowsByIndexes( [0] );
            } else {
                e.component.selectRowsByIndexes([this.newRecIndexForApplicableGrid]);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            if (e.parentType == 'dataRow' && e.dataField == 'appProcedure') {
                e.editorOptions.maxLength = 40;
                self.columnValueChangedForApplicableProc(e, "appProcedure");
            }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.domain.applicableProcList.indexOf(e.data);
            if (index != self.selectedRelationIndexForApplicableGrid || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("appProcedure", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("appProcedure", "allowEditing", true);
            }
            // if ( self.domain.isGridDataModifiedApplicableGrid == false) {
            self.newRecIndexForApplicableGrid = self.domain.applicableProcList.indexOf(e.data);
            e.component.selectRowsByIndexes([self.newRecIndexForApplicableGrid]);
            // } else {
            //     e.cancel = true;
            // }
            // self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (self.domain.isGridDataModifiedApplicableGrid == false) {
            let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
            if (data) {
                self.selectedRelationIndexForApplicableGrid = self.domain.applicableProcList.indexOf(data);
            } else {
                self.selectedRelationIndexForApplicableGrid = self.domain.applicableProcList.length - 1;
            }
            // } else {
            //     e.component.selectRowsByIndexes(self.selectedRelationIndexForApplicableGrid);
            // }
        };

        gridConfig.stateStoring = this.applicableProcListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.applicableProcListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    addRowApplicableProc(): void {
        let row: TmSkillToProc = {
            "tmSkillToProcPk": 0,
            "skillLevel":      this.domain.currentSelectedRecord.skillLevel,
            "businessUnit":    this.domain.currentSelectedRecord.businessUnit,
            "appProcedure":    "",
        };
        this.domain.applicableProcList.push(row);
        this.selectedRelationIndexForApplicableGrid = this.domain.applicableProcList.length - 1;
        this.newRecIndexForApplicableGrid = this.selectedRelationIndexForApplicableGrid;
        let dataGrid = this.applicableProcListDataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndexForApplicableGrid]);
        this.dataChangedInApplicableProcGrid();
    }

    deleteRowAppcProc(self: TmSkillLevelTraining ): void {
        let dataGrid = self.applicableProcListDataGrid.getGridInstance();
        let selectedRows: TmSkillToProc[] = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys: TmSkillToProc[] = dataGrid.getSelectedRowKeys();
            rowKeys.forEach(row => {
                $log.info( 'clickDelete row', row );
                let rIndex: number = GridHelper.gridGetRowIndexByKey( self.applicableProcListDataGrid.getGridInstance(), row );
                self.domain.applicableProcList.splice(rIndex, 1 );
            });
            self.dataChangedInApplicableProcGrid();
        }
    }

    dataChangedInApplicableProcGrid (): void {
        if ( !this.isTmSkillLevelViewOnly() ) {
            this.domain.isGridDataModifiedApplicableGrid = true;
            this.dataModified();
        }
    }

    columnValueChangedForApplicableProc(e, fieldName: string): void {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            self.dataChangedInApplicableProcGrid();
        };
    }

    getPreqSkillsReqGridConfig(self: TmSkillLevelTraining): TipGridConfig<TmSkillToPrereqSkill> {
        let gridConfig: TipGridConfig<TmSkillToPrereqSkill> = GridComponent.getGridDefaultConfig(this.preqSkillsReqListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillLevelTrainingService.getPreqSkillGridColumnsList( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 200;
        gridConfig.paging = {
            pageSize: 10
        }
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results',
        // };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
            // "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = this.preqSkillReqListDataGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndexForPreReqGrid) {
                self.selectedRelationIndexForPreReqGrid = 0;
                e.component.selectRowsByIndexes( [0] );
            } else {
                e.component.selectRowsByIndexes([this.newRecIndexForPreReqGrid]);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.domain.preqSkillsReqList.indexOf(e.data);
            if (index != self.selectedRelationIndexForPreReqGrid || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("prereqSkill", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("prereqSkill", "allowEditing", true);
            }
            e.component.columnOption("origBusinessUnit", "allowEditing", false);
            e.component.columnOption("skillLevelDesc", "allowEditing", false);
            e.component.columnOption("businessUnit", "allowEditing", false);
            // if ( self.domain.isGridDataModifiedPreReqGrid == false) {
            self.newRecIndexForPreReqGrid = self.domain.preqSkillsReqList.indexOf(e.data);
            e.component.selectRowsByIndexes([self.newRecIndexForPreReqGrid]);
            // } else {
            //     e.cancel = true;
            // }
            // self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (self.domain.isGridDataModifiedPreReqGrid == false) {
            let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
            if (data) {
                self.selectedRelationIndexForPreReqGrid = self.domain.preqSkillsReqList.indexOf(data);
            } else {
                self.selectedRelationIndexForPreReqGrid = self.domain.preqSkillsReqList.length - 1;
            }
            // } else {
            //     e.component.selectRowsByIndexes(self.selectedRelationIndexForPreReqGrid);
            // }
        };
        gridConfig.onRowUpdating = ( e ) => {
            $log.info( 'onRowUpdating', e );
            // if ( this.itemMasterRecord.businessUnit != this.userData.businessUnit ) {
            //     e.cancel = true;
            // } else {
            // let defer = $.Deferred();
            // this.deleteRow( e.data, defer, e);
            // e.cancel = defer.promise();
            // }
        };
        gridConfig.stateStoring = this.preSkillsReqListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.preSkillsReqListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    addRowPrereqSkill(): void {
        let row: TmSkillToPrereqSkill = {
            "tmSkillToPrereqSkillPk": 0,
            "skillLevel":             this.domain.currentSelectedRecord.skillLevel,
            "businessUnit":           this.domain.currentSelectedRecord.businessUnit,
            "prereqSkill":            "",
            "origBusinessUnit":       ""
        };
        this.domain.preqSkillsReqList.push(row);
        this.selectedRelationIndexForPreReqGrid = this.domain.preqSkillsReqList.length - 1;
        this.newRecIndexForPreReqGrid = this.selectedRelationIndexForPreReqGrid;
        let dataGrid = this.preqSkillReqListDataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndexForPreReqGrid]);
        this.dataChangedInPrereqSkillGrid();
    }

    deleteRowPrereqSkill(self: TmSkillLevelTraining ): void {
        let dataGrid = self.preqSkillReqListDataGrid.getGridInstance();
        let selectedRows: TmSkillToPrereqSkill[] = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys: TmSkillToPrereqSkill[] = dataGrid.getSelectedRowKeys();
            rowKeys.forEach(row => {
                $log.info( 'clickDelete row', row );
                let rIndex: number = GridHelper.gridGetRowIndexByKey( self.preqSkillReqListDataGrid.getGridInstance(), row );
                self.domain.preqSkillsReqList.splice(rIndex, 1 );
            });
            self.dataChangedInPrereqSkillGrid();
        }
    }

    dataChangedInPrereqSkillGrid (): void {
        if ( !this.isTmSkillLevelViewOnly() ) {
            this.domain.isGridDataModifiedPreReqGrid = true;
            this.dataModified();
        }
    }

    columnValueChangedForPrereqSkill(e, fieldName: string): void {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            self.dataChangedInPrereqSkillGrid();
        };
    }

    getCourseTempListGridConfig(self: TmSkillLevelTraining): TipGridConfig<TmSkillToCourseTemplate> {
        let gridConfig: TipGridConfig<TmSkillToCourseTemplate> = GridComponent.getGridDefaultConfig(this.courseTempListGridContainer);//Load default config from Grid Component
        gridConfig.columns = this.tmSkillLevelTrainingService.getCourseTempGridColumnsList( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 200;
        gridConfig.paging = {
            pageSize: 10
        }
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results',
        // };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
            // "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = this.courseTempListDataGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndexForCourseTempGrid) {
                self.selectedRelationIndexForCourseTempGrid = 0;
                e.component.selectRowsByIndexes([ 0] );
            } else {
                e.component.selectRowsByIndexes([this.newRecIndexForCourseTempGrid]);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            // if ( e.dataField == 'courseId' ) {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.maxLength = 40;
            //     self.columnValueChangedForCourseTemp(e, "courseId");
            // }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.domain.courseTempList.indexOf(e.data);
            if (index != self.selectedRelationIndexForCourseTempGrid || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("courseId", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("courseId", "allowEditing", true);
            }
            e.component.columnOption("businessUnit", "allowEditing", false);
            // if ( self.domain.isGridDataModifiedCourseTempGrid == false) {
            self.newRecIndexForCourseTempGrid = self.domain.courseTempList.indexOf(e.data);
            e.component.selectRowsByIndexes([self.newRecIndexForCourseTempGrid]);
            // } else {
            //     e.cancel = true;
            // }
            // self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (self.domain.isGridDataModifiedCourseTempGrid == false) {
            let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
            if (data) {
                self.selectedRelationIndexForCourseTempGrid = self.domain.courseTempList.indexOf(data);
            } else {
                self.selectedRelationIndexForCourseTempGrid = self.domain.courseTempList.length - 1;
            }
            // } else {
            //     e.component.selectRowsByIndexes(self.selectedRelationIndexForCourseTempGrid);
            // }
        };

        gridConfig.stateStoring = this.courseTempListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.courseTempListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    addRowCourseTemp(): void {
        let row: TmSkillToCourseTemplate = {
            "tmSkillToCourseTemplPk": 0,
            "skillLevel":             this.domain.currentSelectedRecord.skillLevel,
            "businessUnit":           this.domain.currentSelectedRecord.businessUnit,
            "courseId":               ""
        };
        this.domain.courseTempList.push(row);
        this.selectedRelationIndexForCourseTempGrid = this.domain.courseTempList.length - 1;
        this.newRecIndexForCourseTempGrid = this.selectedRelationIndexForCourseTempGrid;
        let dataGrid = this.courseTempListDataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndexForCourseTempGrid]);
        this.dataChangedInCourseTemplateGrid();
    }

    deleteRowCourseTemp( self: TmSkillLevelTraining): void {
        let dataGrid = self.courseTempListDataGrid.getGridInstance();
        let selectedRows: TmSkillToCourseTemplate[] = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys: TmSkillToCourseTemplate[] = dataGrid.getSelectedRowKeys();
            rowKeys.forEach(row => {
                $log.info( 'clickDelete row', row );
                let rIndex: number = GridHelper.gridGetRowIndexByKey( self.courseTempListDataGrid.getGridInstance(), row );
                self.domain.courseTempList.splice(rIndex, 1 );
            });
            self.dataChangedInCourseTemplateGrid();
        }
    }

    columnValueChangedForCourseTemp(e, fieldName): void {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            self.dataChangedInCourseTemplateGrid();
        };
    }

    dataChangedInCourseTemplateGrid (): void {
        if ( !this.isTmSkillLevelViewOnly() ) {
            this.domain.isGridDataModifiedCourseTempGrid = true;
            this.dataModified();
        }
    }

    // Common delete call
    deleteWarn (dataGrid: dxDataGrid, deleteFunction: Function): void {
        let selectedRows: TmSkillLevelTrainingGridRecord[] = dataGrid.getSelectedRowsData();
        if ( selectedRows && selectedRows[0]) {
            this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if(response == MESSAGE_DIALOG_BOX.YES) {
                    deleteFunction(this);
                }
            })
        }
    }

    // Skill Level Find Form

    openSkillLevelFindFormModal(index: number): void {
        if (!this.isTmSkillLevelViewOnly()) {
            let datagrid = this.preqSkillReqListDataGrid.getGridInstance();
            this.skillToPrereqSkillgridDataKey = datagrid.getKeyByRowIndex(index);
            this.tmSkillLevelFindFormComponent.loadComponent().then(skillLevelFindForm => {
                skillLevelFindForm.showFindForm()
            });
        }
    }

    skillLevelFindFormGridClickOK(selectedRowData: GInspSkillLevel[]): void {
        if (lodash.size(selectedRowData) > 0 && selectedRowData[0].skillLevel) {
            if (!this.checkIfSameRecordExist(selectedRowData[0].skillLevel, this.domain.preqSkillsReqList, "prereqSkill")) {
                this.skillToPrereqSkillgridDataKey.prereqSkill = selectedRowData[0].skillLevel;
                this.skillToPrereqSkillgridDataKey.skillLevelDesc = selectedRowData[0].skillDesc;
                this.skillToPrereqSkillgridDataKey.origBusinessUnit = selectedRowData[0].businessUnit;
                this.dataChangedInPrereqSkillGrid();
            } else {
                this.warningMessage = this.getVariMessage("PREREQ_SKILL_LEVEL_RECORD_EXIST");
                this.warningMessage = this.warningMessage.replace("%1%", selectedRowData[0].skillLevel);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    checkIfSameRecordExist(valueToBeMatched: string, dataSourceList: TmSkillLevelTrainingGridRecord[], propertyValue: string): boolean {
        for (let i = 0;i < dataSourceList.length;i++) {
            if (valueToBeMatched == dataSourceList[i][propertyValue]) {
                return true;
            }
        }
        return false;
    }

    openTrainingTypeModal(): void {
        if (!this.isTmSkillLevelViewOnly()) {
            this.tipTrainingTypeFindFormComponent.loadComponent().then(trainingTypeFindForm => {
                trainingTypeFindForm.showFindForm(false);
            });
        }
    }

    trainingTypeFindFormGridClickOK(selectedRowData: TmTrainingType[]): void {
        if (lodash.size(selectedRowData) > 0  &&  selectedRowData[0].trainingType) {
            this.domain.currentSelectedRecord.trainingType = selectedRowData[0].trainingType;
            this.dataModified();
        }
    }

    openSkillClassModal(): void {
        if (!this.isTmSkillLevelViewOnly()) {
            this.tmSkillClassificationFindFormComponent.loadComponent().then(skillClassificationFindForm => {
                skillClassificationFindForm.showFindForm(false);
            });
        }
    }

    skillClassificationFindFormGridClickOK(selectedRowData: GInspSkillClass[]): void {
        if (lodash.size(selectedRowData) > 0 &&selectedRowData[0].skillClass) {
            this.domain.currentSelectedRecord.skillClass = selectedRowData[0].skillClass;
            this.dataModified();
        }
    }

    openCourseTemplateFindFormModal(index: number): void {
        if (!this.isTmSkillLevelViewOnly()) {
            let datagrid = this.courseTempListDataGrid.getGridInstance();
            this.courseTemplateGridDataKey = datagrid.getKeyByRowIndex(index);
            this.tipCourseTemplateFindFormComponent.loadComponent().then(courseTemplateFindForm => {
                courseTemplateFindForm.showFindForm(false);
            });
        }
    }

    courseTemplateFindFormGridClickOK(selectedRowData: TmCourseTemplates[]): void {
        if (lodash.size(selectedRowData) > 0 && selectedRowData[0].courseId) {
            if (!this.checkIfSameRecordExist(selectedRowData[0].courseId, this.domain.courseTempList, "courseId")) {
                this.courseTemplateGridDataKey.courseId = selectedRowData[0].courseId;
                // this.courseTemplateGridDataKey.courseDesc = selectedRowData[0].courseDesc;
                this.courseTemplateGridDataKey.businessUnit = selectedRowData[0].businessUnit;
                this.dataChangedInCourseTemplateGrid();
            } else {
                this.warningMessage = this.getVariMessage("COURSE_TEMPLATE_RECORD_EXIST");
                this.warningMessage = this.warningMessage.replace("%1%", selectedRowData[0].courseId);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    openAuditTrail(): void {
       this.domain.dispatchEvent("OPEN_AUDIT_TRAIL");
    }

    onPrereqSkillValueChanged(e: ValueChangedEvent, options): void {
        options.setValue(e.value ? e.value.toUpperCase() : '');
        this.dataChangedInPrereqSkillGrid();
    }

    onCourseIdValueChanged(e: ValueChangedEvent, options): void {
        options.setValue(e.value ? e.value.toUpperCase() : '');
        this.dataChangedInCourseTemplateGrid();
    }

    setEditorConfigForCommentText(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.tariningChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.isTmSkillLevelViewOnly();

        setHtmlConfigToComponent(this.trainingCommentComponent, editorConfig);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo?.goingToState);

                const destState = transitionInfo?.goingToState || "";
                const isWithinSkillLevel = destState.includes("tmskillleveldetail") || destState.includes("tmskillleveltraining");

                // Block navigating outside skill-level module if we're creating a new record OR have unsaved changes
                if ((!this.domain.saveDataDisable) && !isWithinSkillLevel) {
                    const warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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
