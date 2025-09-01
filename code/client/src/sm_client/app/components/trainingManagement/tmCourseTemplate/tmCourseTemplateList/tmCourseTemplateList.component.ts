'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TmCourseTemplateDomain } from "../tmCourseTemplate.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TmCourseTemplateCommonController } from "../tmCourseTemplateCommon.controller";
import { TmCourseTemplateService } from "../tmCourseTemplate.service";
import { TmCourseTemplateListSerivce } from "./tmCourseTemplateList.service";
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import DataSource from 'devextreme/data/data_source';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TmCourseTemplateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tmCourseTemplateResponseDTO.model';
import { TmCourseTemplates } from 'src/sm_client/app/common/dataservice/domain/tmCourseTemplates.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';

@Component({
    selector: 'tm-course-template-list',
    templateUrl: './tmCourseTemplateList.html',
    standalone: true,
    imports: [QueryBuilderComponent, GridComponent],
    
})

export class TmCourseTemplateList extends TmCourseTemplateCommonController implements OnInit, OnDestroy, AfterViewInit {
    tmCourseTemplateGridContainer: string;
    tmCourseTemplateGenericName: string;
    mapSource: DataSource;
    tmCourseTemplateGridConfig: TipGridConfig<TmCourseTemplateResponseDTO>;
    tmCourseTemplateListGridHelper: GridHelper;
    tmCourseTemplateRowData: TmCourseTemplates;
    @ViewChild(GridComponent) tmCourseTemplateListGrid: GridComponent;

    constructor(private tmCourseTemplateListService: TmCourseTemplateListSerivce, public angularDataService: AngularDataService, public navigationService: NavigationService, public domain: TmCourseTemplateDomain, public tipSharedService: TipSharedService, public tmCourseTemplateService: TmCourseTemplateService, private router: Router) {
        super("tmCourseTemplateList", navigationService, domain, tipSharedService, tmCourseTemplateService);
        
         this.angularDataService = angularDataService;
        this.tmCourseTemplateGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_COURSE_TEMPLATE_LIST_GRID_CONTAINER;
        this.tmCourseTemplateGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_COURSE_TEMPLATE_LIST_GENERIC_NAME;
        this.mapSource = null;
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        if (!this.domain.currentTmCourseTemplateGridResults) {
            this.domain.currentTmCourseTemplateGridResults = [];
        }

        this.domain.queryArg = {
            "queryType":    'TM_CTP',
            "accessName":   '',
            "useDefault":   false,
            "autoLoad":     true,
            "addCol":       this.domain.activeRecords
        };
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });
        this.domain.isScreenReadOnly = lodash.get(this.userData, 'menuAccessMap.TMfrmTMCourseTemplate598.accessType') != 'E';
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.tmCourseTemplateListGridHelper = new GridHelper(this.angularDataService, 
            this.tmCourseTemplateGridContainer, this.tmCourseTemplateGenericName, this.tmCourseTemplateListGrid.getGridInstance());
        if ( this.vari ) {
            this.tmCourseTemplateGridConfig = this.getListGridConfig();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.tmCourseTemplateGridConfig = this.getListGridConfig();
            } );
        }
    }

    queryData(queryParams: QueryParamsType) {
        this.loadTmCtpListGrid(queryParams.params, queryParams.querySource);
    }

    loadTmCtpListGrid(params: QueryBuilderQueryType, qsource: QuerySourceType) {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        params.rStatus = this.domain.activeRecords.active.val ? 'A' : 'I';

        this.tmCourseTemplateListService.queryTmCourseTemplate(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("queryTMCourseTempList result: ", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                this.domain.tmCourseTemplateListData = data.courseTemplates;
                this.domain.currentTmCourseTemplateGridResults = data.courseTemplates;
                this.domain.originalGridData = lodash.cloneDeep(data.courseTemplates);

                if (data.courseTemplates.length) {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = this.domain.tmCourseTemplateListData[this.domain.currentRecordIndex];
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                }
                this.mapSource = new DataSource({
                    "store":    this.domain.tmCourseTemplateListData,
                    "paginate": false
                });
            }
        });
    }

    changeSelectedRow() {
        let dataGrid = this.tmCourseTemplateListGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tmCourseTemplateGridContainer);
        gridConfig.columns = this.tmCourseTemplateListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'infinite',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = e.component;
            if (this.domain.tmCourseTemplateListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = this.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.tmCourseTemplateRowData = e.component.getSelectedRowsData()[0];
                    if (this.tmCourseTemplateRowData) {
                        this.domain.currentSelectedRecord = this.tmCourseTemplateRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                if (!this.mapSource) {
                    this.mapSource = new DataSource({
                        "store":    this.domain.tmCourseTemplateListData,
                        "paginate": false
                    });
                }
                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.currentTmCourseTemplateGridResults = (this.mapSource.store() as any)._array.slice();

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.domain.currentTmCourseTemplateGridResults = items;
                            if (!this.domain.firstLoad) {
                                this.domain.currentRecordIndex = 0;
                                this.domain.currentSelectedRecord = this.domain.currentTmCourseTemplateGridResults[this.domain.currentRecordIndex];
                                this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                                this.changeSelectedRow();
                            } else {
                                this.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = this.tmCourseTemplateListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.tmCourseTemplateListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.tmcoursetemplate.tmcoursetemplatecourse')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.tmCourseTemplateListData.indexOf(e.data);
                    this.domain.originalRecord = lodash.cloneDeep(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}
