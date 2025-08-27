// LINT_TAG A7CF50B98C5B10E6E46FAA4FA725D644D466DF1D4AE54FCBDE7BA01331EC7189
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {ExportClassificationCommonController} from "../exportClassificationCommon.controller";
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ExportClassificationDomain} from "../exportClassification.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {ExportClassificationListService} from "./exportClassificationList.service";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'export-classification-list',
    templateUrl: './exportClassificationList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})

export class ExportClassificationList extends ExportClassificationCommonController implements OnInit, OnDestroy, AfterViewInit {
    exportClassificationListService: ExportClassificationListService;
    angularDataService: AngularDataService;
    domain: ExportClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    gridListGenericName: string;
    gridListContainer: string;
    gridListConfig: TipGridConfig<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    exportClassificationGridHelper: GridHelper;
    exportClassificationGridDataSource: TipGridDataSource<any>;
    constructor(exportClassificationListService: ExportClassificationListService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, exportClassificationDomain: ExportClassificationDomain, messageDialogBoxService: MessageDialogBoxService) {
        super("exportClassificationList", angularDataService, navigationService, exportClassificationDomain, messageDialogBoxService, tipSharedService);

        this.exportClassificationListService = exportClassificationListService;
        this.domain = exportClassificationDomain;

        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_CLASSIFICATION_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.EXPORT_CLASSIFICATION_LIST_GENERIC_NAME;
    }

    ngOnInit() {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.updateGridRow();
        });
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.exportClassificationGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.exportClassificationGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.activate();
    }

    activate() {
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.gridListConfig = this.getListGridConfig(this);
    }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    getListGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer)
        gridConfig.columns = self.exportClassificationListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.height = 500;
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results'
        // };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.exportClassificationGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.exportClassificationGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.exportClassificationGridDataSource.storeState(e.component, this.domain.setExportClassificationGridState.bind(this.domain));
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
        gridConfig.stateStoring = this.exportClassificationGridHelper.initGridStateStoring(this.domain.getExportClassificationGridState());
        gridConfig.toolbar = this.exportClassificationGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
}
