'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig, TipGridConfigPreparationParams } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TmPersonnelToSkillRelationCommonController } from './../tmPersonnelToSkillRelationCommon.controller';
import { TmPersonnelToSkillRelationService } from './../tmPersonnelToSkillRelation.service';
import { ExtendedPersonnelToSkillRelationObject, TmPersonnelToSkillRelationDomain } from './../tmPersonnelToSkillRelation.domain';
import { TmPersonnelToSkillRelationListService } from './tmPersonnelToSkillRelationList.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { QueryBuilderQueryType, QueryParamsType, QueryBuilderConfig } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { CustomStore, LoadResultObject } from 'devextreme/common/data';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';

@Component({
	selector: 'tm-personnel-to-skill-relation-list',
	templateUrl: './tmPersonnelToSkillRelationList.html',
    standalone: true,
    imports: [QueryBuilderComponent, GridComponent],

})

export class TmPersonnelToSkillRelationListComponent extends TmPersonnelToSkillRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    tmPersonnelToSkillRelationListGridHelper: GridHelper;
    tmPersonnelToSkillRelationListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    tmPersonnelToSkillRelationListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    tmPersonnelToSkillRelationListGridConfig: TipGridConfig<ExtendedPersonnelToSkillRelationObject>;
    queryArg: QueryBuilderConfig;
    gridCanEdit: boolean;
    qyeryButton: boolean;
	shouldNavigateToIdentificationAfterQuery: boolean;

	listGridCustomStore: CustomStore;

    @ViewChild(GridComponent) tmPersonnelToSkillRelationListGrid: GridComponent;

    constructor(private tmPersonnelToSkillRelationListService: TmPersonnelToSkillRelationListService, public domain: TmPersonnelToSkillRelationDomain, public tipSharedService: TipSharedService, public tmPersonnelToSkillRelationService: TmPersonnelToSkillRelationService, router: Router) {
        super("tmPersonnelToSkillRelationList", tmPersonnelToSkillRelationService, domain, tipSharedService, router);

        this.tmPersonnelToSkillRelationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_TO_SKILL_REL_GRID_CONTAINER;
        this.tmPersonnelToSkillRelationListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_PERSONNEL_TO_SKILL_REL_LIST_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();

        this.gridCanEdit = false;
        this.qyeryButton = false;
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
        gridConfig.toolbar = this.tmPersonnelToSkillRelationListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

	onNewRowSelection(data: ExtendedPersonnelToSkillRelationObject, navigateToRecord: boolean): void {
        this.domain.selectedListRow = data;
		navigateToRecord ||= this.shouldNavigateToIdentificationAfterQuery;
		this.shouldNavigateToIdentificationAfterQuery = false;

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
		this.shouldNavigateToIdentificationAfterQuery = true;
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
				data.personnelToSkillRelList.forEach(element => {
					element.deptNum = lodash.toUpper(element.deptNum);
				});
				this.shouldNavigateToIdentificationAfterQuery &&= (!listNullOrEmpty(data.personnelToSkillRelList.length) && data.personnelToSkillRelList.length == 1);
				this.domain.modifiedCritRecord = null;
			}

			return {
				"data": data.personnelToSkillRelList ?? [],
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

    navigateToDetailPage() {
        this.navigate(['/app/trainingmanagement/tmpersonneltoskillrelation/tmskillrelationlist']);
    }
}
