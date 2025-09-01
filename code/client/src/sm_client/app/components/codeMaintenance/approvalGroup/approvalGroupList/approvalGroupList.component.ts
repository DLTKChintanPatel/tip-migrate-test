import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import DataSource from "devextreme/data/data_source";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ApprovalGroupDomain } from "../approvalGroup.domain";
import { ApprovalGroupService } from "../approvalGroup.service";
import { ApprovalGroupCommonController } from "../approvalGroupCommon.controller";
import { ApprovalGroupListService } from "./approvalGroupList.service";
// TODO: Fix hlog import - import $log from "hlog";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import * as lodash from 'lodash';
import { GApprGroups } from "src/sm_client/app/common/dataservice/domain/gApprGroup.model";
import { DownloadModuleTypeSettingsComponent } from "../../../downloadModuleTypeSettings/downloadModuleTypeSettings.component";

@Component({
    selector: 'approval-group-list',
	templateUrl: './approvalGroupList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DownloadModuleTypeSettingsComponent
    ]
})
export class ApprovalGroupListComponent extends ApprovalGroupCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    approvalGroupListGridContainer: string;
    approvalGroupListGenericName: string;
    approvalGroupListGridCanEdit: boolean;
    approvalGroupGridData: GApprGroups[];
    mapSource: DataSource;
    approvalGroupListGridConfig: TipGridConfig<GApprGroups>;
    approvalGroupGridHelper: GridHelper;

    @ViewChild(GridComponent) gridComponent: GridComponent;
    @ViewChild(DownloadModuleTypeSettingsComponent) downloadModuleTypeSettingsComponent: DownloadModuleTypeSettingsComponent;

    constructor(public approvalGroupListService: ApprovalGroupListService, public domain: ApprovalGroupDomain, tipSharedService: TipSharedService, approvalGroupService: ApprovalGroupService, private router: Router) {
        super("approvalgrouplist", approvalGroupService, domain,tipSharedService );

    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
        })
    }
    ngAfterViewInit(): void {
        this.approvalGroupGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.approvalGroupListGridContainer, this.approvalGroupListGenericName, this.gridComponent.getGridInstance());
        this.loadData();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {
        super.activate();
        this.approvalGroupListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_LIST_GRID_CONTAINER;
        this.approvalGroupListGenericName = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_LIST_GENERIC_NAME;
        this.approvalGroupListGridCanEdit = false;
        this.approvalGroupGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY',  ( event ) => {
            this.vari = this.angularDataService.returnLanguage();
            this.approvalGroupListGridConfig = this.listGetGridConfig();
        });
        this.mapSource = new DataSource({
            "store":    this.domain.approvalGroupGridData,
            "paginate": false
        });
    }

    loadData() {
        if (this.domain.approvalGroupGridData) {
            this.approvalGroupGridData = this.domain.approvalGroupGridData;
        } else {
            this.approvalGroupGridData = [];
        }
        this.approvalGroupListGridConfig = this.listGetGridConfig();
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.approvalGroupListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.approvalGroupListService.getListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.gridComponent.getGridInstance();

            if (this.domain.approvalGroupGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes([0]);
                    let rowData = e.component.getSelectedRowsData()[0];
                    if (rowData) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = rowData;
                        this.domain.deleteDisable = (this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || this.domain.currentSelectedRecord.rstatus == 'I');
                    }
                } else if (keys.length < 1 && lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.originalGridData  = this.mapSource.store() ? (this.mapSource.store() as any)._array : [];

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.domain.originalGridData = items;
                            if (!this.domain.firstLoad) {
                                this.domain.currentRecordIndex = 0;
                                this.setRecord(( this.domain.originalGridData[this.domain.currentRecordIndex]));
                                this.changeSelectedRow();
                            } else {
                                this.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.approvalgroup.approvalgroupformview.amloginidrelation')]));
                }
            }
        };
        gridConfig.stateStoring = this.approvalGroupGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.approvalGroupGridHelper.getToolBarConfig(gridConfig.columns);
       
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.gridComponent.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowStandard(this.gridComponent.getGridInstance(),this.domain.currentSelectedRecord );
        this.domain.deleteDisable = (this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || this.domain.currentSelectedRecord.rstatus == 'I');
    }

    openDownloadModuleTypeSettingsModal(selectedModuleType: string, businessUnit: string): void {
        this.downloadModuleTypeSettingsComponent.showDownloadModuleTypeSettingsModal('AC_APPR', businessUnit, selectedModuleType);
    }
}
