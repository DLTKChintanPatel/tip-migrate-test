import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { OnDestroy, AfterViewInit, ViewChild, Component } from '@angular/core';
import { OnInit } from '@angular/core';
import $log from 'hlog';
import { gridDoubleClick } from '../../../../grid/grid.controller';
import { TmSetupCommonController } from '../tmSetupCommon.controller';
import { UIRouter } from '@uirouter/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ExtendedTmSetup, TmSetupDomain } from '../tmSetup.domain';
import { TmSetupListService } from './tmSetupList.service';
import DataSource from 'devextreme/data/data_source';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import lodash from 'lodash';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Component({
    selector: 'tm-setup-list',
    templateUrl: './tmSetupList.html',
})

export class TmSetupList extends TmSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    tmSetupListService: TmSetupListService;
    domain: TmSetupDomain;
    gridListContainer: string;
    gridListGenericName: string;
    listGridData: ExtendedTmSetup[];
    stateParams: any;
    mapSource;
    self;
    gridListConfig: TipGridConfig<any>;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;


    constructor(tmSetupListService: TmSetupListService, dataService: DataService, tmSetupDomain: TmSetupDomain,
            messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('tmSetupList', dataService, uiRouter, tmSetupDomain, tipSharedService);

        this.tmSetupListService = tmSetupListService;
        this.domain = tmSetupDomain;

    }
    ngOnInit(): void {
        super.onInit();
        
        this.gridListContainer = this.enums.TM_SETUP_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.TM_SETUP_LIST_GRID_GENERIC_NAME;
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
            this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
                this.vari = this.dataService.returnLanguage();
            });
        }
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", (event) => {
            this.updateGridRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.gridHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentTmSetupGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        );

        if (this.domain.originalGridData && this.domain.originalGridData.length > 0 && this.tipSharedService.rootScope.previousState.includes("tmsetup")) {
            this.listGridData = this.domain.originalGridData;
            this.refreshMapSource();
            this.gridListConfig = this.getListGridConfigs();
        } else {
            this.getSetupList();
        }
    }

    refreshMapSource() {
        this.mapSource = new DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });
    }

    getSetupList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        this.tmSetupListService.getTmParametersList( params )
            .subscribe( data => {
                $log.info( 'getTmParametersList: ', data );
                if ( data.message ) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    showModal("#warningMess")
                } else {
                    this.listGridData = data.setupList;
                    this.domain.originalGridData = data.setupList;
                    this.refreshMapSource();
                    this.domain.mappedGridData = data.setupList;
                    this.domain.firstLoad = true;
                    this.gridListConfig = this.getListGridConfigs();
                }
            } );
    }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        let key = { "tmsetupSn": this.domain.originalSelectedRecord.tmsetupSn, "businessUnit": this.domain.originalSelectedRecord.businessUnit };
        dataGrid.selectRows([ key ], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
        dataGrid.option("focusedRowIndex", this.domain.currentRecordIndex);
    }

    getListGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer) //Load default config from Grid Component
        gridConfig.columns = this.tmSetupListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        // gridConfig.keyExpr = [ 'tmsetupSn', 'businessUnit' ]; //for what reason?
        gridConfig.focusedRowEnabled = true;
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
            let dataGrid = e.component;
            superOnContentReady(e);

            e.component.beginUpdate();
            superOnContentReady(e);
            this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.gridDataSource.applyFilterAndSortingChanges(e.component, {
               changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
            dataGrid.option("focusedRowIndex", this.domain.currentRecordIndex);
            this.detailedRevisionDate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.domain.currentRecordIndex = this.domain.mappedGridData.indexOf(e.selectedRowsData[0]);
            this.domain.originalSelectedRecord = e.selectedRowsData[0];
            this.domain.currentSelectedRecord =lodash.cloneDeep(this.domain.originalSelectedRecord);
            e.component.option("focusedRowIndex", this.domain.currentRecordIndex);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToValidationTab();
                    this.detailedRevisionDate();
                } else {
                    this.domain.currentRecordIndex = this.domain.mappedGridData.indexOf(e.data);
                    this.domain.currentSelectedRecord = e.data;
                    if (this.domain.currentRecordIndex > -1) {
                        this.domain.originalRecord =lodash.cloneDeep(this.domain.currentSelectedRecord);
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
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    showModal("#tmParamsListWarningModal");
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
