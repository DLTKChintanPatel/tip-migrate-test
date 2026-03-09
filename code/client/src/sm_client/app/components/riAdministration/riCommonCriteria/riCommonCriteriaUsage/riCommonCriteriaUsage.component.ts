import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiCommonCriteriaDomain } from '../riCommonCriteria.domain';
import { RiCommonCriteriaCommonController } from '../riCommonCriteriaCommon.controller';
import { RiCommonCriteriaUsageService } from './riCommonCriteriaUsage.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { AfterViewInit, Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, viewChild, effect } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RiCommCrit } from 'src/sm_client/app/common/dataservice/domain/riCommCrit.model';
import { RiCommonCritUsageResponse } from 'src/sm_client/app/common/dataservice/dto/riCommonCritUsageResponse.model';
import * as lodash from 'lodash';
import { RiCommonCriteriaService } from '../riCommonCriteria.service';

@Component({
	selector: 'ri-common-criteria-usage',
	templateUrl: './riCommonCriteriaUsage.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class RiCommonCriteriaUsage extends RiCommonCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit{
    // MIGRATION: Component lifecycle flag
    readonly componentInitialized = signal<boolean>(false);

    critRecord: RiCommCrit;
    noListExpanded: boolean;
    commodityCodeListExpanded: boolean;
    partGroupListExpanded: boolean;
    clauseCodeListExpanded: boolean;
    riCommonCommodityRelList: RiCommonCritUsageResponse[];
    riCommonPartGroupRelList: RiCommonCritUsageResponse[];
    riCommonClauseRelList: RiCommonCritUsageResponse[];

    riCommonCommodityRelListGridContainer: string;
    riCommonCommodityRelListGenericName: string;
    riCommonPartGroupRelListGridContainer: string;
    riCommonPartGroupRelListGenericName: string;
    riCommonClauseRelListGridContainer: string;
    riCommonClauseRelListGenericName: string;
    riCommonCommodityUsageGridHelper: GridHelper;
    riCommonPartGroupUsageGridHelper: GridHelper;
    riCommonClauseUsageGridHelper: GridHelper;
    riCommonCommodityUsageListGridConfig: TipGridConfig<RiCommonCritUsageResponse>;
    riCommonPartGroupUsageListGridConfig: TipGridConfig<RiCommonCritUsageResponse>;
    riCommonClauseUsageListGridConfig: TipGridConfig<RiCommonCritUsageResponse>;

    // MIGRATION: Converted @ViewChild to viewChild() signals
    riCommonCommodityUsageGrid = viewChild<GridComponent>('riCommonCommodityUsageGrid');
    riCommonPartGroupUsageGrid = viewChild<GridComponent>('riCommonPartGroupUsageGrid');
    riCommonClauseUsageGrid = viewChild<GridComponent>('riCommonClauseUsageGrid');

	constructor(domain: RiCommonCriteriaDomain, tipSharedService: TipSharedService,
			public riCommonCriteriaUsageService: RiCommonCriteriaUsageService,  public riCommonCriteriaService: RiCommonCriteriaService, protected router: Router) {
			super("riCommonCriteriaUsage", domain, tipSharedService, riCommonCriteriaService, router);

            // MIGRATION: Replace EventQueueService subscriptions with effect()
            effect(() => {
                const selectedRow = this.domain.selectedListRow();
                const initialized = this.componentInitialized();
                // Only react when component is initialized
                if (initialized && selectedRow) {
                    this.loadListData();
                }
            });
    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();
        this.riCommonCommodityRelListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_COMMODITY_REL_LIST_GRID_CONTAINER;
        this.riCommonCommodityRelListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_COMMODITY_REL_LIST_GENERIC_NAME;
        this.riCommonCommodityRelList = [];
        this.riCommonPartGroupRelListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_PART_GROUP_REL_LIST_GRID_CONTAINER;
        this.riCommonPartGroupRelListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_PART_GROUP_REL_LIST_GENERIC_NAME;
        this.riCommonPartGroupRelList = [];
        this.riCommonClauseRelListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_CLAUSE_REL_LIST_GRID_CONTAINER;
        this.riCommonClauseRelListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_CLAUSE_REL_LIST_GENERIC_NAME;
        this.riCommonClauseRelList = [];
        this.noListExpanded = true;

        this.commodityCodeListExpanded = true;
        this.partGroupListExpanded = false;
        this.clauseCodeListExpanded = false;

        // MIGRATION: Removed EventQueueService subscriptions - replaced with effect() in constructor
        this.critRecord = {};
        this.loadListData();
        // Mark component as fully initialized - enables effect() reactions
        this.componentInitialized.set(true);
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        const commodityGrid = this.riCommonCommodityUsageGrid();
        const partGroupGrid = this.riCommonPartGroupUsageGrid();
        const clauseGrid = this.riCommonClauseUsageGrid();

        if (commodityGrid) {
            this.riCommonCommodityUsageGridHelper = new GridHelper(this.angularDataService, this.riCommonCommodityRelListGridContainer,
                    this.riCommonCommodityRelListGenericName, commodityGrid.getGridInstance());
            this.riCommonCommodityUsageListGridConfig = this.getGridConfig(this.riCommonCommodityUsageGridHelper,
                 this.riCommonCommodityRelListGridContainer, this.riCommonCriteriaUsageService.getCommodityCritUsageListGridColumns);
        }

        if (partGroupGrid) {
            this.riCommonPartGroupUsageGridHelper = new GridHelper(this.angularDataService, this.riCommonPartGroupRelListGridContainer,
                    this.riCommonPartGroupRelListGenericName, partGroupGrid.getGridInstance());
            this.riCommonPartGroupUsageListGridConfig = this.getGridConfig(this.riCommonPartGroupUsageGridHelper,
                 this.riCommonPartGroupRelListGridContainer, this.riCommonCriteriaUsageService.getPartGroupCritUsageListGridColumns);
        }

        if (clauseGrid) {
            this.riCommonClauseUsageGridHelper = new GridHelper(this.angularDataService, this.riCommonClauseRelListGridContainer,
                    this.riCommonClauseRelListGenericName, clauseGrid.getGridInstance());
            this.riCommonClauseUsageListGridConfig = this.getGridConfig(this.riCommonClauseUsageGridHelper,
                 this.riCommonClauseRelListGridContainer, this.riCommonCriteriaUsageService.getClauseCodeCritUsageListGridColumns);
        }
    }

    loadListData(): void {
        this.critRecord = this.domain.selectedListRow() ? lodash.cloneDeep( this.domain.selectedListRow() ) : null;
        if (this.critRecord && this.critRecord.riCommCritPk > 0) {
            let params = {
                "businessUnit": this.critRecord.businessUnit,
                "critCode":     this.critRecord.critCode
            };
            this.riCommonCriteriaUsageService.getRiCommonCriteriaUsageList(params)
                .subscribe(data =>{
                    if (data.message) {
                        this.showOkWarningMessage(data.message);
                    } else {
                        let gridData = data.commonCritUsageList;
                        this.generateDifferentRelations(gridData);
                    }
            });
        }
    }

    getGridConfig(gridHelper: GridHelper, gridContainer: string, serviceFunctoinForColumns: Function): TipGridConfig<RiCommonCritUsageResponse> {
        let gridConfig = GridComponent.getGridDefaultConfig(gridContainer) //Load default config from Grid Component
        gridConfig.columns = serviceFunctoinForColumns( this.lang() );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.stateStoring = gridHelper.initGridStateStoring();
        gridConfig.toolbar = gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    commodityRelExpandList(): void {
        this.noListExpanded = false;
        this.commodityCodeListExpanded = true;
        this.partGroupListExpanded = false;
        this.clauseCodeListExpanded = false;
        const grid = this.riCommonCommodityUsageGrid();
        if (grid) {
            grid.getGridInstance().option('height', 750);
        }
    }

    partGroupRelExpandList(): void {
        this.noListExpanded = false;
        this.commodityCodeListExpanded = false;
        this.partGroupListExpanded = true;
        this.clauseCodeListExpanded = false;
        const grid = this.riCommonPartGroupUsageGrid();
        if (grid) {
            grid.getGridInstance().option('height', 750);
        }
    }

    cluaseCodeRelExpandList(): void {
        this.noListExpanded = false;
        this.commodityCodeListExpanded = false;
        this.partGroupListExpanded = false;
        this.clauseCodeListExpanded = true;
        const grid = this.riCommonClauseUsageGrid();
        if (grid) {
            grid.getGridInstance().option('height', 750);
        }
    }

    showAllLists(): void {
        this.noListExpanded = true;
        let commodityCodeListWasExpanded = this.commodityCodeListExpanded;
        let partGroupListWasExpanded = this.partGroupListExpanded;
        let caluseCodeListWasExpanded = this.clauseCodeListExpanded;
        this.commodityCodeListExpanded = false;
        this.partGroupListExpanded = false;
        this.clauseCodeListExpanded = false;
        if (commodityCodeListWasExpanded) {
            const commodityGrid = this.riCommonCommodityUsageGrid();
            if (commodityGrid) {
                commodityGrid.getGridInstance().option('height', 250);
            }
        }
        if (partGroupListWasExpanded) {
            const partGroupGrid = this.riCommonPartGroupUsageGrid();
            if (partGroupGrid) {
                partGroupGrid.getGridInstance().option('height', 250);
            }
        }
        if (caluseCodeListWasExpanded) {
            const clauseGrid = this.riCommonClauseUsageGrid();
            if (clauseGrid) {
                clauseGrid.getGridInstance().option('height', 250);
            }
        }
    }

    generateDifferentRelations(gridData: RiCommonCritUsageResponse[]): void {
        this.riCommonCommodityRelList = [];
        this.riCommonPartGroupRelList = [];
        this.riCommonClauseRelList = [];
        if (gridData) {
            for (let i = 0; i < gridData.length; i++) {
                gridData[i].businessUnit = this.critRecord.businessUnit;
                if (gridData[i].critType == "C") {
                    this.riCommonCommodityRelList.push(gridData[i]);
                } else if (gridData[i].critType == "P") {
                    this.riCommonPartGroupRelList.push(gridData[i]);
                } else if (gridData[i].critType == "Q") {
                    this.riCommonClauseRelList.push(gridData[i]);
                }
            }
        }
    }
}
