// LINT_TAG 774DC3A980BFD682049775693606B8C9EF3F4CDFD6F3E1C8853BC30BED2FD25E
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import DataSource from 'devextreme/data/data_source';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../../../../baseComponent.controller';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { AcSecurityGroupComponent } from '../acSecurityGroup.component';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { AcSecurityGroupListService } from './acSecurityGroupList.service';
import { DownloadModuleTypeSettingsComponent } from 'src/sm_client/app/components/downloadModuleTypeSettings/downloadModuleTypeSettings.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
    selector: 'ac-security-group-list',
    templateUrl: './acSecurityGroupList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        LanguageOptionsComponent,
        DownloadModuleTypeSettingsComponent
    ],    
})
export class AcSecurityGroupListComponent extends BaseComponentController implements OnInit, OnDestroy {
    domain: AcSecurityGroupDomain;
    acSecurityGroupListService: AcSecurityGroupListService;
    angularDataService: AngularDataService;
    securityGroupList: any[];
    gridSecurityGroupListContainer: string;
    gridSecurityGroupGenericName: string;
    gridSecurityGroupListConfig: any;
    mapSource: DataSource<any, any>;
    @ViewChild('gridSecurityGroupComponent') gridSecurityGroupComponent: GridComponent;
    acSecurityGroupComponent: AcSecurityGroupComponent;
    securityGridHelper: GridHelper;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;
    
    constructor(acSecurityGroupListService : AcSecurityGroupListService, angularDataService: AngularDataService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, acSecurityGroupComponent: AcSecurityGroupComponent){
        super("acSecurityGroupList", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService);

        this.angularDataService = angularDataService;
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupListService = acSecurityGroupListService;
        this.userData = this.angularDataService.getUser().getUserData();
        let self = this;
        this.securityGroupList = [];
        this.gridSecurityGroupListContainer = GRID_CONTAINERS_GENERIC_NAMES.AC_SECURITY_GROUP_GRID_CONTAINER;
        this.gridSecurityGroupGenericName = GRID_CONTAINERS_GENERIC_NAMES.AC_SECURITY_GROUP_GRID_GENERIC_NAME;
        
        this.securityGroupList = this.domain.securityGroupList;
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.activate();
        this.mapSource = new DataSource({
            "store":    this.domain.securityGroupList,
            "paginate": false
        });
       
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            self.changeSelectedRow();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit(): void{
        this.securityGridHelper = new GridHelper(this.angularDataService, this.gridSecurityGroupListContainer, this.gridSecurityGroupGenericName, this.gridSecurityGroupComponent.getGridInstance());
        this.gridSecurityGroupListConfig = this.getGridConfigs(this);
    }

    getGridConfigs(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridSecurityGroupListContainer); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupListService.getSecurityGroupListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.gridSecurityGroupComponent.getGridInstance();

            if (this.domain.securityGroupList.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes([0]);
                    let rowData = e.component.getSelectedRowsData()[0];
                    if (rowData) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = rowData;
                        this.domain.orignalSelectedData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.originalGridData = self.mapSource.store()._array;

                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load()
                        .then(function (items) {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            self_.domain.originalGridData = items;
                            if (!self_.domain.firstLoad) {
                                self_.domain.currentRecordIndex = 0;
                                self_.acSecurityGroupComponent.setRecord(( self.domain.originalGridData[self_.domain.currentRecordIndex]));
                                self_.changeSelectedRow();
                            } else {
                                self_.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigationService.goToState("app.accesscontrol.acsecuritygroup.acsecuritygroupsecurityview");
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.domain.orignalSelectedData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                }
            }
        };
        gridConfig.stateStoring = this.securityGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.securityGridHelper.getToolBarConfig(gridConfig.columns);
       
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.gridSecurityGroupComponent.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
    
    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('SEC_GRP', businessUnit, selectedModuleType);
    }
}
