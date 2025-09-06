'use strict';
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TmClassSchedulingCommonController } from '../tmClassSchedulingCommon.controller';
import { TmTrainingClassRecord, TmClassSchedulingDomain } from '../tmClassScheduling.domain';
import { TmClassSchedulingService } from '../tmClassScheduling.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ClassSchedulingListService } from './classSchedulingList.service';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { QueryBuilderConfig, QueryBuilderField, QueryParamsType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import dxDataGrid from 'devextreme/ui/data_grid';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';

@Component({
    selector: 'class-scheduling-list',
    templateUrl: './classSchedulingList.html',
    standalone: true,
    imports: [QueryBuilderComponent, GridComponent],
    
})
export class ClassSchedulingListComponent extends TmClassSchedulingCommonController implements OnInit, OnDestroy, AfterViewInit {
    queryArg: QueryBuilderConfig;
    tmTrainingClassListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    tmTrainingClassListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    tmTrainingClassListGridConfig: TipGridConfig<TmTrainingClassRecord>;
    tmTrainingClassListGridHelper: GridHelper;
    tmTrainingClassListDataSource: TipGridDataSource<TmTrainingClassRecord>;
    tmTrainingClassListData: TmTrainingClassRecord[];
    @ViewChild(GridComponent) tmTrainingClassGrid: GridComponent;
    addCol: {[key: string]: QueryBuilderField;};

    constructor(public classSchedulingListService: ClassSchedulingListService, tmClassSchedulingService: TmClassSchedulingService, tmClassSchedulingDomain: TmClassSchedulingDomain, tipSharedService: TipSharedService, router: Router) {
        super('classSchedulingList', tmClassSchedulingDomain, tmClassSchedulingService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.tmTrainingClassListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_TRAINING_CLASS_LIST_GRID_CONTAINER;
        this.tmTrainingClassListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_TRAINING_CLASS_LIST_GENERIC_NAME;
        this.queryArg = {
            "queryType":    'TM_CLS',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     true,
            "addCol":       this.domain.addCol
        };
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.tmTrainingClassListDataSource.refreshMapSource();
            this.updateGridRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.tmTrainingClassListGridHelper = new GridHelper(this.angularDataService, this.tmTrainingClassListGridContainer, this.tmTrainingClassListGenericName, this.tmTrainingClassGrid.getGridInstance());
        this.loadData();
    }

    loadData(): void {
        this.tmTrainingClassListGridConfig = this.getListGridConfigs();
        this.tmTrainingClassListData = [];
        if (this.domain.originalGridData) {
            this.tmTrainingClassListData = this.domain.originalGridData;
            this.queryArg.autoLoad = false;
            this.updateDataSource();
        } else if (this.domain.lastQuery) {
            this.queryData(this.domain.lastQuery);
        }
    }

    updateGridRow(): void {
        let dataGrid: dxDataGrid = this.tmTrainingClassGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false).then(() => {
            setTimeout(()=> {
                GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.currentSelectedRecord);
            }, 300);
        });
    }

    getListGridConfigs(): TipGridConfig<TmTrainingClassRecord> {
        let gridConfig: TipGridConfig<TmTrainingClassRecord> = GridComponent.getGridDefaultConfig(this.tmTrainingClassListGridContainer);///Load default config from Grid Component
        gridConfig.columns = this.classSchedulingListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info(`onContentReady, start: ${new Date().getTime() - this.domain.startMs}`);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            this.tmTrainingClassListDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true, changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.tmTrainingClassListDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.domain.gridSettings = e.component.state();
            e.component.endUpdate();
            // TODO: Fix hlog usage - $log.info(`onContentReady, end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (this.domain.currentRecordIndex > -1) {
                this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                this.getClassPurpose(this.domain.currentSelectedRecord);
                this.getInstructorComments(this.domain.currentSelectedRecord);
            } else {
                this.domain.currentSelectedRecord = {};
                this.domain.originalRecord = {};
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.updateGridRow();
                    this.getInstructorsDeptNum();
                }
            }
        };
        gridConfig.stateStoring = this.tmTrainingClassListGridHelper.initGridStateStoring(this.domain.gridSettings);
        gridConfig.toolbar = this.tmTrainingClassListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    queryFomQueryBuilder($event: QueryParamsType): void {
        this.queryData($event.params, $event.querySource);
    }

    queryData(params: QueryRequestDTO, qsource?: string): void {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        params.rStatus =  this.domain.addCol.showLine.val == true ? "A" : "I";
        // TODO: Fix hlog usage - $log.info('queryData: ', params);
        this.domain.lastQuery = params;
        // TODO: Fix hlog usage - $log.info(`queryClassSchedule, start: ${new Date().getTime() - this.domain.startMs}`);
        this.classSchedulingListService.queryClassSchedule(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info(`queryClassSchedule, received: ${new Date().getTime() - this.domain.startMs}`);
            // TODO: Fix hlog usage - $log.info('queryClassSchedule: ', data);
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.tmClassScheduleDTO;
                this.domain.originalGridData.forEach(record => this.convertDate(record));
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.originalGridData.length > 0 ? this.domain.originalGridData[0] : {};
                this.tmTrainingClassListData = this.domain.originalGridData;
                this.domain.currentGridResults = this.domain.originalGridData;
                this.updateDataSource();
                this.getInstructorsDeptNum();
            }
        });
    }

    clearQuery(): void {
        this.domain.qfQuery = {};
    }

    updateDataSource(): void {
        this.tmTrainingClassListDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
    }

    getClassPurpose(record: TmTrainingClassRecord): void {
        if (record && record.tcMtsn && record.tcMtsn > 0) {
            let params: MemoRequestDTO = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = record.tcMtsn;
            params.businessUnit = record.businessUnit;
            this.tmClassSchedulingService.getMemoText(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord.classPurpose = data.memoHtml;
                }
            });
        }
    }

    getInstructorComments(record: TmTrainingClassRecord): void {
        if (record && record.tiMtsn && record.tiMtsn > 0) {
            let params: MemoRequestDTO = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = record.tiMtsn;
            params.businessUnit = record.businessUnit;
            this.tmClassSchedulingService.getMemoText(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord.instructorComments = data.memoHtml;
                }
            });
        }
    }
}
