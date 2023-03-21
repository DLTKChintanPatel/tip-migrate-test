
import $log from 'hlog';
import { gridDoubleClick } from '../../../grid/grid.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain, ExtendedSnParams } from '../snParams.domain';
import { SnParamsCommonController } from '../snParamsCommon.controller';
import { SnParamsListService } from './snParamsList.service';
import { StateParams } from '@uirouter/core';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import lodash from 'lodash';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { SnParamsService } from '../snParams.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import { SnParamsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/snParamsRequestDTO.model';

@Component({
	selector: 'sn-params-list',
    templateUrl: './snParamsList.html'
  })
export class SnParamsList extends SnParamsCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateParams: StateParams;
	snParamsListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
	snParamsListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
	snParamsListGridConfig: TipGridConfig<ExtendedSnParams>;
	snParamsListGridData: ExtendedSnParams[];
	@ViewChild("snParamsListGrid") dataGrid: GridComponent;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<ExtendedSnParams>;
	screenIsViewOnly: boolean;
	
    constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, 
        private snParamsListService: SnParamsListService, snParamsService: SnParamsService) {
		super("snParamsList", domain, tipSharedService, snParamsService);
    }
	ngOnInit(): void {
		super.onInit();
		this.stateParams = this.tipSharedService.uiRouter.globals.params;
		if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }
        this.snParamsListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SN_PARAMS_LIST_GRID_CONTAINER;
        this.snParamsListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SN_PARAMS_LIST_GRID_GENERIC_NAME;
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', (  ) => {
            this.changeSelectedRow();
        });
	}
	ngOnDestroy(): void {
		super.onDestroy();
	}
	ngAfterViewInit(): void {
		this.gridHelper = new GridHelper(this.dataService, this.snParamsListGridContainer, this.snParamsListGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentSnParamsGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        );
		this.snParamsListGridConfig = this.getSnParamsListGridConfigs();
		this.gridDataSource.refreshMapSource();
        this.getSnParamsList();
	}

    getSnParamsList(): void {
        if (!this.domain.snParamsListGridData || this.domain.snParamsListGridData.length == 0 || !this.tipSharedService.rootScope.previousState.includes("app.snparams")) {
			let params: SnParamsRequestDTO = {
				businessUnit: this.userData.businessUnit
			};
			this.snParamsListService.getSnParamsList(params)
                .subscribe( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
						this.uiRouter.stateService.go( 'error', { "data": data.message } );
                    } else {
                        if (data.snParamsList.length > 0) {
                            this.snParamsListGridData = lodash.cloneDeep(data.snParamsList);
                            this.domain.snParamsListGridData = lodash.cloneDeep(data.snParamsList);
                            this.domain.originalGridData = lodash.cloneDeep(data.snParamsList);
                        } else {
                            this.snParamsListGridData = [];
                            this.domain.snParamsListGridData = [];
                            this.domain.originalGridData = [];
                            this.domain.snParams = {};
                        }
						this.gridDataSource.refreshMapSource();
                    }
                });
        } else {
            this.snParamsListGridData = this.domain.snParamsListGridData;
			this.gridDataSource.refreshMapSource();
        }
    }

    getSnParamsListGridConfigs(): TipGridConfig<ExtendedSnParams> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.snParamsListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.snParamsListService.getSnParamsListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
			e.component.beginUpdate();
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
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentRecordIndex = this.domain.snParamsListGridData.findIndex(row => row.snParamsPk == e.data.snParamsPk);
                this.domain.snParams = this.domain.snParamsListGridData[this.domain.currentRecordIndex];
                this.domain.snParamsOriginal = lodash.cloneDeep(this.domain.snParams);
                this.manageScreenAccess();
                this.formatDate();
                if (gridDoubleClick(e)) {
                    this.uiRouter.stateService.go("app.snparams.snparamsactivation");
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow(): void {		
		let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.snParams], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.snParams);
		this.formatDate();
		this.isSnParamsModuleViewOnly();
        this.domain.setSnParams(this.domain.snParams);
    }

    manageScreenAccess(): boolean {
        this.screenIsViewOnly = super.manageScreenAccess();
        return this.screenIsViewOnly;
    }
}
