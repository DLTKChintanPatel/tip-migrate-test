
// TODO: Fix hlog import - import $log from "hlog";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ExtendedSnSetupDTO, SnParamsDomain } from '../snParams.domain';
import { SnParamsCommonController } from '../snParamsCommon.controller';
import * as lodash from 'lodash';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { SnParamsHistListService } from './snParamsHistList.service';
import { SnParamsService } from '../snParams.service';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';

@Component({
	selector: 'sn-params-hist-list',
    templateUrl: './snParamsHistList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})
export class SnParamsHistList extends SnParamsCommonController implements OnInit, OnDestroy, AfterViewInit {
	// MIGRATION: StateParams replaced with any type for Angular Router compatibility
	stateParams: any;
	snParamsListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
	snParamsListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
	snParamsListGridConfig: TipGridConfig<ExtendedSnSetupDTO>;
	snParamsListGridData: ExtendedSnSetupDTO[];
	@ViewChild("snParamsListDataGrid") dataGrid: GridComponent;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<ExtendedSnSetupDTO>;
	screenIsViewOnly: boolean;
	
    constructor(public domain: SnParamsDomain, public tipSharedService: TipSharedService, private snParamsHistListService: SnParamsHistListService, snParamsService: SnParamsService, private router: Router) {
		super("snParamsList", domain, tipSharedService, snParamsService);
    }
	ngOnInit(): void {
		super.onInit();
		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
		if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }
        
        this.snParamsListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SN_PARAMS_LIST_GRID_CONTAINER;
        this.snParamsListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SN_PARAMS_LIST_GRID_GENERIC_NAME;
        
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', (  ) => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, 'RECORD_EDITABLE', ( ) => {
            this.router.navigate([this.navigationService.getRouteForState("app.snparams.snparamsvalidation")]));
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', ( ) => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'NAV_TO_VALIDATION', ( ) => {
            this.navigateToValidationPage();
        });
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}
	ngAfterViewInit(): void {
		this.gridHelper = new GridHelper(this.angularDataService, this.snParamsListGridContainer, this.snParamsListGenericName, this.dataGrid.getGridInstance());
        
        this.gridDataSource = new TipGridDataSource(
            this.domain.getSnParamsGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentSnParamsRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentSnParamsRecordIndex.bind(this.domain),
        );
        
		this.snParamsListGridConfig = this.getListGridConfig();
		this.gridDataSource.refreshMapSource();
        this.loadListData();
	}

    loadListData() {
        if (!this.domain.snParamsGridData || this.domain.snParamsGridData.length == 0 
            || !this.tipSharedService.stateInfoService.getPreviousState().includes('app.snparams')) {
            this.snParamsHistListService.getSnParamsHistList().subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.snParamsGridData = data.snSetupList ?? [];
                    this.domain.currentGridResults = lodash.cloneDeep(this.domain.snParamsGridData);
                    if (this.domain.snParamsGridData.length > 0) {
                        this.domain.currentSnParamsRecordIndex = 0;
                        this.setRecord(this.domain.snParamsGridData[this.domain.currentSnParamsRecordIndex]);
                        this.changeSelectedRow();
                    }
                    this.gridDataSource.refreshMapSource();
                    this.getLatestSnSetupSn();
                }
            });
        }
    }

    getListGridConfig ( ): TipGridConfig<ExtendedSnSetupDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.snParamsListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.snParamsHistListService.getSnParamsListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            if (this.domain.snParamsGridData.length > 0) {
				this.gridDataSource.initializeSelectionOnContentReady(e.component, {
					forceSelection: true,
					changeRecordSelection: this.changeSelectedRow.bind(this),
				})
				this.gridDataSource.applyFilterAndSortingChanges(e.component, {
					changeRecordSelection: this.changeSelectedRow.bind(this),
				});
			}
            e.component.endUpdate();
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToValidationPage();
                } else {
                    this.domain.currentSnParamsRecordIndex = this.domain.snParamsGridData.indexOf( e.data );
                    this.setRecord(this.domain.snParamsGridData[this.domain.currentSnParamsRecordIndex]);
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow(): void {		
		let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.selectedListRow], false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentSnParamsRecordIndex);
		this.isSnParamsModuleViewOnly();
        this.resetFlags();
    }

    navigateToValidationPage() {
        this.router.navigate([this.navigationService.getRouteForState('app.snparams.snparamsvalidation')]));
    }

    getLatestSnSetupSn() {
        let latestSnSetupSn = this.domain.currentGridResults.reduce(this.getMax, null);
        this.domain.latestSnSetupSn = latestSnSetupSn && latestSnSetupSn.snsetupSn ? latestSnSetupSn.snsetupSn : -1;
    }

    getMax(prev: ExtendedSnSetupDTO, cur: ExtendedSnSetupDTO): ExtendedSnSetupDTO {
        if(!prev && !cur && !prev.snsetupSn && !cur.snsetupSn) {
            return null;
        } else if(!prev || !prev.snsetupSn) {
            return cur;
        } else if(!cur || !cur.snsetupSn) {
            return prev;
        } else {
            return prev.snsetupSn > cur.snsetupSn ? prev : cur;
        }
    }

    cleanup (eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.domain.selectedListRow) {
                    if (this.domain.dataChanged && (!transitionInfo.goingToState.includes("snparams") || transitionInfo.goingToState.includes("snparamsuiconfig"))) {
                        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false;
                    }
                }
                break;
        }
        return true;
    }
}
