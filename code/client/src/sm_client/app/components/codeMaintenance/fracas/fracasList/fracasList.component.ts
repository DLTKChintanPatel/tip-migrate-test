// LINT_TAG 7AF774D8028A0ADEBECC4A8A68444C1BF2B4940D97F3FDFD1250F4B2C2987440
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {FracasDomain} from "../fracas.domain";
import {Component, Inject, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {FracasListService} from "./fracasList.service";
import {FracasCommonController} from "../fracasCommon.controller";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'fracas-list',
    templateUrl: './fracasList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})

export class FracasList extends FracasCommonController implements OnInit, OnDestroy {
    fracasListService: FracasListService;
    angularDataService: AngularDataService;
    domain: FracasDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    gridListGenericName: string;
    gridListContainer: string;
    gridListConfig: TipGridConfig<any>;
    fracasGridHelper: GridHelper;
    fracasGridDataSource: TipGridDataSource<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(fracasListService: FracasListService, angularDataService: AngularDataService, fracasDomain: FracasDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("fracasList", angularDataService, navigationService, fracasDomain, messageDialogBoxService, tipSharedService);
        this.fracasListService = fracasListService;
        this.domain = fracasDomain;

        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_FRACAS_LIST_GENERIC_NAME;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_FRACAS_LIST_GRID_CONTAINER;

    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.updateGridRow();
        });

    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.fracasGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.fracasGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.gridListConfig = this.getListGridConfigs(this);
    }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);

    }

    getListGridConfigs (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = this.fracasListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.paging = {
            "enabled": true,
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            this.fracasGridDataSource.initializeSelectionOnContentReady(e.component, {
               forceSelection: true,
               changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.fracasGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.fracasGridDataSource.storeState(e.component, this.domain.setFracasGridState.bind(this.domain));
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentSelectedRecord = e.data;
                    self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.data);
                    this.updateGridRow();
                }
            }
        };
        gridConfig.stateStoring = this.fracasGridHelper.initGridStateStoring(this.domain.getFracasGridState());
        gridConfig.toolbar = this.fracasGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

}
