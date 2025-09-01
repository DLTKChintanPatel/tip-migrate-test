
// TODO: Fix hlog import - import $log from "hlog";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtTypeDomain, ExtendedGtType } from '../gtType.domain';
import { GtTypeCommonController } from '../gtTypeCommon.controller';
import { GtTypeListService } from './gtTypeList.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import * as lodash from 'lodash';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GtTypeService } from '../gtType.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GtTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeRequestDTO.model';
import { DownloadModuleTypeSettingsComponent } from '../../../downloadModuleTypeSettings/downloadModuleTypeSettings.component';

@Component({
	selector: 'gt-type-list',
    templateUrl: './gtTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ]
})
export class GtTypeList extends GtTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
	// MIGRATION: StateParams replaced with any type for Angular Router compatibility
	stateParams: any;
	gtTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
	gtTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
	gtTypeListGridConfig: TipGridConfig<ExtendedGtType>;
	gtTypeListGridData: ExtendedGtType[];
	@ViewChild("gtTypeListGrid") dataGrid: GridComponent;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<ExtendedGtType>;
	screenIsViewOnly: boolean;
	
    constructor(domain: GtTypeDomain, public tipSharedService: TipSharedService, private gtTypeListService: GtTypeListService, gtTypeService: GtTypeService, private router: Router) {
		super("gtTypeList", domain, tipSharedService, gtTypeService);
    }
	ngOnInit(): void {
		super.onInit();
		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
		if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }
        this.gtTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_TYPE_LIST_GRID_CONTAINER;
        this.gtTypeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_TYPE_LIST_GRID_GENERIC_NAME;
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', (  ) => {
            this.changeSelectedRow();
        });
	}
	ngOnDestroy(): void {
		super.onDestroy();
	}
	ngAfterViewInit(): void {
		this.gridHelper = new GridHelper(this.angularDataService, this.gtTypeListGridContainer, this.gtTypeListGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGtTypeGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        );
		this.gtTypeListGridConfig = this.getGtTypeListGridConfigs();
		this.gridDataSource.refreshMapSource();
        this.getGTTypeList();
	}

    getGTTypeList(): void {
        if (!this.domain.gtTypeListGridData || this.domain.gtTypeListGridData.length == 0 || !this.tipSharedService.stateInfoService.getPreviousState().includes("app.gttype")) {
			let params: GtTypeRequestDTO = {
				businessUnit: this.userData.businessUnit
			};
			this.gtTypeListService.getGTTypeList(params)
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                    if ( data.message ) {
						this.router.navigate(['error'], { queryParams: { "data": data.message }  });
                    } else {
                        if (data.gtTypeList.length > 0) {
                            this.gtTypeListGridData = lodash.cloneDeep(data.gtTypeList);
                            this.domain.gtTypeListGridData = lodash.cloneDeep(data.gtTypeList);
                            this.domain.originalGridData = lodash.cloneDeep(data.gtTypeList);
                        } else {
                            this.gtTypeListGridData = [];
                            this.domain.gtTypeListGridData = [];
                            this.domain.originalGridData = [];
                            this.domain.gtType = {};
                        }
						this.gridDataSource.refreshMapSource();
                    }
                });
        } else {
            this.gtTypeListGridData = this.domain.gtTypeListGridData;
			this.gridDataSource.refreshMapSource();
        }
    }

    getGtTypeListGridConfigs(): TipGridConfig<ExtendedGtType> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gtTypeListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.gtTypeListService.getGTTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
			e.component.beginUpdate();
            superOnContentReady(e);
			if (this.domain.originalGridData.length > 0) {
				this.gridDataSource.initializeSelectionOnContentReady(e.component, {
					forceSelection: true,
					changeRecordSelection: this.changeSelectedRow.bind(this),
				})
				this.gridDataSource.applyFilterAndSortingChanges(e.component, {
					changeRecordSelection: this.changeSelectedRow.bind(this),
				});
			}
			e.component.endUpdate();
			this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentRecordIndex = this.domain.gtTypeListGridData.findIndex(row => row.gtTypePk == e.data.gtTypePk);
                this.domain.gtType = this.domain.gtTypeListGridData[this.domain.currentRecordIndex];
                this.domain.gtTypeOriginal = lodash.cloneDeep(this.domain.gtType);
                this.manageScreenAccess();
                this.formatDate();
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.gttype.gttypeactivation')]));
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow(): void {		
		let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.gtType], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.gtType);
		this.formatDate();
		this.isGTTypeModuleViewOnly();
        this.domain.setGTType(this.domain.gtType);
    }

    manageScreenAccess(): boolean {
        this.screenIsViewOnly = super.manageScreenAccess();
        return this.screenIsViewOnly;
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('GT', businessUnit, selectedModuleType);
    }
}
