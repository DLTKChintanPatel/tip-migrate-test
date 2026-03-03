'use strict';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AcGtAccess } from 'src/sm_client/app/common/dataservice/domain/acGtAccess.model';
import { makeModalResizableAndDraggable } from '../../../../utils/htmlComponentUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'asset-type-stock-room-select',
    templateUrl: './assetTypeStockRoomSelect.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent
    ]
})

export class AssetTypeStockRoomSelectComponent implements OnInit {
    @Input() lang: any;
    @Output() onOkClicked = new EventEmitter<{ gtStockRoom: any, gtStockRoomList: AcGtAccess[], noSelect: boolean }>();
    @ViewChild(FindFormComponent) findFormComponent: FindFormComponent;
    @ViewChild('assetTypeStockRoomSelect', { static: false }) assetTypeStockRoomSelect: ElementRef;
    @ViewChild(FindFormGridComponent) findFormGridComponent: FindFormGridComponent;
    multiSelect: boolean = false;
    angularDataService: AngularDataService;
    userData: any;
    vari: any[];
    navigationService: NavigationService;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<AcGtAccess> = {};
    gtStockRoomListWithDups: any[];
    stockRoomMap: {};
    selectedRow: any;
    isOKDisabled: boolean;
    router: Router;

    constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, router: Router) {
        this.selectedRow = {};
        this.angularDataService = angularDataService;
        this.navigationService = navigationService;
        this.router = router;
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridInfo.gridData = [];
    }

    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
    }

    ngAfterViewInit(): void {
        makeModalResizableAndDraggable(this.assetTypeStockRoomSelect.nativeElement);
        this.prepareGridInfo();
    }

    prepareGridInfo() {
		let gridContainer = 'assetTypeStockRoomListGridContainer';
        this.gridInfo = {
            "gridContainer": gridContainer,
            "gridConfig": new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(),
                this.multiSelect, this.assetTypeStockRoomSelectGridClickOK.bind(this), this.changeSelectedRow.bind(this)),
            "gridData": []
        }
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption": this.lang.GT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'gtTypeDesc',
                "caption": this.lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption": this.lang.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoomDesc',
                "caption": this.lang.DESCRIPTION
            }
    ];

        return columns;
    }

    changeSelectedRow(rowData) {
        this.selectedRow = rowData;
    }

    loadAssetTypeStockRooms(noSelect) {
        this.userData = this.angularDataService.getUser().getUserData();
        this.gtStockRoomListWithDups = [];
        this.gridInfo.gridData = [];
        let gtStockRoomList: any = [];
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        return this.angularDataService.getToolTypeToStockRoom(request).subscribe(data => {
            if (data?.message) {
                this.router.navigate(['error'], { queryParams: { "data": data.message } });
            } else {
                this.gtStockRoomListWithDups = data?.gtAccess; // list of AcGtAccess records
                this.stockRoomMap = {};
                for (let i = 0; i < this.gtStockRoomListWithDups.length; i++) {
                    let key = this.gtStockRoomListWithDups[i].gtype + this.gtStockRoomListWithDups[i].stockRoom;
                    if (!this.stockRoomMap[key]) {
                        this.stockRoomMap[key] = [];
                        gtStockRoomList.push(this.gtStockRoomListWithDups[i]);
                        this.stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
                    } else {
                        this.stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
                    }
                }
                for (let i = 0; i < gtStockRoomList.length; i++) {
                    let groupKey = gtStockRoomList[i].gtype + gtStockRoomList[i].stockRoom;
                    gtStockRoomList[i].gtsnGroup = this.stockRoomMap[groupKey];
                }
                this.gridInfo.gridData = gtStockRoomList;
                if (this.gridInfo?.gridData?.length == 0) {
                    ($(this.assetTypeStockRoomSelect.nativeElement) as any).modal('hide');
                    this.onOkClicked.emit({ gtStockRoom: null, gtStockRoomList: this.gridInfo.gridData, noSelect: noSelect });
                } else if (this.gridInfo?.gridData?.length == 1) {
                    ($(this.assetTypeStockRoomSelect.nativeElement) as any).modal('hide');
                    this.onOkClicked.emit({ gtStockRoom: this.gridInfo.gridData[0], gtStockRoomList: this.gridInfo.gridData, noSelect: noSelect });
                } else if (!noSelect) {
                    setTimeout(() => {
                        let dataGrid = this.findFormGridComponent.getGridInstance();
                        dataGrid.refresh();
                        this.selectedRow = null;
                        if (this.gridInfo.gridData && this.gridInfo.gridData.length > 0) {
                            for (let gtStockRoom of this.gridInfo.gridData) {
                                if (gtStockRoom.gtype == this.userData.gtData.gtype && gtStockRoom.stockRoom == this.userData.gtData.stockRoom) {
                                    // PERFORMANCE FIX: Set selectedRow directly instead of using nested setTimeout
                                    // This prevents the race condition where line 149 checked selectedRow before the setTimeout executed
                                    this.selectedRow = gtStockRoom;
                                    break;
                                }
                            }
                        }

                        // PERFORMANCE FIX: If no matching row found, pre-select first row for UX, but don't emit yet
                        // Let the user interact with the modal and emit only when they click OK or double-click a row
                        if (this.selectedRow == null && this.gridInfo.gridData) {
                            this.selectedRow = this.gridInfo.gridData[0];
                            // REMOVED: this.onOkClicked.emit() - this was causing duplicate server calls
                            // The emit will happen when user clicks OK (line 176) or double-clicks a row (gridConfig)
                        }
                        dataGrid.selectRows(this.selectedRow, false);
                        this.isOKDisabled = false;
                    }, 0);
                } else {
                    if (this.userData.gtData && this.gridInfo.gridData) {
                        for (let gtStockRoom of this.gridInfo.gridData) {
                            if (gtStockRoom.gtype == this.userData.gtData.gtype && gtStockRoom.stockRoom == this.userData.gtData.stockRoom) {
                                this.onOkClicked.emit({ gtStockRoom: gtStockRoom, gtStockRoomList: this.gridInfo.gridData, noSelect: noSelect });
                                return;
                            }
                        }
                    }
                    this.onOkClicked.emit({ gtStockRoom: null, gtStockRoomList: this.gridInfo.gridData, noSelect: noSelect });
                }
            }
        });
    }

    async assetTypeStockRoomSelectGridClickOK() {
        this.findFormComponent.hideFindForm();
        if (this.gridInfo.gridData) {
            let dataGrid = this.findFormGridComponent.getGridInstance();
            let selectedRow = await dataGrid.getSelectedRowsData() ? dataGrid.getSelectedRowsData()[0] : null;
            this.onOkClicked.emit({ gtStockRoom: selectedRow, gtStockRoomList: this.gridInfo.gridData, noSelect: false });
        }
    }

    openAssetTypeStockRoomSelect(noSelect?: boolean) {
        if (!noSelect) {
            this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        }
        this.loadAssetTypeStockRooms(noSelect);
    }

    assetTypeStockRoomGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }
}// Missing CommonModule export
