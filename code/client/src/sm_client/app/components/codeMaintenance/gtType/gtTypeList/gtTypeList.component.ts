
import $log from 'hlog';
import { gridDoubleClick } from '../../../grid/grid.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtTypeDomain, ExtendedGtType } from '../gtType.domain';
import { GtTypeCommonController } from '../gtTypeCommon.controller';
import { GtTypeListService } from './gtTypeList.service';
import { StateParams } from '@uirouter/core';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import lodash from 'lodash';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GtTypeService } from '../gtType.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import { GtTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeRequestDTO.model';

@Component({
	selector: 'gt-type-list',
    templateUrl: './gtTypeList.html'
  })
export class GtTypeList extends GtTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateParams: StateParams;
	gtTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
	gtTypeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
	gtTypeListGridConfig: TipGridConfig<ExtendedGtType>;
	gtTypeListGridData: ExtendedGtType[];
	@ViewChild("gtTypeListGrid") dataGrid: GridComponent;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<ExtendedGtType>;
	screenIsViewOnly: boolean;
	
    constructor(domain: GtTypeDomain, public tipSharedService: TipSharedService, 
        private gtTypeListService: GtTypeListService, gtTypeService: GtTypeService) {
		super("gtTypeList", domain, tipSharedService, gtTypeService);
    }
	ngOnInit(): void {
		super.onInit();
		this.stateParams = this.tipSharedService.uiRouter.globals.params;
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
		this.gridHelper = new GridHelper(this.dataService, this.gtTypeListGridContainer, this.gtTypeListGenericName, this.dataGrid.getGridInstance());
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
        if (!this.domain.gtTypeListGridData || this.domain.gtTypeListGridData.length == 0 || !this.tipSharedService.rootScope.previousState.includes("app.gttype")) {
			let params: GtTypeRequestDTO = {
				businessUnit: this.userData.businessUnit
			};
			this.gtTypeListService.getGTTypeList(params)
                .subscribe( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
						this.uiRouter.stateService.go( 'error', { "data": data.message } );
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
                this.domain.currentRecordIndex = this.domain.gtTypeListGridData.findIndex(row => row.gtTypePk == e.data.gtTypePk);
                this.domain.gtType = this.domain.gtTypeListGridData[this.domain.currentRecordIndex];
                this.domain.gtTypeOriginal = lodash.cloneDeep(this.domain.gtType);
                this.manageScreenAccess();
                this.formatDate();
                if (gridDoubleClick(e)) {
                    this.uiRouter.stateService.go("app.gttype.gttypeactivation");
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

    // getDispositionCodes() {
    //     if (this.domain.gtType && this.domain.gtType.typeCode) {
    //         let params = {
    //             gtType:       this.domain.gtType.typeCode,
    //             businessUnit: this.domain.gtType.businessUnit,
    //         };
    //         return firstValueFrom(this.gtTypeListService.getDispositionCodeListForGTType(params))
    //             .then(data =>{
    //                 if (data.message) {
    //                     let warningMessage = data.message;
    //                     this.messageDialogBoxService.show(this.enums.MESSAGE_DIALOG_BOX.OK, warningMessage);
    //                 } else {
    //                     this.domain.dispositionCodeList = data.gNcTypeToDispCodeList ? data.gNcTypeToDispCodeList : (data.gDispCodes ? data.gDispCodes : []);
    //                 }
    //                 return Promise.resolve([]);
    //             });
    //     } else {
    //         return Promise.resolve([]);
    //     }
    // }
}
