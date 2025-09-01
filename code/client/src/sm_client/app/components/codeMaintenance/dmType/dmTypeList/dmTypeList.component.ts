
// TODO: Fix hlog import - import $log from "hlog";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmTypeDomain, ExtendedDmType } from '../dmType.domain';
import { DmTypeCommonController } from '../dmTypeCommon.controller';
import { DmTypeListService } from './dmTypeList.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import * as lodash from 'lodash';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DmTypeService } from '../dmType.service';
import { DownloadModuleTypeSettingsComponent } from '../../../downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
	selector: 'dm-type-list',
    templateUrl: './dmTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        LanguageOptionsComponent,
        DownloadModuleTypeSettingsComponent
    ]
})
export class DmTypeList extends DmTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
	// MIGRATION: StateParams replaced with any type for Angular Router compatibility
	stateParams: any;
	dmTypeListGridContainer: string;
	dmTypeListGenericName: string;
	dmTypeListGridConfig: TipGridConfig<ExtendedDmType>;
	dmTypeListGridData: ExtendedDmType[];
	@ViewChild("dmTypeListGrid") dataGrid: GridComponent;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<ExtendedDmType>;
	screenIsViewOnly: boolean;
	
    constructor(domain: DmTypeDomain, public tipSharedService: TipSharedService, private dmTypeListService: DmTypeListService, dmTypeService: DmTypeService, private router: Router) {
		super("dmTypeList", domain, tipSharedService, dmTypeService);
    }
	ngOnInit(): void {
		super.onInit();
		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
		if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }
        this.dmTypeListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DM_TYPE_LIST_GRID_CONTAINER;
        this.dmTypeListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.DM_TYPE_LIST_GRID_GENERIC_NAME;
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', (  ) => {
            this.changeSelectedRow();
        });
	}
	ngOnDestroy(): void {
		super.onDestroy();
	}
	ngAfterViewInit(): void {
		this.gridHelper = new GridHelper(this.angularDataService, this.dmTypeListGridContainer, this.dmTypeListGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentDmTypeGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        );
		this.dmTypeListGridConfig = this.getDmTypeListGridConfigs();
		this.gridDataSource.refreshMapSource();
        this.getDMTypeList();
	}

    getDMTypeList(): void {
        if (!this.domain.dmTypeListGridData || this.domain.dmTypeListGridData.length == 0 || !this.tipSharedService.stateInfoService.getPreviousState().includes("app.dmtype")) {
			let params = {
				"businessUnit": this.userData.businessUnit
			};
			this.dmTypeListService.getDMTypeList(params)
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                    if ( data.message ) {
						this.router.navigate(['error'], { queryParams: { "data": data.message }  });
                    } else {
                        if (data.dmTypeList.length > 0) {
                            this.dmTypeListGridData = lodash.cloneDeep(data.dmTypeList);
                            this.domain.dmTypeListGridData = lodash.cloneDeep(data.dmTypeList);
                            this.domain.originalGridData = lodash.cloneDeep(data.dmTypeList);
                            this.domain.setCurrentRecordIndex(0);
                        } else {
                            this.dmTypeListGridData = [];
                            this.domain.dmTypeListGridData = [];
                            this.domain.originalGridData = [];
                            this.domain.dmType = {};
                        }
						this.gridDataSource.refreshMapSource();
                    }
                });
        } else {
            this.dmTypeListGridData = this.domain.dmTypeListGridData;
			this.gridDataSource.refreshMapSource();
        }
    }

    getDmTypeListGridConfigs(): TipGridConfig<ExtendedDmType> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmTypeListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.dmTypeListService.getDMTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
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
		gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentRecordIndex = this.domain.dmTypeListGridData.findIndex(row => row.dmTypePk == e.data.dmTypePk);
                this.domain.dmType = this.domain.dmTypeListGridData[this.domain.currentRecordIndex];
                this.domain.dmTypeOriginal = lodash.cloneDeep(this.domain.dmType);
                this.manageScreenAccess();
                this.formatDate();
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.dmtype.dmtypeactivation')]));
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow(): void {		
		let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.dmType], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.dmType);
		this.formatDate();
		this.isDMTypeModuleViewOnly();
        this.domain.setDMType(this.domain.dmType);
    }

    manageScreenAccess(): void {
        this.screenIsViewOnly = false;
        if (this.isDMTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('DM', businessUnit, selectedModuleType);
    }
}
