import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
// import { NavigationService } from '../../../../../services/navigation.service';
import { NavigationService } from '../../../../../services/navigation.service';
import dxDataGrid from "devextreme/ui/data_grid";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GPlanningApprovalType } from "src/sm_client/app/common/dataservice/domain/gPlanningApprovalType.model";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipGridDataSource } from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { PlanningApprovalTypeDomain } from "../planningApprovalType.domain";
import { PlanningApprovalTypeCommonController } from "../planningApprovalTypeCommon.controller";
import { PlanningApprovalTypeListService } from "./planningApprovalTypeList.service";

@Component({
	selector: "planning-approval-list",
	templateUrl: "./planningApprovalTypeList.html",
    standalone: true,
    imports: [CommonModule,
        FormsModule,
        GridComponent],})
export class PlanningApprovalTypeListComponent extends PlanningApprovalTypeCommonController implements OnInit, OnDestroy, AfterViewInit  {
    @ViewChild(GridComponent) dataGrid: GridComponent;
	planningApprovalTypeGridContainer: string;
	planningApprovalTypeGridGenericName: string;
	planningApprovalTypeGridHelper: GridHelper;
	planningApprovalTypeGridDataSource: TipGridDataSource<GPlanningApprovalType>;
	planningApprovalTypeGridConfig: TipGridConfig<GPlanningApprovalType>;

    constructor(private planningApprovalTypeListService: PlanningApprovalTypeListService, planningApprovalTypeDomain: PlanningApprovalTypeDomain, navigationService: NavigationService, tipSharedService: TipSharedService, protected router: Router) {
        super("planningApprovalTypeList", navigationService, planningApprovalTypeDomain, tipSharedService, router);
        this.planningApprovalTypeGridContainer =  this.enums.GRID_CONTAINERS_GENERIC_NAMES.PLANNING_APPROVAL_TYPE_GRID_CONTAINER;
        this.planningApprovalTypeGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.PLANNING_APPROVAL_TYPE_GRID_GENERIC_NAME;
        this.angularDataService = tipSharedService.angularDataService;
    }

	ngOnInit(): void {
		super.onInit();
	}
    
    ngAfterViewInit() {
        this.planningApprovalTypeGridHelper = new GridHelper(this.angularDataService, this.planningApprovalTypeGridContainer, this.planningApprovalTypeGridGenericName, this.getGridInstance());
        this.planningApprovalTypeGridDataSource = new TipGridDataSource(
            this.domain.getGridData.bind(this.domain),
            this.domain.getVisibleItems.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setVisibleItems.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.subscribeToEvents();
        this.planningApprovalTypeGridConfig = this.getListGridConfig();
    }

	getGridInstance(): dxDataGrid {
		return this.dataGrid.getGridInstance();
	}

	subscribeToEvents() {
		
        this.subscribeToEventQueueService(this.domain, 'APPROVAL_TYPE_RECORD_CHANGED', () => {
            this.updateFocusedRow();
        });

        //Record Deleted
        this.subscribeToEventQueueService(this.domain, 'APPROVAL_TYPE_DELETED', () => {
            this.updateFocusedRow(this.domain.currentSelectedRecord);
        });
	}

	ngOnDestroy(): void {
        super.onDestroy()
	}

    updateFocusedRow(row?: GPlanningApprovalType) {
		if(row) {
			this.domain.currentSelectedRecord = row;
			this.domain.currentRecordIndex = this.domain.visibleItems.indexOf(row);
		}
        let dataGrid = this.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
        this.domain.setBrowseModeBtnState();
        this.domain.formMode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig<GPlanningApprovalType>(this.planningApprovalTypeGridContainer);
        gridConfig.columns = this.planningApprovalTypeListService.getPlanningApprovalTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 450;

        gridConfig.stateStoring = this.planningApprovalTypeGridHelper.initGridStateStoring(this.domain.getGridSettings());
        gridConfig.toolbar = this.planningApprovalTypeGridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.updateFocusedRow(e.data);

                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.planningapprovaltype.planningapprovaltypeformview')]);
                }
            }
        };

        //Focus row in the grid, when visiting the tab
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            this.planningApprovalTypeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateFocusedRow.bind(this)
            });
            this.planningApprovalTypeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateFocusedRow.bind(this)
            });
            e.component.endUpdate();
            this.planningApprovalTypeGridDataSource.storeState(e.component, this.domain.setGridSettings.bind(this.domain))
            this.domain.setBrowseModeBtnState();
        };

        return gridConfig;
    }
}
