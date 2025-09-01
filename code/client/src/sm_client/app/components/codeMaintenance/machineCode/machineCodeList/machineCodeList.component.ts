// LINT_TAG CA77E4426A322063D6A98935DDD4BE77EDCF8F72958565840F4C7B087A1D3C49
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { MachineCodeCommonController } from '../machineCodeCommon.controller';
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MachineCodeListService } from './machineCodeList.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MachineCodeDomain } from '../machineCode.domain';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'machine-code-list',
    templateUrl: './machineCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})

export class MachineCodeList extends MachineCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    machineCodeListService: MachineCodeListService;
    angularDataService: AngularDataService;
    domain: MachineCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    
    machineCodeRowData: any;
    machineCodeGridData: any[];
    machineCodeGridConfig: TipGridConfig<any>;
    machineCodeGridContainer: string;
    machineCodeGridGenericName: string;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    machineCodeGridHelper: GridHelper;
    machineCodeGridDataSource: TipGridDataSource<any>;
    constructor(machineCodeListService: MachineCodeListService, angularDataService: AngularDataService, machineCodeDomain: MachineCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
            super('machineCodeList', angularDataService, navigationService, machineCodeDomain, tipSharedService)

            this.machineCodeListService = machineCodeListService;
            this.angularDataService = angularDataService;
            this.domain = machineCodeDomain;
            this.messageDialogBoxService = messageDialogBoxService;
            this.navigationService = navigationService;
            this.vari = this.angularDataService.languageObject;

            this.machineCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MACHINE_CODE_GRID_CONTAINER;
            this.machineCodeGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MACHINE_CODE_GRID_GENERIC_NAME;
    }

    ngOnInit() : void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'MACHINE_CODE_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.machineCodeGridHelper = new GridHelper(this.angularDataService, this.machineCodeGridContainer, this.machineCodeGridGenericName, this.dataGrid.getGridInstance());
        this.machineCodeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.machineCodeGridData = this.domain.originalGridData;
        } else {
            this.machineCodeGridData = [];
        }
        this.machineCodeGridConfig = this.getListGridConfig();
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.machineCodeGridContainer);
        gridConfig.columns = this.machineCodeListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true,
            fileName: 'DataFile',
            allowExportSelectedData: true,
        };
        gridConfig.scrolling = {
            mode: 'standard',
            showScrollbar: 'always',
            useNative: false,
            scrollByContent: true,
            scrollByThumb: true,
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.machineCodeGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true,
            });
            this.machineCodeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
            });
            e.component.endUpdate();
            this.machineCodeGridDataSource.storeState(e.component, this.domain.setMachineCodeGridState.bind(this.domain));
            this.setAccess();
        };

        gridConfig.onRowClick = (e) => {
            if(e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if(gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.machinecode.machinecodeformview')]));
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.machineCodeGridHelper.initGridStateStoring(this.domain.getMachineCodeGridState());
        gridConfig.toolbar = this.machineCodeGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }
}
