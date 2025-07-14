'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent, getAllSortOptions, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig, TipGridConfigPreparationParams } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TmPersonnelToSkillRelationCommonController } from './../tmPersonnelToSkillRelationCommon.controller';
import { TmPersonnelToSkillRelationService } from './../tmPersonnelToSkillRelation.service';
import { ExtendedPersonnelToSkillRelationObject, TmPersonnelToSkillRelationDomain } from './../tmPersonnelToSkillRelation.domain';
import { TmPersonnelToSkillRelationListService } from './tmPersonnelToSkillRelationList.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType, QueryBuilderConfig } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import DataSource from 'devextreme/data/data_source';
import { isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { CustomStore, LoadResultObject } from 'devextreme/common/data';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

@Component({
	selector: 'tm-personnel-to-skill-relation-list',
	templateUrl: './tmPersonnelToSkillRelationList.html'
})

export class TmPersonnelToSkillRelationListComponent extends TmPersonnelToSkillRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    tmPersonnelToSkillRelationListGridHelper: GridHelper;
    tmPersonnelToSkillRelationListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    tmPersonnelToSkillRelationListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    tmPersonnelToSkillRelationListGridConfig: TipGridConfig<ExtendedPersonnelToSkillRelationObject>;      
    queryArg: QueryBuilderConfig;  
    mapSource: DataSource;
    gridCanEdit: boolean;
    qyeryButton: boolean;
    repaintGrid: boolean;
    firstLoad: boolean;
    multipleSelection: boolean;
    filter: any;
    sortOptions: any;

	listGridCustomStore: CustomStore;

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
        this.domain.accessType = lodash.get(this.userData, 'menuAccessMap.TMfrmGEmpToInspSkills571.accessType');

        if (!this.domain.addCol) {
            this.domain.addCol = {};

            this.domain.addCol.activeNullOption = {
                "display": true,
                "label":   'ACTIVE',
                "val":     true
            };
        }

        this.queryArg = {
            "queryType":    'TM_PTS',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     true,
            "addCol":       this.domain.addCol
        }

        // this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
        //     this.changeSelectedRow();
        // });
        // this.loadListData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
		if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
            this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
        }
    }

    ngAfterViewInit(): void {
        this.tmPersonnelToSkillRelationListGridHelper = new GridHelper(this.angularDataService, this.tmPersonnelToSkillRelationListGridContainer, this.tmPersonnelToSkillRelationListGenericName, this.tmPersonnelToSkillRelationListGrid.getGridInstance());

        if ( this.vari ) {
            this.tmPersonnelToSkillRelationListGridConfig = this.listGetGridConfig();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.tmPersonnelToSkillRelationListGridConfig = this.listGetGridConfig();
            });
        }

		this.loadListGridBasedOnPreviousActions();
    }

    // loadListData() {
    //     this.firstLoad = true;
    //     if (this.domain.newQueryExecuted) {
    //         this.repaintGrid = true;
    //         this.domain.newQueryExecuted = false;
    //         this.domain.currentTmPersonalToSkillRelationRecordIndex = 0;
    //     }
    //     // this.createMapSource();
    // }

    // createMapSource() {
    //     this.mapSource = new DataSource({
    //         "store":    this.domain.tmPersonnelToSkillRelGridData.slice(),
    //         "paginate": false
    //     });
    //     this.domain.currentGridResults = (this.mapSource.store() as any)._array.slice();
    //     this.sortOptions = null;
    //     this.filter = null;
    // }

	prepareGetGridConfigParams(): TipGridConfigPreparationParams {
		return {
			"isListGrid": true,
			"dataSource": this.listGridCustomStore,
			"gridContainer": this.tmPersonnelToSkillRelationListGridContainer,
			"gridHelper": this.tmPersonnelToSkillRelationListGridHelper,
			"onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.onNewRowSelection(data, navigateToRecord),
			"isMultiSelect": true
		};
	}

    listGetGridConfig () {
        let gridConfig = this.tmPersonnelToSkillRelationListGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = this.tmPersonnelToSkillRelationListService.getListGridColumns( this.vari[0] );
        // gridConfig.onRowClick = ( e ) => {
        //     if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
        //         if (gridDoubleClick(e)) {
        //             this.navigateToDetailPage();
        //         } else {
        //             this.domain.currentTmPersonalToSkillRelationRecordIndex = this.domain.currentGridResults.indexOf( e.data );
        //             this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex];
        //             this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
        //             // this.changeSelectedRow();
        //         }
        //     }
        // };
        // gridConfig.stateStoring = this.tmPersonnelToSkillRelationListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.tmPersonnelToSkillRelationListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

	onNewRowSelection(data: ExtendedPersonnelToSkillRelationObject, navigateToRecord: boolean): void {
		this.domain.currentTmPersonalToSkillRelationRecordIndex = this.domain.tmPersonnelToSkillRelGridData.indexOf( data );
        this.domain.selectedListRow = data;
		this.domain.originalRecord = lodash.cloneDeep(data);

		if (navigateToRecord) {
			this.navigateToDetailPage();
		}
	}

	loadListGridBasedOnPreviousActions(): void {
		if (!isObjectNullOrEmpty(this.domain.qfQuery)) {
				this.queryArg.autoLoad = false;
				this.loadDataOnQuery(this.domain.qfQuery);
			}
	}

	queryData(queryParams: QueryParamsType) {
		if (queryParams.querySource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(queryParams.params);
        }
		
		this.domain.clear();		
		this.domain.gridStateInfo.listQueryInitiated = true;
		this.loadDataOnQuery(queryParams.params);
	}

    loadDataOnQuery(params: QueryBuilderQueryType) {
		if (!listNullOrEmpty(this.tmPersonnelToSkillRelationListGrid?.getGridInstance()?.getCombinedFilter())) {
			let loadoption = {filter: this.tmPersonnelToSkillRelationListGrid.getGridInstance().getCombinedFilter()};
			params.loadOptions = this.tmPersonnelToSkillRelationListGrid.extractValidLoadOptionsAsPlainObject(loadoption);
		}
		
		this.setupCustomStoreForQuery(params);
    }

	setupCustomStoreForQuery(params: QueryBuilderQueryType): void {
		this.listGridCustomStore = this.tmPersonnelToSkillRelationListGrid.setupCustomStoreForQuery(
			this.domain.getRowKeyPropertyName(), 
			params, 
			(params) => this.performQuery(params)
		);
	}

    async performQuery(params: QueryBuilderQueryType): Promise<LoadResultObject>  {
        $log.info(`queryPersonnelToSkillRel start: ${new Date().getTime() - this.domain.startMs}`);
        try {
			const data = await firstValueFrom(this.tmPersonnelToSkillRelationListService.queryPersonnelToSkillRel(params));

			$log.info(`queryPersonnelToSkillRel received: ${new Date().getTime() - this.domain.startMs}`);
			if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
				this.warningMessage = data.message;
				this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
			} else {
				this.domain.tmPersonnelToSkillRelGridData = data.personnelToSkillRelList;
				this.domain.tmPersonnelToSkillRelGridData.forEach(element => {
					element.deptNum = lodash.toUpper(element.deptNum);
				});
				this.tmPersonnelToSkillRelationListGrid.setPageData(0, data.personnelToSkillRelList);
				this.domain.newQueryExecuted = true;
				this.domain.modifiedCritRecord = null;
				// this.loadListData();
			}

			return {
				"data": this.domain.tmPersonnelToSkillRelGridData ?? [],
				"totalCount": data.totalCount ?? 0
			};
		} catch (err) {
			this.tipSharedService.messageDialogBoxService.show(err, MESSAGE_DIALOG_BOX.OK);
			return {
				"data": [],
				"totalCount": 0
			};
		};
    }

    // changeSelectedRow() {
    //     let dataGrid = this.tmPersonnelToSkillRelationListGrid.getGridInstance();
    //     dataGrid.selectRows([this.domain.selectedListRow], false);
    //     GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentTmPersonalToSkillRelationRecordIndex, this.domain.selectedListRow);
    // }

    // clearGridSelection() {
    //     this.domain.currentTmPersonalToSkillRelationRecordIndex = -1;
    //     this.domain.selectedListRow = {};
    //     let dataGrid = this.tmPersonnelToSkillRelationListGrid.getGridInstance();
    //     if (dataGrid) {
    //         let selectedKeys = dataGrid.getSelectedRowKeys();
    //         dataGrid.deselectRows(selectedKeys);
    //     }
    // }

    // setRecordAfterSortOrFilterChanged() {
    //     this.domain.currentTmPersonalToSkillRelationRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
    //     if (this.domain.currentTmPersonalToSkillRelationRecordIndex == -1) {
    //         if (this.domain.currentGridResults.length > 0) {
    //             this.domain.currentTmPersonalToSkillRelationRecordIndex = 0;
    //             this.domain.selectedListRow = this.domain.currentGridResults[0];
    //         } else {
    //             this.clearGridSelection();
    //         }
    //     }
    //     // this.changeSelectedRow();
    // }

    navigateToDetailPage() {
        this.tipSharedService.uiRouter.stateService.go( 'app.trainingmanagement.tmpersonneltoskillrelation.tmskillrelationlist' );
    }
}
