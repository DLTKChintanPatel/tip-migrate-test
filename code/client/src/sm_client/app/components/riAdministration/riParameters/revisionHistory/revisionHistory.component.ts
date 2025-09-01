// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { AfterViewInit, Component,OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RevisionHistoryService } from './revisionHistory.service';
import { RiParametersDomain } from '../riParameters.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
// TODO: Fix hlog import - import $log from "hlog";

import { RiParametersCommonController } from '../riParametersCommon.controller';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RiSetupHistDTO } from 'src/sm_client/app/common/dataservice/dto/riSetupHistDTO.model';
import { RiParametersService } from '../riParameters.service';
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'ri-parameters-revision-history',
    templateUrl: './revisionHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        
        FormsModule
    ]
})
export class RevisionHistory extends RiParametersCommonController implements OnInit, OnDestroy, AfterViewInit {
    revisionHistoryService: RevisionHistoryService;
    angularDataService: AngularDataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    revisionHistoryGridContainer: string;
    revisionHistoryGridConfig: TipGridConfig<RiSetupHistDTO>;
    revisionHistoryGenericName: string;
    gridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    receivingInspectionRowData: RiSetupHistDTO;

    constructor(revisionHistoryService: RevisionHistoryService, riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService, riParametersService: RiParametersService, private router: Router) {
        super("revisionHistory", riParametersService, riParametersDomain, tipSharedService);

        this.revisionHistoryService = revisionHistoryService;
        this.domain = riParametersDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain as any,'RI_REVISION_HISTORY_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain as any,'RI_SETUP_LOADED', () => {
            this.changeSelectedRow();
        });
     
    }

    ngAfterViewInit() {
        this.domain.loadRevisionHistoryGrid();
        this.revisionHistoryGridConfig = this.getListGridConfig();
        this.gridHelper = new GridHelper(this.angularDataService, this.revisionHistoryGridContainer, 
                this.revisionHistoryGenericName, this.dataGrid.getGridInstance());
        
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        let currentRow = this.domain.revisionHistoryData.findIndex(revision => revision.risetupSn == this.domain.currentSelectedRevision.risetupSn);
        if (currentRow > -1) {
            dataGrid.selectRows([this.domain.revisionHistoryData[currentRow]], false);
        }
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.revisionHistoryGridContainer);
        gridConfig.columns = this.revisionHistoryService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();

            if (this.domain.revisionHistoryData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = this.domain.currentSelectedRevision;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.receivingInspectionRowData = e.component.getSelectedRowsData()[0];
                    if (this.receivingInspectionRowData) {
                        this.domain.currentSelectedRevision = this.receivingInspectionRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                this.domain.mapSource.filter(filter ? filter : null);
                this.domain.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.currentRevisionHistoryGridResults = (this.domain.mapSource.store() as any )._array;

                if (filter || sortOptions) {
                    this.domain.mapSource.load()
                        .then(function (items) {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.domain.currentRevisionHistoryGridResults = items;
                            if (!this.domain.firstRILoad) {
                                this.domain.currentRevisionHistoryIndex = 0;
                                this.domain.currentSelectedRevision = this.domain.currentRevisionHistoryGridResults[this.domain.currentRevisionHistoryIndex];
                                this.changeSelectedRow();
                            } else {
                                this.domain.firstRILoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.riparameters.activation')]));
                } else {
                    if (this.domain.currentSelectedRevision.risetupSn != e.data.risetupSn) {
                        this.domain.currentSelectedRevision = e.data;
                        this.domain.currentRiSetupSn = this.domain.currentSelectedRevision.risetupSn;
                        this.domain.loadRiSetupByRevision = true;
                    }
                    this.domain.currentRevisionHistoryIndex = this.domain.revisionHistoryData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };
        
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            let dataGrid = this.dataGrid.getGridInstance();
            GridHelper.scrollToSelectedListRowStandard(dataGrid); 
        };
        return gridConfig;
    }
}
