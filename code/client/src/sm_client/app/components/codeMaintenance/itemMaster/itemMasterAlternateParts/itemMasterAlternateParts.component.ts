import {AfterViewInit, Component, OnDestroy, OnInit, viewChild, signal, ChangeDetectionStrategy} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ItemMasterDomain} from '../itemMaster.domain';
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import {ItemMasterAlternatePartsService} from "./itemMasterAlternateParts.service";
import {GetAlternatePartListRequestDTO} from "src/sm_client/app/common/dataservice/dto/getAlternatePartListRequestDTO.model";
import {GAltItem} from "src/sm_client/app/common/dataservice/domain/gAltItem.model";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import * as lodash from 'lodash';
import {
    GetItemMasterQueryResponseObject
} from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';

@Component({
    selector: 'item-master-alternate-parts',
    templateUrl: './itemMasterAlternateParts.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemMasterAlternateParts extends ItemMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ItemMasterDomain;
    itemMasterAlternatePartsService: ItemMasterAlternatePartsService;

    alternatePartsListGridContainer: string;
    alternatePartsListGenericName: string;
    gridHelper: GridHelper;

    // Signal properties
    alternatePartsListGridConfig = signal<TipGridConfig<GAltItem> | null>(null);
    alternatePartsList = signal<GAltItem[]>([]);
    itemMasterRecord: GetItemMasterQueryResponseObject;

    isDataModified: boolean;
    dataLoading: boolean;
    isScreenReadOnly: boolean;
    alternatePartGridSetting: any;

    alternatePartsDataGrid = viewChild.required<GridComponent>(GridComponent);

    constructor(itemMasterAlternatePartsService: ItemMasterAlternatePartsService, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService, router: Router) {
        super("itemMasterAlternateParts", itemMasterDomain, tipSharedService, router);
        this.itemMasterAlternatePartsService = itemMasterAlternatePartsService;
        this.domain = itemMasterDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.alternatePartsListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ALTERNATE_PARTS_LIST_GRID_CONTAINER;
        this.alternatePartsListGenericName = GRID_CONTAINERS_GENERIC_NAMES.ALTERNATE_PARTS_LIST_GENERIC_NAME;
        this.alternatePartsList.set([]);

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });
        this.subscribeToEventQueueService(this.domain, "LOAD_ITEM_MASTER_HOLD_DATA", () => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });
        this.loadDataOnScreen();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setupGrid();
    }

    setupGrid(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.alternatePartsListGridContainer, this.alternatePartsListGenericName, this.alternatePartsDataGrid().getGridInstance());
        this.alternatePartsListGridConfig.set(this.listGetGridConfig());
    }

    loadDataOnScreen(): void {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.domain.modifiedItemMasterRecord ? lodash.cloneDeep(this.domain.modifiedItemMasterRecord) : lodash.cloneDeep(this.domain.getCurrentSelectedRecord());
        if (!isObjectNullOrEmpty(this.itemMasterRecord)) {
            this.loadAlternatePartsData();
        }
        this.manageScreenAccess();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    loadAlternatePartsData(): void {
        let params: GetAlternatePartListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "partNumber": this.itemMasterRecord.partNumber
        };
        this.itemMasterAlternatePartsService.getAlternatePartListForItemMaster(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.alternatePartsList.set(data.gAltnatePartList ? data.gAltnatePartList : []);
            }
        });
    }

    listGetGridConfig(): TipGridConfig<GAltItem> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.alternatePartsListGridContainer)
        gridConfig.columns = this.itemMasterAlternatePartsService.getAlternatePartsListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.paging = {
            "pageSize": 10
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.alternatePartsDataGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.getAlternatePartGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getAlternatePartGridSetting() {
        return this.alternatePartGridSetting;
    }

    manageScreenAccess(): void {
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = !this.domain.modifiedItemMasterRecord;
        if (this.domain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.domain.deleteDisable = true;
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            }
        } else if (this.domain.modifiedItemMasterRecord) {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    dataChanged(): void {
        if (!this.dataLoading && !this.isScreenReadOnly) {
            this.isDataModified = true;
            this.domain.recordChanged();
        }
    }

    cleanup(eventType, transitionInfo?): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.isDataModified || this.domain.modifiedItemMasterRecord) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
