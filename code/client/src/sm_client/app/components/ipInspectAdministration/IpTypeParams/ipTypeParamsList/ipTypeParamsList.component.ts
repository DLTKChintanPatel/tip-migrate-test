// LINT_TAG 242375204B9C8BC10E8BAAD25CCE79B43A56726F7978B9014CF8A21A16AE9230
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component'
import { IpTypeParamsListService } from './ipTypeParamsList.service';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';

import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';

@Component({
	selector: 'ip-type-parmas-list',
	templateUrl: './ipTypeParamsList.html'
  })
export class IpTypeParamsList extends IpTypeParamsCommonController implements OnInit, OnDestroy, AfterViewInit {
    ipTypeParamsService: IpTypeParamsService;
    ipTypeParamsListGridContainer: string;
    ipTypeParamsListGenericName: string;
    ipTypeParamsGridData: any[];
    ipTypeParamsGridDataSource: TipGridDataSource<any>;
    domain: IpTypeParamsDomain;
    ipTypeParamsListCurrentGridConfig: TipGridConfig<any>;
    ipTypeParamsGridHelper: GridHelper;
    dataService: DataService;
    uiRouter: UIRouter;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    ipTypeParamsList: any;
    gridCanEdit: boolean;
    qyeryButton: boolean;
    ipTypeParamsListGridConfig: any;
    firstLoad: boolean;


    constructor(public ipTypeParamsListService: IpTypeParamsListService, ipTypeParamsDomain: IpTypeParamsDomain, 
        ipTypeParamsService: IpTypeParamsService, public tipSharedService: TipSharedService) {
        super("ipTypeParamsList", ipTypeParamsService, ipTypeParamsDomain, tipSharedService);
        this.ipTypeParamsListService = ipTypeParamsListService;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = ipTypeParamsDomain;
        this.uiRouter = tipSharedService.uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.dataService.getUser().getUserData();

        this.ipTypeParamsListGridContainer = this.enums.IP_SETUP_TYPE_LIST_GRID_CONTAINER;
        this.ipTypeParamsListGenericName = this.enums.IP_SETUP_TYPE_LIST_GRID_GENERIC_NAME;
        this.domain.currentGridResults = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.dataService.returnLanguage();
            this.ipTypeParamsListGridConfig = this.listGetGridConfig();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "NAV_TO_ACTIVATION", () => {
            this.navigateToActivationPage();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.ipTypeParamsGridHelper = new GridHelper(this.dataService, this.ipTypeParamsListGridContainer, this.ipTypeParamsListGenericName, this.dataGrid.getGridInstance());
        this.domain.ipTypeParamsGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );

        this.loadListData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadListData() {
        this.firstLoad = true;
        this.ipTypeParamsListGridConfig = this.listGetGridConfig();
        if (this.domain.ipTypeParamsGridData && this.domain.ipTypeParamsGridData.length > 0 
            && this.tipSharedService.stateInfoService.getPreviousState().includes("iptypeparams")) {
            this.domain.currentGridResults = this.domain.ipTypeParamsGridData ? this.domain.ipTypeParamsGridData : [];
            this.domain.refreshMapSource();
        } else {
            this.ipTypeParamsListService.getIPTypeList().subscribe(data =>{
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    for (let type of data.types) {
                        if (type.labelSn === 0) {
                            type.labelSn = 0;
                        } else if (type.labelSn === 1) {
                            type.labelSn = 1;
                        }
                    }
                    this.domain.ipTypeParamsGridData = data.types;
                    this.domain.currentGridResults = lodash.cloneDeep(this.domain.ipTypeParamsGridData);
                    this.domain.refreshMapSource();
                }
            });
        }
    }

    listGetGridConfig( ) {
        // let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.ipTypeParamsListGridContainer);
        gridConfig.columns = this.ipTypeParamsListService.getIpTypeListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 8
        };
        gridConfig.editing = {
            allowUpdating: false,
            allowDeleting: false,
            allowAdding: false
        }

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
             $log.info('onContentReady');
            e.component.beginUpdate();
            if (superOnContentReady) {
                superOnContentReady(e);
            }
            this.domain.ipTypeParamsGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.domain.ipTypeParamsGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.domain.ipTypeParamsGridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain))
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.domain.dataChanged) {
                    this.domain.currentIpTypeParamsRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.setRecord(e.data);
                    if (gridDoubleClick(e)) {
                        this.navigateToActivationPage();
                    } 
                } else {
                    this.messageDialogBoxService.show("SAVE_DATA_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
                    // e.preventDefault();
                }
            }
        };

        gridConfig.stateStoring = this.ipTypeParamsGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.ipTypeParamsGridHelper.getToolBarConfig(gridConfig.columns);
        
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.selectedListRow, false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.getCurrentRecordIndex(), this.domain.getSelectedListRow());
    }

    navigateToActivationPage() {
        this.uiRouter.stateService.go( 'app.iptypeparams.iptypeparamsactivation' );
    }

    clearGridSelection() {
        this.domain.currentIpTypeParamsRecordIndex = -1;
        this.domain.setSelectedListRow(null);
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentIpTypeParamsRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentIpTypeParamsRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentIpTypeParamsRecordIndex = 0;
                this.domain.setSelectedListRow(this.domain.currentGridResults[0]);
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }
}
