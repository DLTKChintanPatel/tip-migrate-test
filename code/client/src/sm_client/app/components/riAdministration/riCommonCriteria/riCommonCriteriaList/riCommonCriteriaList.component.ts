// TODO: Fix hlog import - import $log from "hlog";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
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
	riCommonCriteriaList: RiCommCrit[];
	gridCanEdit: boolean;
	qyeryButton: boolean;
	repaintGrid: boolean;

    riCommonCritGridHelper: GridHelper;
    riCommonCriteriaListGridConfig: TipGridConfig<RiCommCrit>;
    @ViewChild(GridComponent) riCommonCritGrid: GridComponent;
	gridDataSource: TipGridDataSource<RiCommCrit>;

	constructor(domain: RiCommonCriteriaDomain, tipSharedService: TipSharedService, public riCommonCriteriaListService: RiCommonCriteriaListService, public riCommonCriteriaService: RiCommonCriteriaService, private router: Router) {
		super("riCommonCriteriaList", domain, tipSharedService, riCommonCriteriaService);

		this.userData = this.angularDataService.getUser().getUserData();
    }
	
	ngOnInit(): void {
		super.onInit();
        this.riCommonCriteriaListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_CRIT_LIST_GRID_CONTAINER;
        this.riCommonCriteriaListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_COMMON_CRIT_LIST_GENERIC_NAME;
        this.riCommonCriteriaList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
		if(!this.vari) {
			this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
				this.vari = this.angularDataService.returnLanguage();
				this.riCommonCriteriaListGridConfig = this.listGetGridConfig();
			} );
		}
		this.subscribeToEventQueueService(this.domain, 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
			this.changeSelectedRow();
        })
		this.subscribeToEventQueueService(this.domain, 'DATA_DELETED', () => {
			this.gridDataSource.refreshMapSource();
            this.changeSelectedRow();
        })
	}
	ngOnDestroy(): void {
		super.onDestroy();
	}
	ngAfterViewInit(): void {
        this.riCommonCritGridHelper = new GridHelper(this.angularDataService, this.riCommonCriteriaListGridContainer, 
		this.riCommonCriteriaListGenericName, this.riCommonCritGrid.getGridInstance());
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
	}

    loadListData(): void {
        this.riCommonCriteriaList = this.domain.criteriaGridData ? this.domain.criteriaGridData : [];
        if (this.domain.newQueryExecuted) {
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
        }
        this.gridDataSource.refreshMapSource();
    }

    listGetGridConfig(): TipGridConfig<RiCommCrit> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riCommonCriteriaListGridContainer) //Load default config from Grid Component
        gridConfig.columns = this.riCommonCriteriaService.getListGridColumns(this.vari[0]);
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
                this.domain.currentCritRecordIndex = this.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
                this.domain.originalRecord = lodash.cloneDeep(e.selectedRowsData[0]);
                this.domain.selectedListRow = lodash.cloneDeep(this.domain.originalRecord);
            } else {
                this.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentGridResults[this.domain.currentCritRecordIndex]);
                    this.domain.selectedListRow = lodash.cloneDeep(this.domain.currentGridResults[this.domain.currentCritRecordIndex]);
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = this.riCommonCritGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.riCommonCritGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = this.riCommonCritGrid.getGridInstance();
        dataGrid.selectRows([this.domain.selectedListRow], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.selectedListRow);
    }

    clearGridSelection() {
        this.domain.currentCritRecordIndex = -1;
        this.domain.selectedListRow = null;
        let dataGrid = this.riCommonCritGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    navigateToDetailPage() {
        this.router.navigate([this.navigationService.getRouteForState('app.ricommoncriteria.ricommoncriteriadetail')]));
    }
}
