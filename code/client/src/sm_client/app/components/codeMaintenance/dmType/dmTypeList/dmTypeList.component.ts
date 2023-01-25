
import $log from 'hlog';
import { gridDoubleClick } from '../../../grid/grid.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmTypeDomain, ExtendedDmType } from '../dmType.domain';
import { DmTypeCommonController } from '../dmTypeCommon.controller';
import { DmTypeListService } from './dmTypeList.service';
import { StateParams } from '@uirouter/core';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import lodash from 'lodash';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';

@Component({
	selector: 'dm-type-list',
    templateUrl: './dmTypeList.html'
  })
export class DmTypeList extends DmTypeCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateParams: StateParams;
	dmTypeListGridContainer: string;
	dmTypeListGenericName: string;
	dmTypeListGridConfig: TipGridConfig<ExtendedDmType>;
	dmTypeListGridData: ExtendedDmType[];
	@ViewChild("dmTypeListGrid") dataGrid: GridComponent;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<ExtendedDmType>;
	screenIsViewOnly: boolean;
	
    constructor(domain: DmTypeDomain, public tipSharedService: TipSharedService, private dmTypeListService: DmTypeListService) {
		super("dmTypeList", domain, tipSharedService);
    }
	ngOnInit(): void {
		super.onInit();
		this.stateParams = this.tipSharedService.uiRouter.globals.params;
		if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }
        this.dmTypeListGridContainer = this.enums.DM_TYPE_LIST_GRID_CONTAINER;
        this.dmTypeListGenericName = this.enums.DM_TYPE_LIST_GRID_GENERIC_NAME;
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', (  ) => {
            this.changeSelectedRow();
        });
	}
	ngOnDestroy(): void {
		super.onDestroy();
	}
	ngAfterViewInit(): void {
		this.gridHelper = new GridHelper(this.dataService, this.dmTypeListGridContainer, this.dmTypeListGenericName, this.dataGrid.getGridInstance());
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
        if (!this.domain.dmTypeListGridData || this.domain.dmTypeListGridData.length == 0 || !this.tipSharedService.rootScope.previousState.includes("app.dmtype")) {
			let params = {
				"businessUnit": this.userData.businessUnit
			};
			this.dmTypeListService.getDMTypeList(params)
                .subscribe( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
						this.uiRouter.stateService.go( 'error', { "data": data.message } );
                    } else {
                        if (data.dmTypeList.length > 0) {
                            this.dmTypeListGridData = lodash.cloneDeep(data.dmTypeList);
                            this.domain.dmTypeListGridData = lodash.cloneDeep(data.dmTypeList);
                            this.domain.originalGridData = lodash.cloneDeep(data.dmTypeList);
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
            $log.info('onContentReady', e);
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
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentRecordIndex = this.domain.dmTypeListGridData.indexOf(e.data);
                this.domain.dmType = this.domain.dmTypeListGridData[this.domain.currentRecordIndex];
                this.domain.dmTypeOriginal = lodash.cloneDeep(this.domain.dmType);
                this.manageScreenAccess();
                this.formatDate();
                if (gridDoubleClick(e)) {
                    this.uiRouter.stateService.go("app.dmtype.dmtypeactivation");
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
		// this.getDispositionCodes();
		this.isDMTypeModuleViewOnly();
    }

    manageScreenAccess(): void {
        this.screenIsViewOnly = false;
        if (this.isDMTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    // getDispositionCodes() {
    //     let defer = $.Deferred();
    //     if (this.domain.dmType && this.domain.dmType.dmTypeCode) {
    //         let params = {
    //             "dmType":       this.domain.dmType.dmTypeCode,
    //             "businessUnit": this.domain.dmType.businessUnit
    //         };
    //         this.dataService.getDispositionCodeListForDMType(params).then(data =>{
    //             if (data.data.message) {
    //                 this.warningMessage = data.data.message;
    //                 angular.element( "#dmtypelistWarningMess" ).modal( "show" );
    //             } else {
    //                 this.domain.dispositionCodeList = data.data.gDMTypeToDispCodeList ? data.data.gDMTypeToDispCodeList 
	// 								: (data.data.gDispCodes ? data.data.gDispCodes : []);
    //             }
    //             defer.resolve([]);
    //         });
    //     }
    //     return defer.promise();
    // }
}
