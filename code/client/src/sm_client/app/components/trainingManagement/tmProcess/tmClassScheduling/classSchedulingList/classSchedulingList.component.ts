'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { TmClassSchedulingCommonController } from '../tmClassSchedulingCommon.controller';
import { TmClassSchedulingDomain } from '../tmClassSchedulingAngular.domain';
import { TmClassSchedulingService } from '../tmClassScheduling.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ClassSchedulingListService } from './classSchedulingList.service';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { QueryBuilderConfig, QueryParamsType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TmClassScheduleDTO } from 'src/sm_client/app/common/dataservice/dto/tmClassScheduleDTO.model';
import dxDataGrid from 'devextreme/ui/data_grid';

@Component({
    selector: 'class-scheduling-list',
    templateUrl: './classSchedulingList.html'
})
export class ClassSchedulingListComponent extends TmClassSchedulingCommonController implements OnInit, OnDestroy, AfterViewInit {
    queryArg: QueryBuilderConfig;
    gridListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gridListConfig: TipGridConfig<TmClassScheduleDTO>;
    gridListHelper: GridHelper;
    gridListDataSource: TipGridDataSource<TmClassScheduleDTO>;
    classSchedulingListGridData: TmClassScheduleDTO[];
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(public classSchedulingListService: ClassSchedulingListService, tmClassSchedulingService: TmClassSchedulingService, tmClassSchedulingDomain: TmClassSchedulingDomain, tipSharedService: TipSharedService) {
        super('classSchedulingList', tmClassSchedulingDomain, tmClassSchedulingService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        // //// this.domain.accessType = this.userData.menuAccessMap.TMfrmTMClassSchedule571.accessType;
        // //// this.domain.classAccessType = this.userData.menuAccessMap.TMtsFormView671.accessType;
        // //// this.domain.schedulingAccessType = this.userData.menuAccessMap.TMtsScheduling671.accessType;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_CLASS_SCHEDULING_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_CLASS_SCHEDULING_LIST_GRID_GENERIC_NAME;
        // this.domain.addCol = {};
        // this.domain.addCol.activeOnly = true;
        // this.domain.addCol.active = {
        //     "display": 'ACTIVE',
        //     "val":     this.domain.active
        // };
        this.queryArg = {
            "queryType":    'TM_PM',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     true,
            "addCol":       this.domain.addCol
        };
        // $scope.$on('SEND_QB_PREP', function () {
        //     $log.info("Broadcast for prep_querybuilder");
        //     $scope.$broadcast("PREP_QUERYBUILDER", this.queryArg);
        // });
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.updateGridRow();
        });
        // $scope.$on('DELETE_DATA', function () {
        //     this.updateGridRow();
        // });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridListHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.loadData();
    }

    loadData(): void {
        this.gridListConfig = this.getListGridConfigs();
        this.classSchedulingListGridData = [];
        if (this.domain.originalGridData) {
            this.classSchedulingListGridData = this.domain.originalGridData;
            this.queryArg.autoLoad = false;
            this.updateDataSource();
        } else if (this.domain.lastQuery) {
            this.queryData(this.domain.lastQuery);
        }
    }

    updateGridRow(): void {
        let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false).then(() => {
            setTimeout(()=> {
                GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.currentRecordIndex);
            }, 300);
        });
    }

    getListGridConfigs(): TipGridConfig<TmClassScheduleDTO> {
        let gridConfig: TipGridConfig<TmClassScheduleDTO> = GridComponent.getGridDefaultConfig(this.gridListContainer); ////Load default config from Grid Component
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
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            $log.info('onContentReady', e);
            this.gridListDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true, changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.gridListDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.domain.gridSettings = e.component.state();
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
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
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.getInstructorsDeptNum();
                }
            }
        };
        gridConfig.stateStoring = this.gridListHelper.initGridStateStoring(this.domain.gridSettings);
        gridConfig.toolbar = this.gridListHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    queryFomQueryBuilder($event: QueryParamsType): void {
        this.queryData($event.params, $event.querySource);
    }

    queryData(params: QueryRequestDTO, qsource?: string): void {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        // this.domain.active = this.domain.addCol.active.val;
        params.rStatus =  this.domain.active == true ? "A" : "I";
        $log.info('queryData: ', params);
        this.domain.lastQuery = params;
        $log.info(`queryClassSchedule start: ${new Date().getTime() - this.domain.startMs}`);
        this.classSchedulingListService.queryClassSchedule(params).subscribe(data => {
            $log.info(`queryClassSchedule received: ${new Date().getTime() - this.domain.startMs}`);
            $log.info('queryClassSchedule: ', data);
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.tmClassScheduleDTO;
                if (this.domain.originalGridData) {
                    for (let i = 0; i < this.domain.originalGridData.length; i++) {
                        this.domain.originalGridData[i].plannedStartDate = frmtDateToDate(this.domain.originalGridData[i].plannedStartDate);
                        this.domain.originalGridData[i].plannedEndDate = frmtDateToDate(this.domain.originalGridData[i].plannedEndDate);
                        this.domain.originalGridData[i].dateModified = frmtDateToDate(this.domain.originalGridData[i].dateModified);
                    }
                }
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.originalGridData[0];
                this.classSchedulingListGridData = this.domain.originalGridData;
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
        this.gridListDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
       );
    }

    getClassPurpose(record: TmClassScheduleDTO): void {
        if (record.tcMtsn && record.tcMtsn > 0 ) {
            let params: MemoRequestDTO = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = record.tcMtsn;
            params.businessUnit = record.businessUnit;
            this.classSchedulingListService.getMemoText(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord.classPurpose = data.memoHtml;
                }
            });
        }
    }

    getInstructorComments(record: TmClassScheduleDTO): void {
        if (record.tiMtsn && record.tiMtsn > 0 ) {
            let params: MemoRequestDTO = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = record.tiMtsn;
            params.businessUnit = record.businessUnit;
            this.classSchedulingListService.getMemoText(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord.instructorComments = data.memoHtml;
                }
            });
        }
    }
}
