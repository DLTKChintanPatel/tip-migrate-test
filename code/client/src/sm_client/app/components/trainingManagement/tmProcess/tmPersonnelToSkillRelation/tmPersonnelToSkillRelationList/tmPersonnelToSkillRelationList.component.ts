'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent, getAllSortOptions } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TmPersonnelToSkillRelationCommonController } from './../tmPersonnelToSkillRelationCommon.controller';
import { TmPersonnelToSkillRelationService } from './../tmPersonnelToSkillRelation.service';
import { TmPersonnelToSkillRelationDomain } from './../tmPersonnelToSkillRelation.domain';
import { gridDoubleClick } from 'src/sm_client/app/components/grid/grid.controller';
import { TmPersonnelToSkillRelationListService } from './tmPersonnelToSkillRelationList.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import DataSource from 'devextreme/data/data_source';
import { PersonnelToSkillRelationObject } from 'src/sm_client/app/common/dataservice/dto/personnelToSkillRelationObject.model';

@Component({
	selector: 'tm-personnel-to-skill-relation-list',
	templateUrl: './tmPersonnelToSkillRelationList.html'
})

export class TmPersonnelToSkillRelationListComponent extends TmPersonnelToSkillRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    tmPersonnelToSkillRelationListGridHelper: GridHelper;
    tmPersonnelToSkillRelationListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    tmPersonnelToSkillRelationListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    tmPersonnelToSkillRelationListGridConfig: TipGridConfig<PersonnelToSkillRelationObject>;       
    queryArg: any;  // TODO: coulnd't use QueryBuilderConfig due to "loadFunction" error
    mapSource: DataSource;
    gridCanEdit: boolean;
    qyeryButton: boolean;
    repaintGrid: boolean;
    firstLoad: boolean;
    multipleSelection: boolean;
    filter: any;
    sortOptions: any;

    @ViewChild(GridComponent) tmPersonnelToSkillRelationListGrid: GridComponent;

    constructor(private tmPersonnelToSkillRelationListService: TmPersonnelToSkillRelationListService, public domain: TmPersonnelToSkillRelationDomain, 
        public tipSharedService: TipSharedService, public tmPersonnelToSkillRelationService: TmPersonnelToSkillRelationService) {
        super("tmPersonnelToSkillRelationList", tmPersonnelToSkillRelationService, domain, tipSharedService);
        
        this.tmPersonnelToSkillRelationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_TO_SKILL_REL_GRID_CONTAINER;
        this.tmPersonnelToSkillRelationListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_TO_SKILL_REL_LIST_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();

        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.multipleSelection = false;

        if (!this.domain.addCol) {
            this.domain.addCol = {};

            this.domain.addCol.active = {
                "display": 'ACTIVE',
                "val":     true
            };
        }

        this.queryArg = {
            "queryType":    'TM_PTS',
            "accessName":   '',
            "useDefault":   true,
            // "loadFunction": this.performQuery,       // TODO: added queryData function
            "autoLoad":     true,
            "ctx":          this,
            "addCol":       this.domain.addCol
        }

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "SEND_QB_PREP", () => {
            $log.info("Broadcast for prep_querybuilder");
            this.domain.dispatchEvent("PREP_QUERYBUILDER", this.queryArg);
        });

        this.loadListData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.tmPersonnelToSkillRelationListGridHelper = new GridHelper(this.dataService, this.tmPersonnelToSkillRelationListGridContainer, this.tmPersonnelToSkillRelationListGenericName, this.tmPersonnelToSkillRelationListGrid.getGridInstance());

        if ( this.vari ) {
            this.tmPersonnelToSkillRelationListGridConfig = this.listGetGridConfig();
        } else {
            this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
                this.vari = this.dataService.returnLanguage();
                this.tmPersonnelToSkillRelationListGridConfig = this.listGetGridConfig();
            });
        }
    }

    loadListData() {
        this.firstLoad = true;
        if (this.domain.newQueryExecuted) {
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentTmPersonalToSkillRelationRecordIndex = 0;
        }
        this.createMapSource();
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.domain.tmPersonnelToSkillRelGridData.slice(),
            "paginate": false
        });
        this.domain.currentGridResults = (this.mapSource.store() as any)._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    listGetGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tmPersonnelToSkillRelationListGridContainer);
        gridConfig.columns = this.tmPersonnelToSkillRelationListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        // gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            $log.info( 'onContentReady', e );
            superOnContentReady(e);

            if (this.domain.tmPersonnelToSkillRelGridData.length > 0) {
                if (this.firstLoad) {
                    this.firstLoad = false;
                    if (!lodash.isEqual(this.domain.gridSettings, {})) {
                        this.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(this.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && this.domain.selectedListRow == null) {
                        this.domain.selectedListRow = this.domain.currentGridResults[0];
                    }
                    this.domain.currentTmPersonalToSkillRelationRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
                    if (this.domain.currentTmPersonalToSkillRelationRecordIndex >= 0) {
                        this.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = this.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    this.filter = newFilter;
                    this.sortOptions = newSortOptions;
                    this.mapSource.filter(this.filter ? this.filter : null);
                    this.mapSource.sort(this.sortOptions ? this.sortOptions : null);

                    this.mapSource.load().then((items) => {
                        $log.info('My filtered datasource', items);
                        this.domain.currentGridResults = items;
                        this.setRecordAfterSortOrFilterChanged();
                    });
                }

                if (this.repaintGrid) { // grid isn't always loading showing all data
                    this.repaintGrid = false;
                    e.component.repaint();
                }
            }
            this.domain.gridSettings = e.component.state();
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.domain.selectedListRow = e.selectedRowsData[0];
                this.domain.currentTmPersonalToSkillRelationRecordIndex = this.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                this.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.domain.currentTmPersonalToSkillRelationRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex];
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = this.tmPersonnelToSkillRelationListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.tmPersonnelToSkillRelationListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    queryData(queryParams: QueryParamsType) {
        this.performQuery(queryParams.params, queryParams.querySource);
    }

    performQuery(params: QueryBuilderQueryType, qsource: QuerySourceType) {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        $log.info(`queryPersonnelToSkillRel start: ${new Date().getTime() - this.domain.startMs}`);
        this.tmPersonnelToSkillRelationListService.queryPersonnelToSkillRel(params).subscribe(data =>{
            $log.info(`queryPersonnelToSkillRel received: ${new Date().getTime() - this.domain.startMs}`);
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.warningMessage = data.message;
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                // this.domain.headerFlagsReset();
                this.domain.tmPersonnelToSkillRelGridData = data.personnelToSkillRelList;
                this.domain.tmPersonnelToSkillRelGridData.forEach(element => {
                    element.deptNum = lodash.toUpper(element.deptNum);
                });
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                this.loadListData();
            }
        });
    }

    changeSelectedRow() {
        let dataGrid = this.tmPersonnelToSkillRelationListGrid.getGridInstance();
        dataGrid.selectRows(this.domain.selectedListRow, false ).then(() => {
            setTimeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentTmPersonalToSkillRelationRecordIndex);
            }, 300);
        });
    }

    clearGridSelection() {
        this.domain.currentTmPersonalToSkillRelationRecordIndex = -1;
        this.domain.selectedListRow = null;
        let dataGrid = this.tmPersonnelToSkillRelationListGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentTmPersonalToSkillRelationRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentTmPersonalToSkillRelationRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex = 0;
                this.domain.selectedListRow = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    navigateToDetailPage() {
        this.tipSharedService.uiRouter.stateService.go( 'app.trainingmanagement.tmpersonneltoskillrelation.tmskillrelationlist' );
    }
}