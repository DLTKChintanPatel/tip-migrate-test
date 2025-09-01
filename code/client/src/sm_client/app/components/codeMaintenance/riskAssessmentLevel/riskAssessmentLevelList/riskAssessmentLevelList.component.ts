// LINT_TAG 569F89F6DA74112729616C876854B6E30B573E86337649C4C919E39F1C8B1BCC
'use strict';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GRiskAssessmentLevel } from 'src/sm_client/app/common/dataservice/domain/gRiskAssessmentLevel.model';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RiskAssessmentLevelDomain } from '../riskAssessmentLevel.domain';
import { RiskAssessmentLevelCommonController } from '../riskAssessmentLevelCommon.controller';
import { RiskAssessmentLevelListService } from './riskAssessmentLevelList.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'risk-assessment-level-list',
    templateUrl: './riskAssessmentLevelList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ]
})
export class RiskAssessmentLevelList extends RiskAssessmentLevelCommonController implements OnInit, OnDestroy, AfterViewInit {
    riskAssessmentLevelListService: RiskAssessmentLevelListService;
    dataSerice: AngularDataService;
    domain: RiskAssessmentLevelDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    riskAssessmentLevelGridHelper: GridHelper;
    riskAssessmentLevelGridConfig: TipGridConfig<GRiskAssessmentLevel>
    riskAssessmentLevelGridDataSource: TipGridDataSource<GRiskAssessmentLevel>;
    mdRiskAssessmentLevelListGenericName: string;
    mdRiskAssessmentLevelListGridContainer: string;

    constructor(riskAssessmentLevelListService: RiskAssessmentLevelListService, angularDataService: AngularDataService, riskAssessmentLevelDomain: RiskAssessmentLevelDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super('riskAssessmentLevelList', angularDataService, navigationService, riskAssessmentLevelDomain, tipSharedService);
        this.riskAssessmentLevelListService = riskAssessmentLevelListService;
        this.angularDataService = angularDataService;
        this.domain = riskAssessmentLevelDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.mdRiskAssessmentLevelListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RISK_ASSESSMENT_GRID_GENERIC_NAME;
        this.mdRiskAssessmentLevelListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RISK_ASSESSMENT_GRID_CONTAINER;
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.riskAssessmentLevelGridHelper = new GridHelper(this.angularDataService, this.mdRiskAssessmentLevelListGridContainer, this.mdRiskAssessmentLevelListGenericName, this.dataGrid.getGridInstance());
        this.riskAssessmentLevelGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentRiskAssessmentLevelGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentRiskAssessmentLevelGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.loadData();
    }
    
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_RECORD", (event) => {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        this.riskAssessmentLevelGridConfig = this.listGetGridConfig();
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig<GRiskAssessmentLevel>(this.mdRiskAssessmentLevelListGridContainer);
        gridConfig.columns = this.riskAssessmentLevelListService.getListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };

        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.riskAssessmentLevelGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.riskAssessmentLevelGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.riskAssessmentLevelGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.stateStoring = this.riskAssessmentLevelGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.riskAssessmentLevelGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.mdriskassessmentlevel.mdriskassessmentlevelformview')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.data);
                    this.domain.deleteDisable = this.domain.currentSelectedRecord.businessUnit !== this.userData.businessUnit;
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid, this.domain.currentSelectedRecord);
        this.domain.deleteDisable = (this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
    }
}// Missing CommonModule export
