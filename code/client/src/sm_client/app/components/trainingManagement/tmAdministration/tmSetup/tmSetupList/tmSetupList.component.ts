import { OnDestroy, AfterViewInit, ViewChild, Component } from '@angular/core';
import { OnInit } from '@angular/core';
import $log from 'hlog';
import { TmSetupCommonController } from '../tmSetupCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ExtendedTmSetup, TmSetupDomain } from '../tmSetup.domain';
import { TmSetupListService } from './tmSetupList.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import lodash from 'lodash';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { StateParams } from '@uirouter/core/lib/params/stateParams';

@Component({
    selector: 'tm-setup-list',
    templateUrl: './tmSetupList.html',
    standalone: false
})

export class TmSetupList extends TmSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    tmSetupListService: TmSetupListService;
    domain: TmSetupDomain;
    gridListContainer: string;
    gridListGenericName: string;
    listGridData: ExtendedTmSetup[];
    stateParams: StateParams;
    gridListConfig: TipGridConfig<any>;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;


    constructor(tmSetupListService: TmSetupListService, tmSetupDomain: TmSetupDomain, tipSharedService: TipSharedService) {
        super('tmSetupList', tmSetupDomain, tipSharedService);

        this.tmSetupListService = tmSetupListService;
        this.domain = tmSetupDomain;
        this.angularDataService = tipSharedService.angularDataService;
    }
    ngOnInit(): void {
        super.onInit();
        
        this.gridListContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TM_SETUP_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TM_SETUP_LIST_GRID_GENERIC_NAME;
        this.listGridData = [];
        this.stateParams = this.tipSharedService.uiRouter.globals.params;
        if (this.stateParams && this.stateParams.accessType) {
            this.domain.accessType = this.stateParams.accessType;
        }
        if (this.stateParams && this.stateParams.module) {
            this.domain.module = this.stateParams.module;
        }
        
        this.listGridData = [];
        
        if ( !this.vari ) {
            this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
                this.vari = this.angularDataService.returnLanguage();
            });
        }
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.updateGridRow();
        });
        
        // Subscribe to state changes to handle tab navigation back to revision history
        this.tipSharedService.uiRouter.transitionService.onSuccess({ 
            to: 'app.trainingmanagement.tmsetup.tmsetuplist'
        }, (transition) => {
            // When navigating back to the revision history tab, maintain the user's selected row
            let fromState = transition.from().name;
            let isFromTmTab = fromState && (fromState.includes('tmsetupvalidation') || 
                                          fromState.includes('tmsetupescalation') || 
                                          fromState.includes('tmsetupcomments'));
            
            if (isFromTmTab && this.domain.currentSelectedRecord && this.domain.dataGrid) {
                setTimeout(() => {
                    // Ensure the grid shows the user's previously selected record
                    this.updateGridRow();
                }, 200);
            }
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.gridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentTmSetupGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        );

        if (this.domain.originalGridData && this.domain.originalGridData.length > 0 && this.tipSharedService.stateInfoService.getPreviousState().includes("tmsetup")) {
            this.listGridData = this.domain.originalGridData;
            this.gridDataSource.refreshMapSource();
            this.gridListConfig = this.getListGridConfigs();
        } else {
            this.getSetupList();
        }
    }

    getSetupList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        this.tmSetupListService.getTmParametersList( params )
            .subscribe( data => {
                $log.info( 'getTmParametersList: ', data );
                if ( data.message ) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    // CRITICAL FIX: Use deep clone for all grid data to prevent reference sharing
                    this.listGridData = lodash.cloneDeep(data.setupList);
                    this.domain.originalGridData = lodash.cloneDeep(data.setupList);
                    this.domain.mappedGridData = lodash.cloneDeep(data.setupList);
                    this.gridDataSource.refreshMapSource();
                    this.domain.firstLoad = true;
                    this.gridListConfig = this.getListGridConfigs();
                    this.getLatestRevisionSn();
                }
            } );
    }

    
    getLatestRevisionSn() {
        let latestTmsetup = this.domain.originalGridData.reduce(this.getMax, null);
        this.domain.latestTmSetupSn = latestTmsetup && latestTmsetup.tmsetupSn ? latestTmsetup.tmsetupSn : -1;
    }

    getMax(prev: ExtendedTmSetup, cur: ExtendedTmSetup): ExtendedTmSetup {
        if(!prev && !cur && !prev.tmsetupSn && !cur.tmsetupSn) {
            return null;
        } else if(!prev || !prev.tmsetupSn) {
            return cur;
        } else if(!cur || !cur.tmsetupSn) {
            return prev;
        } else {
            return prev.tmsetupSn > cur.tmsetupSn ? prev : cur;
        }
    }

    updateGridRow() {
        if (!this.domain.currentSelectedRecord || !this.domain.dataGrid) {
            return;
        }
        
        let dataGrid = this.domain.dataGrid.getGridInstance();
        
        // Refresh the grid data source first to reflect any new records
        if (this.domain.mappedGridData) {
            this.gridDataSource.refreshMapSource();
            dataGrid.refresh();
        }
        
        let key = { "tmsetupSn": this.domain.currentSelectedRecord.tmsetupSn, "businessUnit": this.domain.currentSelectedRecord.businessUnit };
        dataGrid.selectRows([ key ], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, key);
    }

    getListGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer) //Load default config from Grid Component
        gridConfig.columns = this.tmSetupListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.keyExpr = [ 'tmsetupSn', 'businessUnit' ];
        gridConfig.editing = {
            "allowAdding":   false,
            "allowDeleting": false,
            "allowUpdating": false,
            "mode":          'row'
        };
        gridConfig.headerFilter = { "visible": true };
        gridConfig.allowColumnReordering = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            e.component.beginUpdate();
            
            // Only auto-select the latest revision if no record is currently selected
            // AND we're not coming from within the TM module (i.e., initial load)
            let previousState = this.tipSharedService.stateInfoService.getPreviousState();
            let isComingFromTmModule = previousState && previousState.includes("tmsetup");
            
            if (!this.domain.currentSelectedRecord && this.domain.originalGridData && this.domain.originalGridData.length > 0 && !isComingFromTmModule) {
                // Find the latest revision (first record with isActive = 'T' or highest tmsetupSn)
                let latestRevision = this.domain.originalGridData.find(record => record.isActive === 'T');
                if (!latestRevision) {
                    latestRevision = this.domain.originalGridData.reduce(this.getMax, null);
                }
                
                if (latestRevision) {
                    this.domain.currentRecordIndex = this.domain.mappedGridData.findIndex(
                        row => row.tmSetupPk == latestRevision.tmSetupPk
                    );
                    if (this.domain.currentRecordIndex >= 0) {
                        this.domain.setCurrentSelectedRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
                        this.domain.originalSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.savedOriginalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    }
                }
            }
            
            this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.gridDataSource.applyFilterAndSortingChanges(e.component, {
               changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
            this.detailedRevisionDate();
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    // Update the current selection to the clicked record
                    this.domain.currentRecordIndex = this.domain.mappedGridData.findIndex( row => row.tmSetupPk == e.data.tmSetupPk);
                    if (this.domain.currentRecordIndex > -1) {
                        this.domain.setCurrentSelectedRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
                        this.domain.originalSelectedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.savedOriginalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        
                        // Reset flags since we're viewing a different record
                        this.domain.dataChanged = false;
                        this.domain.saveDataDisable = true;
                        this.domain.recordNotEditing = true;
                        
                        // Dispatch event to notify all components
                        this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
                        this.domain.dispatchEvent('RECORD_CHANGED');
                    }
                    
                    this.navToValidationTab();
                    this.detailedRevisionDate();
                } else {
                    // Single click - just update selection without changing tabs
                    this.domain.currentRecordIndex = this.domain.mappedGridData.findIndex( row => row.tmSetupPk == e.data.tmSetupPk);
                    if (this.domain.currentRecordIndex > -1) {
                        this.domain.setCurrentSelectedRecord(this.domain.mappedGridData[this.domain.currentRecordIndex]);
                        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    } else {
                        this.domain.originalRecord = null;
                    }
                    this.detailedRevisionDate();
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    cleanup(eventType, transitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.currentSelectedRecord && this.domain.dataChanged && !transitionInfo.goingToState.includes("tmsetup")) {
                    this.warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "tip:download":
                return false;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
