import { AfterViewInit, Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, viewChild, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RiCommonCriteriaCommonController } from '../riCommonCriteriaCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiCommonCriteriaDomain } from '../riCommonCriteria.domain';
import { RiCommonCriteriaListService } from './riCommonCriteriaList.service';
import { RiCommCrit } from 'src/sm_client/app/common/dataservice/domain/riCommCrit.model';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { RiCommonCriteriaService } from '../riCommonCriteria.service';
import * as lodash from 'lodash';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';

@Component({
	selector: 'ri-common-criteria-list',
	templateUrl: './riCommonCriteriaList.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class RiCommonCriteriaList extends RiCommonCriteriaCommonController implements OnInit, OnDestroy, AfterViewInit {
	riCommonCriteriaListGridContainer: string;
	riCommonCriteriaListGenericName: string;

	// MIGRATION: Signals for reactive properties
	repaintGrid = signal<boolean>(false);
	componentInitialized = signal<boolean>(false);

    riCommonCritGridHelper: GridHelper;
    riCommonCriteriaListGridConfig: TipGridConfig<RiCommCrit>;

	// MIGRATION: Converted @ViewChild to viewChild() signal
	riCommonCritGrid = viewChild<GridComponent>(GridComponent);

	gridDataSource: TipGridDataSource<RiCommCrit>;

	constructor(domain: RiCommonCriteriaDomain, tipSharedService: TipSharedService, public riCommonCriteriaListService: RiCommonCriteriaListService, public riCommonCriteriaService: RiCommonCriteriaService, router: Router) {
		super("riCommonCriteriaList", domain, tipSharedService, riCommonCriteriaService, router);

		this.userData = this.angularDataService.getUser().getUserData();

		// MIGRATION: Replace EventQueueService subscriptions with effect()
		// React to CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED event
		effect(() => {
			const selectedRow = this.domain.selectedListRow();
			const initialized = this.componentInitialized();
			if (selectedRow && initialized) {
				this.changeSelectedRow();
			}
		});

		// React to language changes for grid config
		effect(() => {
			const lang = this.lang();
			if (lang && this.riCommonCriteriaListGridConfig) {
				this.riCommonCriteriaListGridConfig = this.listGetGridConfig();
			}
		});
    }
	
	ngOnInit(): void {
		super.onInit();
        this.riCommonCriteriaListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_CRIT_LIST_GRID_CONTAINER;
        this.riCommonCriteriaListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_CRIT_LIST_GENERIC_NAME;
        this.repaintGrid.set(false);
		// MIGRATION: Removed EventQueueService subscriptions - replaced with effect() in constructor
	}
	ngOnDestroy(): void {
		super.onDestroy();
	}
	ngAfterViewInit(): void {
		const gridComponent = this.riCommonCritGrid();
		if (gridComponent) {
			this.riCommonCritGridHelper = new GridHelper(this.angularDataService, this.riCommonCriteriaListGridContainer,
				this.riCommonCriteriaListGenericName, gridComponent.getGridInstance());
			this.riCommonCriteriaListGridConfig = this.listGetGridConfig();
			this.gridDataSource = new TipGridDataSource(
				this.domain.getOriginalGridData.bind(this.domain),
				this.domain.getCurrentGridResults.bind(this.domain),
				this.domain.getSelectedListRow.bind(this.domain),
				this.domain.getCurrentRecordIndex.bind(this.domain),
				this.domain.setCurrentGridResults.bind(this.domain),
				this.domain.setSelectedListRow.bind(this.domain),
				this.domain.setCurrentRecordIndex.bind(this.domain),
			);
			this.loadListData();
			// Mark component as initialized after grid setup
			this.componentInitialized.set(true);
		}
	}

    loadListData(): void {
        if (this.domain.newQueryExecuted()) {
            this.repaintGrid.set(true);
            this.domain.newQueryExecuted.set(false);
            this.domain.currentRecordIndex.set(0);
            // Sync currentGridResults with new query data
            this.domain.setCurrentGridResults(this.domain.criteriaGridData());
        }
        this.gridDataSource.refreshMapSource();
    }

    listGetGridConfig(): TipGridConfig<RiCommCrit> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riCommonCriteriaListGridContainer) //Load default config from Grid Component
        gridConfig.columns = this.riCommonCriteriaService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.height = 500;
		
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
			this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true, // to enforce at least one record is selected in the grid
                changeRecordSelection: this.changeSelectedRow.bind(this) // the method which is called to select record programmatically
            });
			this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.domain.currentCritRecordIndex.set(this.domain.currentGridResults().indexOf(e.selectedRowsData[0]));
                this.domain.originalRecord.set(lodash.cloneDeep(e.selectedRowsData[0]));
                this.domain.selectedListRow.set(lodash.cloneDeep(this.domain.originalRecord()));
            } else {
                this.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    const currentResults = this.domain.currentGridResults();
                    const index = currentResults.indexOf(e.data);
                    this.domain.currentCritRecordIndex.set(index);
                    this.domain.originalRecord.set(lodash.cloneDeep(currentResults[index]));
                    this.domain.selectedListRow.set(lodash.cloneDeep(currentResults[index]));
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = this.riCommonCritGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riCommonCritGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow () {
        const gridComponent = this.riCommonCritGrid();
        if (gridComponent) {
            let dataGrid = gridComponent.getGridInstance();
            if (dataGrid && dataGrid.selectRows) {
                dataGrid.selectRows([this.domain.selectedListRow()], false);
                GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex(), this.domain.selectedListRow());
            }
        }
    }

    clearGridSelection() {
        this.domain.currentCritRecordIndex.set(-1);
        this.domain.selectedListRow.set(null);
        const gridComponent = this.riCommonCritGrid();
        if (gridComponent) {
            let dataGrid = gridComponent.getGridInstance();
            if (dataGrid) {
                let selectedKeys = dataGrid.getSelectedRowKeys();
                dataGrid.deselectRows(selectedKeys);
            }
        }
    }

    navigateToDetailPage() {
        this.navigate(['/app/ricommoncriteria/ricommoncriteriadetail']);
    }
}
