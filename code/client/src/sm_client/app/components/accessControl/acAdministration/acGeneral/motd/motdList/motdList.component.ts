import { ExtendedGMotd } from './../motd.domain';

import lodash  from 'lodash';
import $log from 'hlog';
import { OnInit, OnDestroy, Component, AfterViewInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { MotdDomain } from '../motd.domain';
import { MotdCommonController } from '../motdCommon.controller';
import { MotdListService } from './motdList.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';

@Component({
    selector: 'motd-list',
    templateUrl: './motdlist.html',
})
export class MotdList extends MotdCommonController implements OnInit, OnDestroy, AfterViewInit {
    motdListService: MotdListService;
    motdListGridContainer: string;
    motdListGridGenericName: string;
    motdListGridData: any[];
    

    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridHelper: GridHelper;
    gridDataSource: TipGridDataSource<any>;
    motdGridConfig: TipGridConfig<any>;

    constructor(motdListService: MotdListService, dataService: DataService, motdDomain: MotdDomain,
        messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("motdlist", dataService, uiRouter, motdDomain, tipSharedService);
        this.motdListService = motdListService;
        this.domain = motdDomain;
    }
    ngOnInit(): void {
        super.onInit();
        this.motdListGridContainer = this.enums.MOTD_LIST_GRID_CONTAINER;
        this.motdListGridGenericName = this.enums.MOTD_LIST_GRID_GENERIC_NAME;
        this.motdListGridData = [];
        
        this.subscribeToEventQueueService(this.domain, "MOTD_RECORD_CHANGED", (event) => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", (event) => {
            this.loadData();
            this.changeSelectedRow();
        });
        this.refreshMapSource();
    }
    
    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.gridHelper = new GridHelper(this.dataService, this.motdListGridContainer, this.motdListGridGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentMotdGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        );

        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    changeSelectedRow(row?: ExtendedGMotd) {
        if(row) {
			this.domain.currentSelectedRecord = row;
			this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(row);
            this.domain.selectedRow = row;
		}
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
        if (this.domain.currentSelectedRecord) {
            this.loadMotdMemo();
        }
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.motdListGridData = this.domain.originalGridData;
        } else {
            this.motdListGridData = [];
        }
        this.motdGridConfig = this.getGridConfig();
    }

    clearQuery() {
        this.domain.queryMotdTitle = "";
        this.domain.queryMotdDateExpire = "";
    }

    refreshMapSource() {
        this.domain.mapSource = new DataSource( {
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        } );
    }

    loadMotdMemo() {
        if (this.domain.selectedRow && this.domain.selectedRow.motdMtsn != null && this.domain.selectedRow.motdMtsn != 0) {
            let motdTextParams = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedRow.motdMtsn,
                "businessUnit": this.userData.businessUnit
            };

            this.motdListService.getMemoText( motdTextParams )
                .subscribe( data => {
                    this.domain.selectedRow.motdTextUpdated = false;
                    this.domain.selectedRow.motdCommentText = data.text;
                } );
        }
    }

    getGridConfig() {
        $log.info("getGridConfig");
        let gridConfig = GridComponent.getGridDefaultConfig(this.motdListGridContainer);
        gridConfig.columns = this.motdListService.getMotdListColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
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
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( e.key ) {
                    this.domain.selectedRow = e.data;
                    this.domain.origRow = lodash.cloneDeep(this.domain.selectedRow);
                    this.domain.currentRecordIndex = e.rowIndex;
                    this.domain.currentSelectedRecord = e.data;
                }
                if (gridDoubleClick(e)) {
                    this.navToTab('detail');
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }
}
