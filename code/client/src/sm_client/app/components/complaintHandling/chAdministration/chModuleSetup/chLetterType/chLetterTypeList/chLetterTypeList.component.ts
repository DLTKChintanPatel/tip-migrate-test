import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ChLetterTypeCommonController } from "../chLetterTypeCommon.controller";
import { ChLetterTypeDomain } from "../chLetterType.domain";
import { ChLetterTypeListService } from "./chLetterTypeList.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { ChStandardLetter } from "src/sm_client/app/common/dataservice/domain/chStandardLetter.model";
import { getGridInstance, GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipGridDataSource } from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import * as lodash from 'lodash';

@Component({
    selector: 'ch-letter-type-list',
    templateUrl: './chLetterTypeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})

export class ChLetterTypeList extends ChLetterTypeCommonController implements OnInit, OnDestroy, AfterViewInit{
    chLetterTypeListService: ChLetterTypeListService;
    angularDataService: AngularDataService;
    domain: ChLetterTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    chLetterTypeRowData: any;

    gridData: any[];
    gridContainer: string;
    gridGenericName: string;
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<any>;
    gridDataSource: TipGridDataSource<any>;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(chLetterTypeListService: ChLetterTypeListService, angularDataService: AngularDataService, chLetterTypeDomain: ChLetterTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("chLetterTypeList", angularDataService, navigationService, chLetterTypeDomain, tipSharedService, router);
        this.chLetterTypeListService = chLetterTypeListService;
        this.angularDataService = angularDataService;
        this.domain = chLetterTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_LETTER_TYPE_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_LETTER_TYPE_LIST_GRID_GENERIC_NAME;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_DELETE", () => {
            this.changeSelectedRow();
            // this.gridData = this.domain.originalGridData;
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if(this.domain.loadGrid) {
            this.domain.loadGrid = false;
            this.loadData();
        } else {
            this.setupGrid();
        }
    }

    setupGrid() {
        this.domain.dataGrid = this.dataGrid;
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        );
        this.loadGridData();
    }

    loadData() {
        let params : BaseRequestDTO = {
            businessUnit: this.userData.businessUnit,
            queryLbu:     this.showChildBUCheckBox()
        };
        this.chLetterTypeListService.getChLetterTypeList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let modifiedData = data.chLetterTypeList.map(row => {
                    return this.convertStringToBoolean(row);
                });
                this.domain.originalGridData = modifiedData;
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = null;
                this.domain.gridSettings = {};
                this.setupGrid();
            }
        });
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
    }

    loadGridData() {
        if (this.domain.originalGridData) {
            this.gridData = this.domain.originalGridData;
        } else {
            this.gridData = [];
        }
        this.domain.loadIntroductionMemo = true;
        this.domain.loadClosingMemo = true;
        this.gridConfig = this.getListGridConfig();
    }

     getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.chLetterTypeListService.getListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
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
                if (this.domain.currentSelectedRecord) {
                    this.domain.modifiedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                }
            }
            e.component.endUpdate();
            this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };
        
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToTab('general');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.data);
                this.domain.modifiedRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                this.domain.loadIntroductionMemo = true;
                this.domain.loadClosingMemo = true;
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}// Missing CommonModule export
