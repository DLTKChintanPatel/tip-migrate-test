import { GridComponent } from './../../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from './../../../tipBasicComponents/grid/grid.types';
import $log from 'hlog';
import angular from 'angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiCommonCriteriaDomain } from '../riCommonCriteria.domain';
import { RiCommonCriteriaCommonController } from '../riCommonCriteriaCommon.controller';
import { RiCommonCriteriaUsageService } from './riCommonCriteriaUsage.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { RiCommCrit } from 'src/sm_client/app/common/dataservice/domain/riCommCrit.model';
import { RiCommonCritUsageResponse } from 'src/sm_client/app/common/dataservice/dto/riCommonCritUsageResponse.model';
import lodash from 'lodash';
import { RiCommonCriteriaService } from '../riCommonCriteria.service';

@Component({
	selector: 'ri-common-criteria-usage',
	templateUrl: './riCommonCriteriaUsage.html'
  })
export class RiCommonCriteriaUsage extends RiCommonCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit{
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
    @ViewChild(GridComponent) riCommonCommodityUsageGrid: GridComponent;
    @ViewChild(GridComponent) riCommonPartGroupUsageGrid: GridComponent;
    @ViewChild(GridComponent) riCommonClauseUsageGrid: GridComponent;

	constructor(domain: RiCommonCriteriaDomain, tipSharedService: TipSharedService, 
			public riCommonCriteriaUsageService: RiCommonCriteriaUsageService,  public riCommonCriteriaService: RiCommonCriteriaService) {
			super("riCommonCriteriaUsage", domain, tipSharedService, riCommonCriteriaService);
    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.dataService.getUser().getUserData();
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
        
        if ( !this.vari ) {
            this.tipSharedService.rootScope.$on('LANGUAGE_READY',() =>{
                this.vari = this.dataService.returnLanguage();
            } );
        }
        this.subscribeToEventQueueService(this.domain, 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.loadListData();
        })
        this.critRecord = {};
        this.loadListData();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.riCommonCommodityUsageGridHelper = new GridHelper(this.dataService, this.riCommonCommodityRelListGridContainer, 
                this.riCommonCommodityRelListGenericName, this.riCommonCommodityUsageGrid.getGridInstance());
        this.riCommonPartGroupUsageGridHelper = new GridHelper(this.dataService, this.riCommonPartGroupRelListGridContainer, 
                this.riCommonPartGroupRelListGenericName, this.riCommonPartGroupUsageGrid.getGridInstance());
        this.riCommonClauseUsageGridHelper = new GridHelper(this.dataService, this.riCommonClauseRelListGridContainer, 
                this.riCommonClauseRelListGenericName, this.riCommonClauseUsageGrid.getGridInstance());
        // this.riCommonCommodityUsageListGridConfig = this.listGetCommonToCommodityGridConfig();
        // this.riCommonPartGroupUsageListGridConfig = this.listGetCommonToPartGroupGridConfig();
        // this.riCommonClauseUsageListGridConfig = this.listGetCommonToClauseGridConfig();
        this.riCommonCommodityUsageListGridConfig = this.getGridConfig(this.riCommonCommodityUsageGridHelper,
             this.riCommonCommodityRelListGridContainer, this.riCommonCriteriaUsageService.getCommodityCritUsageListGridColumns);
        this.riCommonPartGroupUsageListGridConfig = this.getGridConfig(this.riCommonPartGroupUsageGridHelper,
             this.riCommonPartGroupRelListGridContainer, this.riCommonCriteriaUsageService.getPartGroupCritUsageListGridColumns);
        this.riCommonClauseUsageListGridConfig = this.getGridConfig(this.riCommonClauseUsageGridHelper,
             this.riCommonClauseRelListGridContainer, this.riCommonCriteriaUsageService.getClauseCodeCritUsageListGridColumns);
    }

    loadListData(): void {
        this.critRecord = this.domain.selectedListRow ? lodash.cloneDeep( this.domain.selectedListRow ) : null;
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
        // gridConfig.columns = this.riCommonCriteriaUsageService.serviceFunctoinForColumns( this.vari[0] );
        gridConfig.columns = serviceFunctoinForColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.stateStoring = gridHelper.initGridStateStoring();
        gridConfig.toolbar = gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    listGetCommonToCommodityGridConfig(): TipGridConfig<RiCommonCritUsageResponse> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riCommonCommodityRelListGridContainer) //Load default config from Grid Component
        gridConfig.columns = this.riCommonCriteriaUsageService.getCommodityCritUsageListGridColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.stateStoring = this.riCommonCommodityUsageGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riCommonCommodityUsageGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    listGetCommonToPartGroupGridConfig(): TipGridConfig<RiCommonCritUsageResponse> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riCommonPartGroupRelListGridContainer) //Load default config from Grid Component
        gridConfig.columns = this.riCommonCriteriaUsageService.getPartGroupCritUsageListGridColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.stateStoring = this.riCommonPartGroupUsageGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riCommonPartGroupUsageGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    listGetCommonToClauseGridConfig( ): TipGridConfig<RiCommonCritUsageResponse> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riCommonClauseRelListGridContainer) //Load default config from Grid Component
        gridConfig.columns = this.riCommonCriteriaUsageService.getClauseCodeCritUsageListGridColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.stateStoring = this.riCommonClauseUsageGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riCommonClauseUsageGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    commodityRelExpandList(): void {
        this.noListExpanded = false;
        this.commodityCodeListExpanded = true;
        this.partGroupListExpanded = false;
        this.clauseCodeListExpanded = false;
        this.riCommonCommodityUsageGrid.getGridInstance().option('height', 750)
    }
    
    partGroupRelExpandList(): void {
        this.noListExpanded = false;
        this.commodityCodeListExpanded = false;
        this.partGroupListExpanded = true;
        this.clauseCodeListExpanded = false;
        this.riCommonPartGroupUsageGrid.getGridInstance().option('height', 750)
    }
    
    cluaseCodeRelExpandList(): void {
        this.noListExpanded = false;
        this.commodityCodeListExpanded = false;
        this.partGroupListExpanded = false;
        this.clauseCodeListExpanded = true;
        this.riCommonClauseUsageGrid.getGridInstance().option('height', 750)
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
            this.riCommonCommodityUsageGrid.getGridInstance().option('height', 250);
        }
        if (partGroupListWasExpanded) {
            this.riCommonPartGroupUsageGrid.getGridInstance().option('height', 250);
        }
        if (caluseCodeListWasExpanded) {
            this.riCommonClauseUsageGrid.getGridInstance().option('height', 250);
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
