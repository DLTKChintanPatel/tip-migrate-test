"use strict";
import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TmPersonnelToSkillRelationCommonController } from "../tmPersonnelToSkillRelationCommon.controller";
import { TmSkillRelationListService } from "./tmSkillRelationList.service";
import { TmPersonnelToSkillRelationDomain } from "../tmPersonnelToSkillRelation.domain";
import { TmPersonnelToSkillRelationService } from "../tmPersonnelToSkillRelation.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import DataSource from 'devextreme/data/data_source';
import { SkillRelationListByPersonnelCommonRequestDTO } from 'src/sm_client/app/common/dataservice/dto/skillRelationListByPersonnelCommonRequestDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { PersonnelToSkillRelationSaveUpdateDelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/personnelToSkillRelationSaveUpdateDelRequestDTO.model';
import { compareDateWithoutTime, dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { FindFormSkillLevelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormSkillLevelRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { SkillRelationRecord } from 'src/sm_client/app/common/dataservice/dto/skillRelationRecord.model';
import { SkillToEmpTestRecord } from 'src/sm_client/app/common/dataservice/dto/skillToEmpTestRecord.model';
import { GSkillsToEmpHist } from 'src/sm_client/app/common/dataservice/domain/gSkillsToEmpHist.model';
import { isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

export interface FrequencyObject {
    frequency: number;
    frequencyType: string;
}

@Component({
    selector: 'tm-skill-relation-list',
    templateUrl: './tmSkillRelationList.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        TipDateFieldModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        SkillLevelFindFormComponent
    ],    
})
export class TmSkillRelationListComponent extends TmPersonnelToSkillRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    tmSkillRelationListGridContainer: string;
    tmSkillRelationListGenericName: string;
    tmSkillRelationListGridData: SkillRelationRecord[];
    selectedRelationIndex: number;
    newRecIndex: number;
    isGridDataModified: boolean;
    tmTestResultListGridContainer: string;
    tmTestResultListGenericName: string;
    tmTestResultGridData: SkillToEmpTestRecord[];
    tmEmpToSkillHistListGridContainer: string;
    tmEmpToSkillHistListGenericName: string;
    tmEmpToSkillHistList: GSkillsToEmpHist[];
    gridCanEdit: boolean;
    qyeryButton: boolean;
    repaintGrid: boolean;
    firstLoad: boolean;
    testResultArray: string[];
    selectedSkillRowData: SkillRelationRecord = {};
    tmSkillRelationListGridConfig: TipGridConfig<SkillRelationRecord>;
    tmTestResultListGridConfig: TipGridConfig<SkillToEmpTestRecord>;
    messageDialogBoxService: MessageDialogBoxService;
    mapSource: DataSource;
    commentAttachmentSetting: TipAttachmentSettings;
    commentAttachmentAuditSetting: TipAttachmentSettings;
    disableAddRemove: boolean;
    gridDataKey: SkillRelationRecord;
    targetRow: any;
    testModalRecord: any = {};
    commentsText: string;
    currentDate: string;
    commentsTextAudit: string;
    isMultiSelectedSkillLevel: boolean;
    empToSkillHistoryListGridConfig: TipGridConfig<GSkillsToEmpHist>;
    tmSkillRelationListGridHelper: GridHelper;
    tmTestResultListGridHelper: GridHelper;
    tmEmpToSkillHistListGridHelper: GridHelper;
    listDataUpdated: boolean = false;
    frequencyMap: Map<string, FrequencyObject>;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("commentsAttachment") commentsAttachmentmentComponent: TipAttachmentBarComponent;
    @ViewChild("commentsAuditHtmlEditor") commentsAuditHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("commentAuidtAttachment") commentsAuditAttachmentmentComponent: TipAttachmentBarComponent;
    @ViewChild("tmSkillRelationListGrid") tmSkillRelationListGridComponent: GridComponent;
    @ViewChild("tmTestResultListGrid") tmTestResultListGridComponent: GridComponent;
    @ViewChild("tmEmpToSkillHistListGrid") tmEmpToSkillHistListGridComponent: GridComponent;

    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>(); 
    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(element: SkillLevelFindFormComponent) {
        this.skillLevelFindForm.componentSetter(element);
    }

    constructor(public tmSkillRelationListService: TmSkillRelationListService,
        public tmPersonnelToSkillRelationService: TmPersonnelToSkillRelationService,
        public domain: TmPersonnelToSkillRelationDomain,
        public tipSharedService: TipSharedService, router: Router) {
            super("tmSkillRelationList", tmPersonnelToSkillRelationService, domain, tipSharedService, router);
            this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.tmSkillRelationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_SKILL_RELATION_BY_PERSONNEL_GRID_CONTAINER;
        this.tmSkillRelationListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_SKILL_RELATION_BY_PERSONNEL_GRID_GENERIC_NAME;
        this.tmSkillRelationListGridData = [];
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;

        this.tmTestResultListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_TEST_RESULT_GRID_CONTAINER;
        this.tmTestResultListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_TEST_RESULT_GRID_GENERIC_NAME;
        this.tmTestResultGridData = [];

        this.tmEmpToSkillHistListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_EMP_TO_SKILL_HIST_GRID_CONTAINER;
        this.tmEmpToSkillHistListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_EMP_TO_SKILL_HIST_GRID_GENERIC_NAME;
        this.tmEmpToSkillHistList = [];

        this.gridCanEdit = !this.isTmSkillRelationByPersonnelViewOnly();
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.testResultArray = [ "P", "F", "N" ];
        this.selectedSkillRowData = {};
        this.targetRow = null;
        this.isMultiSelectedSkillLevel = false;
        this.refreshMapSource();
        this.frequencyMap = new Map();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.loadListData();
        });

        // TODO: Replace with Angular Router guard - this.uiRouter.transitionService.onBefore({to: "**"}, transition => {
            if ( this.domain.dataChanged ) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), MESSAGE_DIALOG_BOX.OK);
                // return false; // Commented out for Angular Router
            }
        //});

        this.loadListData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.tmSkillRelationListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.tmSkillRelationListGridContainer, 
            this.tmSkillRelationListGenericName, this.tmSkillRelationListGridComponent.getGridInstance())
        this.tmTestResultListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.tmTestResultListGridContainer, 
            this.tmTestResultListGenericName , this.tmTestResultListGridComponent.getGridInstance())
        this.tmEmpToSkillHistListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.tmEmpToSkillHistListGridContainer, 
            this.tmEmpToSkillHistListGenericName, this.tmEmpToSkillHistListGridComponent.getGridInstance())
        this.getEditorConfigForComments();
        this.getEditorConfigForCommentsAudit();
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.tmSkillRelationListGridConfig = this.listGetGridConfig();
                this.tmTestResultListGridConfig = this.testResultGetGridConfig();
            });
        } else {
            this.tmSkillRelationListGridConfig = this.listGetGridConfig();
            this.tmTestResultListGridConfig = this.testResultGetGridConfig();
        }
        this.initAttachmentBars();
    }
    
    refreshMapSource(): void {
        this.mapSource = new DataSource({
            "store":    this.tmSkillRelationListGridData.slice(),
            "paginate": false
        });
    }

    initAttachmentBars(): void {
        this.commentAttachmentSetting = {
            "isViewOnly":          this.isTmSkillRelationByPersonnelViewOnly(),
            "moduleType":          "TM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.commentAttachmentAuditSetting = {
            "isViewOnly":          true,
            "moduleType":          "TM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.commentAttachmentSetting );
        this.setupAttachBars( this.commentAttachmentAuditSetting );
        this.domain.allAttachmentBarSettings = [ this.commentAttachmentSetting ];
        this.domain.allAttachmentBarComponents = [this.commentsAttachmentmentComponent, this.commentsAuditAttachmentmentComponent];
    }

    loadListData(selectedRelationIndex?: number, newRecIndex?: number): void {
        if (!objectIsEmpty(this.domain.selectedListRow) && this.domain.selectedListRow.pisn > 0) {
            this.tmSkillRelationListGridData = [];
            this.selectedRelationIndex = selectedRelationIndex ? selectedRelationIndex : 0;
            this.newRecIndex = newRecIndex ? newRecIndex : 0;
            this.isGridDataModified = false;
            this.domain.dataChanged = false;
            let params: SkillRelationListByPersonnelCommonRequestDTO = {
                "pisn":         this.domain.selectedListRow.pisn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };
            this.tmSkillRelationListService.getSkillLevelListByPersonnel(params).subscribe(data =>{
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.listDataUpdated = true;
                    this.tmSkillRelationListGridData = data.skillRealtionList ? data.skillRealtionList : [];
                    this.refreshMapSource();
                }
            });
        }
    }

    listGetGridConfig(): TipGridConfig<SkillRelationRecord> {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillRelationListService.getListGridColumns( this.lang(), this.isTmSkillRelationByPersonnelViewOnly() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled": false,
            "pageSize": 10
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);

            let dataGrid = this.tmSkillRelationListGridComponent.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0) {
                this.selectedRelationIndex = this.tmSkillRelationListGridData?.length > 0? 0: -1;
                if (this.selectedRelationIndex >= 0) {
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedSkillRowData = this.tmSkillRelationListGridData?.length > 0? this.tmSkillRelationListGridData[this.selectedRelationIndex]: {};
                this.loadSkillRelatedData();
            } else if (this.listDataUpdated) {
                // This block is accessed when the list data is updated after selected row change is saved or cancelled
                this.listDataUpdated = false;
                if (this.tmSkillRelationListGridData?.length > 0) {
                    this.selectedRelationIndex = this.tmSkillRelationListGridData?.length > this.selectedRelationIndex? this.selectedRelationIndex: 0;
                    this.selectedSkillRowData = this.selectedRelationIndex >= 0? this.tmSkillRelationListGridData[this.selectedRelationIndex]: {};
                    this.loadSkillRelatedData();
                }
            }

            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);
            this.domain.tmSkillRelationListData = (this.mapSource.store() as any)._array;

            if (filter || sortOptions) {
                this.mapSource.load().then((items) => {
                    // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                    this.domain.tmSkillRelationListData = items;
                    if (this.newRecIndex == -1) {
                        this.newRecIndex = this.tmSkillRelationListGridData?.length > 0? 0: -1;
                        if (this.newRecIndex >= 0) {
                            e.component.selectRowsByIndexes([this.newRecIndex]);
                        }
                        this.selectedSkillRowData = this.tmSkillRelationListGridData?.length > 0? this.tmSkillRelationListGridData[this.newRecIndex]: {};
                        this.loadSkillRelatedData();
                    }
                });
            }
        };

        gridConfig.onRowUpdated = (e) =>{
            // TODO: Fix hlog usage - $log.info('onRowUpdated', e);
            e.data.isNewOrModified = true;
            this.dataChanged();
        };

        let superOnCellClick = gridConfig.onCellClick;
        gridConfig.onCellClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            if (!this.domain.dataChanged) {
                e.component.selectRows(e.data, false);
                superOnCellClick(e);
                if (e.data) {
                    e.component.columnOption("origBusinessUnit", "allowEditing", false);
                    e.component.columnOption("skillDesc", "allowEditing", false);
                    e.component.columnOption("businessUnit", "allowEditing", false);
                    if (e.data.classesReq == "T" && this.domain.tmPwadmin.alwSkillValidationOverride == "T") {
                        e.component.columnOption("dateSkillObtained", "allowEditing", true);
                        e.component.columnOption("dateSkillExpires", "allowEditing", true);
                        e.component.columnOption("dateExtended", "allowEditing", true);
                    } else if (e.data.classesReq == "T") {
                        e.component.columnOption("dateSkillObtained", "allowEditing", false);
                        e.component.columnOption("dateSkillExpires", "allowEditing", false);
                        e.component.columnOption("dateExtended", "allowEditing", false);
                    }
                    if (e.data && e.data.businessUnit != this.userData.businessUnit ) {
                        e.component.columnOption("skillLevel", "allowEditing", false);
                        e.component.columnOption("skillReq", "allowEditing", false);
                        e.component.columnOption("dateSkillObtained", "allowEditing", false);
                        e.component.columnOption("dateSkillExpires", "allowEditing", false);
                        e.component.columnOption("dateExtended", "allowEditing", false);
                        e.component.columnOption("reasonModified", "allowEditing", false);
                        e.component.columnOption("courseOfStudy", "allowEditing", false);
                        e.component.columnOption("schoolName", "allowEditing", false);
                        e.component.columnOption("dateAttended", "allowEditing", false);
                        e.component.columnOption("documentAchieved", "allowEditing", false);
                        e.component.columnOption("designationAchieved", "allowEditing", false);
                    } else if (e.data && e.data.gskillsToEmpPk > 0) {
                        e.component.columnOption("skillLevel", "allowEditing", false);
                    } else if (e.data && e.data.gskillsToEmpPk == 0) {
                        e.component.columnOption("skillLevel", "allowEditing", true);
                    }
                }

                this.newRecIndex = this.tmSkillRelationListGridData ? this.tmSkillRelationListGridData.findIndex(item => item.skillLevel == e.data.skillLevel) : 0;
                this.selectedSkillRowData = e.data ? e.data : {};
                e.component.selectRows([this.selectedSkillRowData], false);
            } else {
               
                if (e.data && e.data.gskillsToEmpPk > 0) {
                    e.component.columnOption("skillLevel", "allowEditing", false);
                } else if (e.data && e.data.gskillsToEmpPk == 0) {
                    e.component.columnOption("skillLevel", "allowEditing", true);
                }
                if (e.data && this.tmSkillRelationListGridData.length > 0) {
                    this.selectedRelationIndex = this.tmSkillRelationListGridData ? this.tmSkillRelationListGridData.findIndex(item => item.skillLevel == e.data.skillLevel) : 0;
                    this.newRecIndex = this.selectedRelationIndex;
                }
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                this.selectedSkillRowData = e.component.getSelectedRowsData()? e.component.getSelectedRowsData()[0]: {};
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {

            let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
            if (data) {
                this.selectedRelationIndex = this.tmSkillRelationListGridData.findIndex(item => item.skillLevel == data.skillLevel);
                this.selectedSkillRowData = data;
            } else {
                if (this.tmSkillRelationListGridData && this.tmSkillRelationListGridData.length > 0) {
                    this.selectedRelationIndex = this.tmSkillRelationListGridData.length <= this.selectedRelationIndex ? 0: this.selectedRelationIndex;
                    this.selectedSkillRowData = this.tmSkillRelationListGridData[this.selectedRelationIndex];
                    e.component.selectRows([this.selectedSkillRowData], false);
                } else {
                    this.selectedSkillRowData = {};
                    this.selectedRelationIndex = -1;
                }
            }
            this.newRecIndex = this.selectedRelationIndex;
            this.loadSkillRelatedData();
        };

        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            
            if(e.parentType == 'dataRow' && e.dataField == 'dateSkillObtained') {
                e.editorOptions.onValueChanged = (args: any) => {
                    e.setValue(args.value);
                    this.validFrequncy(e.row.data.skillLevel, e.row.data.businessUnit);
                };
            }
        };

        gridConfig.stateStoring = this.tmSkillRelationListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.tmSkillRelationListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    dataChanged(): void {
        if ( !this.isTmSkillRelationByPersonnelViewOnly() ) {
            this.isGridDataModified = true;
            this.domain.dataChanged = true;
        }
    }

    columnValueChanged(e: any, fieldName: string): void {
        e.editorOptions.onValueChanged = (args) => {
            //, TODO: Fix hlog usage - $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            this.dataChanged();
        };
    }

    addRowSkillRecord(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            let row = {
                "GSkillsToEmpPk":      0,
                "gSkillsToEmpPk":      0,
                "skillLevel":          "",
                "skillDesc":           "",
                "loginid":             this.domain.selectedListRow.loginId,
                "businessUnit":        this.domain.selectedListRow.businessUnit,
                "origBusinessUnit":    "",
                "dateSkillObtained":   null,
                "dateSkillExpires":    null,
                "rStatus":             "A",
                "dateExtended":        null,
                "revision":            0,
                //"dateExtended":             null,
                "reasonModified":      "",
                "dateModified":        null,
                "whoModified":         "",
                "testScore":           "",
                "testResult":          "",
                "dateResult":          null,
                "skillRelMtsn":        0,
                "attachmentGrp":       0,
                "nextEscDate":         null,
                "lastEscLoginid":      "",
                "pisn":                this.domain.selectedListRow.pisn,
                "skillReq":            "F",
                "courseOfStudy":       "",
                "schoolName":          "",
                "dateAttended":        null,
                "documentAchieved":    "",
                "designationAchieved": "",
                "escsn":               0,
                "isNewOrModified":     true
            };
            setTimeout(() => {
                this.tmSkillRelationListGridData.push(row);
                this.refreshMapSource();
                this.selectedRelationIndex = this.tmSkillRelationListGridData.length - 1;
                this.newRecIndex = this.selectedRelationIndex;
                let dataGrid = this.tmSkillRelationListGridComponent.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
                this.dataChanged();
                this.disableAddRemove = true;
            }, 0);
        });
    }

    deleteRowFromGrid(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            setTimeout(() => {
                let dataGrid = this.tmSkillRelationListGridComponent.getGridInstance();
                let selectedRows = dataGrid.getSelectedRowsData();
                if ( selectedRows ) {
                    let rowKeys = dataGrid.getSelectedRowKeys();
                    lodash.forEach( rowKeys, ( row ) => {
                        // TODO: Fix hlog usage - $log.info( 'clickDelete row', row );
                        this.tmSkillRelationListGridData = this.tmSkillRelationListGridData.filter(tmSkillRelationGridItem => !lodash.isEqual(tmSkillRelationGridItem, row));
                    } );
                    this.commentAttachmentSetting.attachmentGrp = 0;
                    this.refreshMapSource();
                    this.dataChanged();
                }
            }, 0);
        });
    }

    deleteWarn(): void {
        let dataGrid = this.tmSkillRelationListGridComponent.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && selectedRows[0]) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRowFromGrid();
                }
            });
        }
    }

    openSkillLevelFindFormModal(index: number): void {
        this.isMultiSelectedSkillLevel = false;
        if (!this.isTmSkillRelationByPersonnelViewOnly()) {
            this.gridDataKey = undefined;
            if (this.selectedRelationIndex >= 0 && this.selectedRelationIndex < this.tmSkillRelationListGridData.length) {
                this.gridDataKey = this.tmSkillRelationListGridData[this.selectedRelationIndex];
            }
            if (this.gridDataKey && !this.gridDataKey.gskillsToEmpPk) {
                setTimeout(() => {
                    this.skillLevelFindForm.loadComponent().then(component => {
                        component.showFindForm()
                    });
                }, 0);
            }
        }
    }

    skillLevelFindFormGridClickOK(selectedRowData: SkillLevelFindFormEvent | GInspSkillLevel[]): void {

        for(let i=0; i < selectedRowData.length; i++) {
            let frequencyObject: FrequencyObject = {
                "frequency": selectedRowData[i].frequency,
                "frequencyType": selectedRowData[i].frequencyType,
            }
            let skillLevelBu: string = selectedRowData[i].skillLevel +'_' +  selectedRowData[i].businessUnit;
            this.frequencyMap.set(skillLevelBu, frequencyObject);
        }
        if (this.isMultiSelectedSkillLevel) {
            this.skillLevelFindFormGridMutipleClickOK(selectedRowData);
        } else {
            if (selectedRowData && selectedRowData[0] && selectedRowData[0].skillLevel) {
                this.isMultiSelectedSkillLevel = false;
                if (!this.checkIfSameRecordExist(selectedRowData[0].skillLevel)) {
                    this.gridDataKey.skillLevel = selectedRowData[0].skillLevel;
                    this.gridDataKey.skillDesc = selectedRowData[0].skillDesc;
                    this.gridDataKey.appliesToAm = selectedRowData[0].appliesToAm;
                    this.gridDataKey.appliesToCa = selectedRowData[0].appliesToCa;
                    this.gridDataKey.appliesToGt = selectedRowData[0].appliesToGt;
                    this.gridDataKey.appliesToIp = selectedRowData[0].appliesToIp;
                    this.gridDataKey.appliesToNc = selectedRowData[0].appliesToNc;
                    this.gridDataKey.appliesToRi = selectedRowData[0].appliesToRi;
                    this.gridDataKey.appliesToSN = selectedRowData[0].appliesToSn;
                    this.gridDataKey.appliesToTm = selectedRowData[0].appliesToTm;
                    this.gridDataKey.testingReq = selectedRowData[0].testingReq;
                    this.gridDataKey.classesReq = selectedRowData[0].classesReq;
                    this.gridDataKey.certificateReq = selectedRowData[0].certificateReq;
                    this.gridDataKey.gradeReq = selectedRowData[0].gradeReq;
                    this.gridDataKey.origBusinessUnit = selectedRowData[0].businessUnit;
                    this.dataChanged();
                } else {
                    let warningMessage = this.lang().DUPLICATE_SKILL_LEVEL_EXIST;
                    warningMessage = warningMessage.replace("%1%", selectedRowData[0].skillLevel);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                        let dataGrid = this.tmSkillRelationListGridComponent.getGridInstance();
                        dataGrid.focus(dataGrid.getCellElement(this.newRecIndex, 'skillLevel'));
                        dataGrid.cellValue(this.newRecIndex, 'skillLevel', '');
                        dataGrid.editCell(this.newRecIndex, 'skillLevel');
                    })
                }
            }
        }
    }

    checkIfSameRecordExist(valueToBeMatched: string): boolean {
        for (let i = 0;i < this.tmSkillRelationListGridData.length;i++) {
            if (valueToBeMatched == this.tmSkillRelationListGridData[i].skillLevel && this.tmSkillRelationListGridData[i].gskillsToEmpPk > 0) {
                return true;
            }
        }
        return false;
    }

    saveDataToDb(): void {
        if (this.validateSavingData()) {
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                let dataGrid = this.tmSkillRelationListGridComponent.getGridInstance();
                dataGrid.saveEditData().then(data => {
                    this.convertDate();
                    let params: PersonnelToSkillRelationSaveUpdateDelRequestDTO = {
                        "personnelToSkillRelList": this.tmSkillRelationListGridData,
                        "businessUnit":            this.userData.businessUnit,
                        "pisn":                    this.domain.selectedListRow.pisn
                    };
                    this.tmSkillRelationListService.saveUpdateDeletePersonnelToSkillRel(params).subscribe(data =>{
                        if (data.message) {
                            let warningMessage = null;
                            if (data.message.includes("Skill Level:")) {
                                warningMessage = this.lang().PREREQ_SKILL_REQUIRED_OR_EXPIRED;
                                warningMessage = warningMessage + "\n" + data.message;
                            } else {
                                warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                            }
                            this.showWarningMessage(warningMessage);
                        } else {
                            this.updateDmWhereUsedList();
                            this.loadListData(this.selectedRelationIndex, this.newRecIndex);
                            this.tmSkillRelationListGridData.forEach( (element) => {
                                element.isNewOrModified = false;
                            });
                            this.disableAddRemove = false;
                        }
                    });
                });
            });
        }
    }

    cancelChange(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.disableAddRemove = false;
            this.selectedSkillRowData.isCommentTextRevised = 'F';
            this.loadListData(this.selectedRelationIndex, this.newRecIndex); 
        });
    }

    loadSkillRelatedData(): void {
        this.loadTestGridData();
        this.initAttachmentBars();
        this.commentAttachmentSetting.attachmentGrp = !objectIsEmpty(this.selectedSkillRowData) ? this.selectedSkillRowData.attachmentGrp : 0;
        this.commentAttachmentSetting.businessUnit = !objectIsEmpty(this.selectedSkillRowData) ? this.selectedSkillRowData.businessUnit : this.userData.businessUnit;
        if (!objectIsEmpty(this.domain.selectedListRow) && !objectIsEmpty(this.selectedSkillRowData)) {
            if (this.selectedSkillRowData.commentText && this.selectedSkillRowData.isCommentTextRevised == 'T') {
                // Do nothing
            } else if (this.selectedSkillRowData.skillRelMtsn > 0) {
                let memoRequestDto: MemoRequestDTO = {
                    "moduleType":   "TM",
                    "rStatus":      "A",
                    "mtsn":         this.selectedSkillRowData.skillRelMtsn,
                    "businessUnit": this.selectedSkillRowData.businessUnit
                };
                if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                    this.tmSkillRelationListService.getMemo( memoRequestDto )
                        .subscribe( data => {
                            this.commentsText = data.memoHtml;
                        } );
                } else {
                    this.commentsText = "";
                }
            } else {
                this.commentsText = "";
            }
        } else {
            this.commentsText = "";
        }
    }

    commentAttachmentSaveEvent(attachmentGrp: number): void {
        let row = this.selectedSkillRowData;
        if (this.targetRow) {
            row = this.targetRow;
        }
        if (!objectIsEmpty(row)) {
            row.attachmentGrp = attachmentGrp;
            this.dataChanged();
        }
    }

    commentsChanged(): void {
        if (!objectIsEmpty(this.selectedSkillRowData)) {
            this.selectedSkillRowData.isCommentTextRevised = "T";
            this.selectedSkillRowData.commentText = this.commentsText;
            this.dataChanged();
        }
    }

    // Test Result

    openTestResultModal(): void {
        this.currentDate = this.getCurrentDate();
        this.testModalRecord = {};
        this.testModalRecord.testScore = this.selectedSkillRowData.testScore;
        this.testModalRecord.newTestScore = null;
        this.testModalRecord.testResult = this.selectedSkillRowData.testResult;
        this.testModalRecord.newTestResult = "";
        this.testModalRecord.dateTested = dateToFrmtDateDetailed(this.selectedSkillRowData.dateTested);
        this.testModalRecord.newDateTested = null;
        showModal("#testResultModal");
    }

    getCurrentDate(): string {
        let currentDate = dateToFrmtDateYyyyMmDd(new Date());
        return currentDate;
    }

    testResultModalClickOk(): void {
        let dataGrid = this.tmSkillRelationListGridComponent.getGridInstance();
        // let selectedRow = dataGrid.getKeyByRowIndex(this.selectedRelationIndex);
        let selRowData = dataGrid.getSelectedRowsData();
        if (selRowData && selRowData.length > 0 && this.validFrequncy(this.selectedSkillRowData.skillLevel, this.selectedSkillRowData.businessUnit)) {
            selRowData[0].testScore = this.testModalRecord.newTestScore;
            selRowData[0].testResult =  this.testModalRecord.newTestResult;
            selRowData[0].dateTested = this.testModalRecord.newDateTested;
            this.dataChanged();
        }
    }

    //validation
    validateSavingData(): boolean {
        let isValid = true;
        for (let i = 0;i < this.tmSkillRelationListGridData.length && isValid;i++) {
            if (this.tmSkillRelationListGridData[i].isNewOrModified) {
                this.tmSkillRelationListGridData[i].commentText = this.removeHeadAndBodyTagsFromHTML(this.tmSkillRelationListGridData[i].commentText);
                // this.tmSkillRelationListGridData[i].skillReq = (this.tmSkillRelationListGridData[i].skillReq == true || this.tmSkillRelationListGridData[i].skillReq == "T") ? "T" : "F";
                if (!this.tmSkillRelationListGridData[i].skillLevel) {
                    this.showWarningMessage("PLEASE_ENTER_SKILL_LEVEL");
                    isValid = false;
                } else if (!this.dateSkilledObtainedValidate(this.tmSkillRelationListGridData[i])) {
                    isValid = false;
                } else if(!this.validFrequncy(this.tmSkillRelationListGridData[i].skillLevel, this.tmSkillRelationListGridData[i].businessUnit)) {
                    isValid = false;
                }
            }
        }
        return isValid;
    }

    dateSkilledObtainedValidate(record: SkillRelationRecord): boolean {
        if (record.dateSkillObtained || record.dateSkillExpires || record.dateExtended) {

            if (record.testingReq == 'T' && (record.testResult == 'F' || !record.dateTested)) {
                let warningMessage = this.getVariMessage('SKILL_LEVEL_REQS_THAT_A_TEST_RESULT_OTHER_THAN_FAIL');
                warningMessage = warningMessage.replace("%1%", record.skillLevel);
                this.showWarningMessage(warningMessage);
                return false;
            } else if (this.domain.tmPwadmin.alwSkillValidationOverride == "F" && record.gradeReq == 'T' && !record.testScore) {
                let warningMessage = this.getVariMessage('SKILL_LEVEL_REQUIRES_TETS_SCORE');
                warningMessage = warningMessage.replace("%1%", record.skillLevel);
                this.showWarningMessage(warningMessage);
                return false;
            } else if (this.domain.tmPwadmin.alwSkillValidationOverride == "F" && record.certificateReq == 'T' && !record.documentAchieved) {
                let warningMessage = this.getVariMessage('SKILL_LEVEL_REQUIRES_CERTIFICATE');
                warningMessage = warningMessage.replace("%1%", record.skillLevel);
                this.showWarningMessage(warningMessage);
                return false;
            } else if (compareDateWithoutTime(record.dateSkillObtained, new Date()) == 1 ) {
                let warningMessage = this.getVariMessage('DATE_SKILL_OBTAINED_CANNOT_EXCEED_TODAY');
                this.showWarningMessage(warningMessage);
                return false;
            } else if (record.dateExtended && record.dateSkillExpires && compareDateWithoutTime(record.dateExtended, record.dateSkillExpires) <= 0) {
                let warningMessage = this.getVariMessage('DATE_EXTENDED_MUST_BE_GREATER_THAN_DATE_SKILL_EXPIRES');
                this.showWarningMessage(warningMessage);
                return false;
            }

        }
        return true;
    }

    // Mutiple Insert
    openSkillLevelFindFormMultiple(): void {
        if (!this.isTmSkillRelationByPersonnelViewOnly()) {
            this.isMultiSelectedSkillLevel = true;
            this.skillLevelFindForm.loadComponent().then(component => {
                component.showFindForm(true)
            });
        }
    }

    skillLevelFindFormGridMutipleClickOK(selectedRowData: SkillLevelFindFormEvent): void {
        this.isMultiSelectedSkillLevel =  false;
        if (selectedRowData) {
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                setTimeout(() => {
                    let isDuplicateFound = false;
                    for (let j = 0;j < selectedRowData.length && !isDuplicateFound;j++) {
                        if (!this.checkIfSameRecordExist(selectedRowData[j].skillLevel)) {
                            let row = {
                                "GSkillsToEmpPk":      0,
                                "gSkillsToEmpPk":      0,
                                "skillLevel":          selectedRowData[j].skillLevel,
                                "skillDesc":           selectedRowData[j].skillDesc,
                                "loginid":             this.domain.selectedListRow.loginId,
                                "businessUnit":        this.domain.selectedListRow.businessUnit,
                                "origBusinessUnit":    selectedRowData[j].businessUnit,
                                "dateSkillObtained":   null,
                                "dateSkillExpires":    null,
                                "rStatus":             "A",
                                "dateExtended":        null,
                                "revision":            1,
                                //"dateExtended":             null,
                                "reasonModified":      "",
                                "dateModified":        null,
                                "whoModified":         "",
                                "testScore":           "",
                                "testResult":          "",
                                "dateResult":          null,
                                "skillRelMtsn":        0,
                                "attachmentGrp":       0,
                                "nextEscDate":         null,
                                "lastEscLoginid":      "",
                                "pisn":                this.domain.selectedListRow.pisn,
                                "skillReq":            "F",
                                "courseOfStudy":       "",
                                "schoolName":          "",
                                "dateAttended":        null,
                                "documentAchieved":    "",
                                "designationAchieved": "",
                                "escsn":               0,
                                "appliesToAm":         selectedRowData[j].appliesToAm,
                                "appliesToCa":         selectedRowData[j].appliesToCa,
                                "appliesToGt":         selectedRowData[j].appliesToGt,
                                "appliesToIp":         selectedRowData[j].appliesToIp,
                                "appliesToNc":         selectedRowData[j].appliesToNc,
                                "appliesToRi":         selectedRowData[j].appliesToRi,
                                "appliesToSn":         selectedRowData[j].appliesToSn,
                                "appliesToTm":         selectedRowData[j].appliesToTm,
                                "isNewOrModified":     true

                            };
                            this.tmSkillRelationListGridData.push(row);
                            this.dataChanged();
                        } else {
                            isDuplicateFound = true;
                            let warningMessage = this.lang().DUPLICATE_SKILL_LEVEL_EXIST;
                            warningMessage = warningMessage.replace("%1%", selectedRowData[j].skillLevel);
                            this.showWarningMessage(warningMessage);
                        }
                    }
                }, 0);
            });
        }
    }

    // test grid data
    testResultGetGridConfig(): TipGridConfig<SkillToEmpTestRecord> {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillRelationListService.getTestResultListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false,
            "pageSize": 10
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 200;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };

        gridConfig.stateStoring = this.tmTestResultListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.tmTestResultListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadTestGridData(): void {
        if (!objectIsEmpty(this.selectedSkillRowData) && this.selectedSkillRowData.skillLevel) {
            let params: SkillRelationListByPersonnelCommonRequestDTO = {
                "pisn":         this.domain.selectedListRow.pisn,
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "skillLevel":   this.selectedSkillRowData.skillLevel
            };
            this.tmSkillRelationListService.getSkillToEmpTestList(params).subscribe(data =>{
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.tmTestResultGridData = data.skillTestResultList ? data.skillTestResultList : [];
                }
            });
        }
    }

    // Audit Trail
    loadAuditTrailData(): void {
        this.commentsTextAudit = "";
        if (!objectIsEmpty(this.selectedSkillRowData)) {
            let params: SkillRelationListByPersonnelCommonRequestDTO = {
                "skillLevel":   this.selectedSkillRowData.skillLevel,
                "businessUnit": this.selectedSkillRowData.businessUnit,
                "pisn":         this.domain.selectedListRow.pisn,
            };
            this.tmSkillRelationListService.getTmEmptToSkillHistoryList(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal("#tmSkillLevelParentWarningModal");
                } else {
                    this.empToSkillHistoryListGridConfig = this.getEmpToSkillLevelHistoryListGridConfig();
                    this.tmEmpToSkillHistList = data.skillToEmployeeRelHistList;
                    showModal("#empToSkillLevelAuditModal");
                }
            });
        }
    }

    getEmpToSkillLevelHistoryListGridConfig(): TipGridConfig<GSkillsToEmpHist> {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillRelationListService.getListGridColumns( this.lang(), true );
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
        gridConfig.height = 300;
        // gridConfig.pageSize = 10;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getAuditCommentAndAttchmentGrp();
            }
        };

        gridConfig.stateStoring = this.tmEmpToSkillHistListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.tmEmpToSkillHistListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getAuditCommentAndAttchmentGrp(): void {
        let dataGrid = this.tmEmpToSkillHistListGridComponent.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        this.commentsTextAudit = "";
        if (selectedRows && selectedRows[0]) {
            this.commentAttachmentAuditSetting.attachmentGrp = selectedRows[0].attachmentGrp;
            this.commentAttachmentAuditSetting.businessUnit = selectedRows[0].businessUnit;
            if (selectedRows[0].skillRelMtsn > 0) {
                let memoRequestDto = {
                    "moduleType":   "TM",
                    "rStatus":      "", //We use this to fetch the audit trail of comments. Hence do not ignore R_STATUS of I while fetching.
                    "mtsn":         selectedRows[0].skillRelMtsn,
                    "businessUnit": selectedRows[0].businessUnit
                };
                if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                    this.tmSkillRelationListService.getMemo( memoRequestDto )
                        .subscribe( data => {
                            this.commentsTextAudit = data.memoHtml;
                        } );
                } else {
                    this.commentsTextAudit = "";
                }
            } else {
                this.commentsTextAudit = "";
            }
        }
    }

    getEditorConfigForComments(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.commentsChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }

    isCommentsReadOnly(): boolean {
        let isReadOnly = true;
        if (!objectIsEmpty(this.selectedSkillRowData)) {
            isReadOnly = this.isTmSkillRelationByPersonnelViewOnly() ;
        }
        return isReadOnly;
    }

    getEditorConfigForCommentsAudit(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentsAuditHtmlEditorComponent, editorConfig);
    }

    getAllDateFieldsOfTmSkillRelation(): string[] {
        return [ 'dateSkillObtained', 'dateSkillExpires', 'dateModified', 'dateExtended', 'dateTested' ];
    }

    convertDate(): void {
        let allDateFields = this.getAllDateFieldsOfTmSkillRelation();
        this.tmSkillRelationListGridData.forEach(tmSkill => {
            allDateFields.forEach(dateField => {
                tmSkill[dateField] = tmSkill[dateField] ? dateToFrmtDateDetailedWithoutAmPm(tmSkill[dateField]) : null;
            });
        });
    }

    onSkillLevelValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        options.setValue(e.value ? e.value.toUpperCase() : '');
        this.dataChanged();
        let params: FindFormSkillLevelRequestDTO = {
            "skillLevel":   options.value,
            "businessUnit": this.userData.businessUnit
        };
        let index = options.rowIndex;
        this.tipSharedService.angularDataService.findSkillLevelList(params).subscribe(data =>{
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                if (data.skillLevelList && data.skillLevelList.length > 0) {
                    let datagrid = this.tmSkillRelationListGridComponent.getGridInstance();
                    this.gridDataKey = datagrid.getKeyByRowIndex(index);
                    if (this.gridDataKey && !this.gridDataKey.gskillsToEmpPk) {
                        this.skillLevelFindFormGridClickOK(data.skillLevelList);
                    }
                }
            }
        });
    }

    showWarningMessage(message: string): void {
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }

    objectIsEmpty(obj: any): boolean {
        let isEmpty = objectIsEmpty(obj);
        return isEmpty;
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.commentsAttachmentmentComponent.settings();
        this.commentAttachmentSetting = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.selectedSkillRowData?.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null,
                this.selectedSkillRowData?.skillLevel, null, "Personnel to Skill Comments", this.domain.selectedListRow.loginId)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentAttachmentSetting],
            this.commentsAttachmentmentComponent.attachmentService,
            this.commentsAttachmentmentComponent.lang()
        );
    }

    validFrequncy(skillLevel: string, businessUnit: string): boolean {
        let params: FindFormSkillLevelRequestDTO;
        let skillLevelBu: string = skillLevel +'_' + businessUnit;
        params = {
            "skillLevel":   skillLevel,
            "businessUnit": this.userData.businessUnit
        }
        if(!this.frequencyMap.has(skillLevelBu)) {
            this.tipSharedService.angularDataService.findSkillLevelList(params).subscribe(data =>{
                let frequencyObject: FrequencyObject = {
                    "frequency": data.skillLevelList[0].frequency,
                    "frequencyType": data.skillLevelList[0].frequencyType,
                }
                this.frequencyMap.set(skillLevelBu, frequencyObject);
                return this.checkFrequencyRecord(frequencyObject);
            });
        }
        else {
            let frequencyObject: FrequencyObject = this.frequencyMap.get(skillLevelBu);
            return this.checkFrequencyRecord(frequencyObject);
        }
        return true;
    }

    checkFrequencyRecord(frequencyObject: FrequencyObject): boolean {
        if (!isObjectNullOrEmpty(frequencyObject) && ((frequencyObject.frequency && frequencyObject.frequencyType != 'N') || frequencyObject.frequencyType == 'N')) {
            return true;
        }
        else {
            this.tipSharedService.messageDialogBoxService.show('PLEASE_RESOLVE_SKILL_LEVEL_FREQUENCY_SETUP', MESSAGE_DIALOG_BOX.OK).then(() => { 
                setTimeout(() => {
                    this.tmSkillRelationListGridComponent.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, 'dateSkillObtained')
                 }, 100);
            });
            return false;
        }
    }
}
