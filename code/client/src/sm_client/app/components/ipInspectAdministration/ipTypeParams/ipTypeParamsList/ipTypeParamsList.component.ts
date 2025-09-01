// LINT_TAG 242375204B9C8BC10E8BAAD25CCE79B43A56726F7978B9014CF8A21A16AE9230
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component'
import { IpTypeParamsListService } from './ipTypeParamsList.service';
import { IpTypeParamsService } from '../ipTypeParams.service';
import { IpTypeParamsDomain } from '../ipTypeParams.domain';
import { IpTypeParamsCommonController } from '../ipTypeParamsCommonController';

import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { IpType } from 'src/sm_client/app/common/dataservice/domain/ipType.model';
import { DownloadModuleTypeSettingsComponent } from '../../../downloadModuleTypeSettings/downloadModuleTypeSettings.component';

@Component({
	selector: 'ip-type-parmas-list',
	templateUrl: './ipTypeParamsList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ],    
  })
export class IpTypeParamsList extends IpTypeParamsCommonController implements OnInit, OnDestroy, AfterViewInit {
    ipTypeParamsService: IpTypeParamsService;
    ipTypeParamsListGridContainer: string;
    ipTypeParamsListGenericName: string;
    ipTypeParamsGridData: IpType[];
    ipTypeParamsGridDataSource: TipGridDataSource<IpType>;
    domain: IpTypeParamsDomain;
    ipTypeParamsGridHelper: GridHelper;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;
    gridCanEdit: boolean;
    qyeryButton: boolean;
    ipTypeParamsListGridConfig: TipGridConfig<IpType>;
    firstLoad: boolean;

    constructor(public ipTypeParamsListService: IpTypeParamsListService, ipTypeParamsDomain: IpTypeParamsDomain, ipTypeParamsService: IpTypeParamsService, public tipSharedService: TipSharedService, private router: Router) {
        super("ipTypeParamsList", ipTypeParamsService, ipTypeParamsDomain, tipSharedService);
        this.ipTypeParamsListService = ipTypeParamsListService;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = ipTypeParamsDomain;
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();

        this.ipTypeParamsListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_SETUP_TYPE_LIST_GRID_CONTAINER;
        this.ipTypeParamsListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.IP_SETUP_TYPE_LIST_GRID_GENERIC_NAME;
        this.gridCanEdit = false;
        this.qyeryButton = false;

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.ipTypeParamsListGridConfig = this.listGetGridConfig();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.domain.ipTypeParamsGridDataSource.refreshMapSource();
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "NAV_TO_ACTIVATION", () => {
            this.navigateToActivationPage();
        });

        this.subscribeToEventQueueService(this.domain, 'IP_SHOW_HISTORY_CHANGED', () => {
            this.domain.ipTypeParamsGridDataSource.refreshMapSource();
            this.ipTypeParamsGridHelper.clearSortAndFilter(this.dataGrid, this.ipTypeParamsGridHelper);
            this.changeSelectedRow();
        });
    }
    
    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.ipTypeParamsGridHelper = new GridHelper(this.angularDataService, this.ipTypeParamsListGridContainer, this.ipTypeParamsListGenericName, this.dataGrid.getGridInstance());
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
        if( (lodash.size(this.domain.ipTypeParamsGridData) < 1 && !this.domain.showIpTypeHistory) || !this.tipSharedService?.stateInfoService?.getPreviousState()?.includes("iptypeparams")) {
            this.ipTypeParamsListService.getIPTypeList().subscribe(data =>{
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.ipTypeParamsGridData = data.types;
                    this.domain.currentGridResults = lodash.cloneDeep(this.domain.ipTypeParamsGridData);
                    this.domain.refreshMapSource();
                }
            });
        }
    }

    listGetGridConfig( ) {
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
             // TODO: Fix hlog usage - $log.info('onContentReady');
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
        gridConfig.stateStoring = this.ipTypeParamsGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.domain.dataChanged) {
                    this.domain.currentIpTypeParamsRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.setRecord(e.data);
                    if (gridDoubleClick(e)) {
                        this.navigateToActivationPage();
                    } 
                } else {
                    this.messageDialogBoxService.show("SAVE_DATA_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        };

        gridConfig.stateStoring = this.ipTypeParamsGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.ipTypeParamsGridHelper.getToolBarConfig(gridConfig.columns);
        
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([ this.domain.selectedListRow ], false).then(() => {
            setTimeout(() => {
                GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentIpTypeParamsRecordIndex, this.domain.selectedListRow);
            }, 0);
        });
    }

    navigateToActivationPage() {
        this.router.navigate([this.navigationService.getRouteForState('app.iptypeparams.iptypeparamsactivation')]));
    }
    
    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('IP_TYPE', businessUnit, selectedModuleType);
    }
}
