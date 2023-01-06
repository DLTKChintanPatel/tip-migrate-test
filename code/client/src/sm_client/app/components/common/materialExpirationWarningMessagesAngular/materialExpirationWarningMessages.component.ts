'use strict';
import $log from 'hlog';
import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from "@angular/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { makeModalResizableAndDraggable, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { TipGridColumn, TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";

@Component({
    selector: 'tip-material-expiration-warning-messages',
    templateUrl: './materialExpirationWarningMessages.html'
})
export class MaterialExpirationWarningMessagesComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @Output() onOverrideClicked = new EventEmitter<any>();
    @Output() onCancelClicked = new EventEmitter<any[]>();
    name: string;
    dataService: DataService;
    materialExpirationWarningMessagesListGridContainer: string;
    userData: any;
    vari: any;
    thisScope: MaterialExpirationWarningMessagesComponent;
    materialExpirationWarningMessagesListGridConfig: TipGridConfig<any>;
    materialExpirationWarningMessagesListGridData: any[];
    expirationWarningMessage: string;

    @ViewChild('materialExpirationWarningMessagesId') materialExpirationWarningMessagesId: ElementRef; 
    @ViewChild(GridComponent) materialExpirationWarningMessageGridComponent: GridComponent;
    constructor(private tipSharedService: TipSharedService) {}
    
    ngOnInit(): void {
        this.thisScope = this;
        this.name = 'materialExpirationWarningMessages';
        this.dataService = this.tipSharedService.dataService;
        this.materialExpirationWarningMessagesListGridContainer = 'materialExpirationWarningMessagesListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }

    ngAfterViewInit(): void {
        this.initialize();
    }

    initialize() {
        makeModalResizableAndDraggable(this.materialExpirationWarningMessagesId.nativeElement);
        this.materialExpirationWarningMessagesListGridConfig = this.getMaterialExpirationWarningMessagesListGridConfig();
        this.materialExpirationWarningMessagesListGridData = [];
    }

    getMaterialExpirationWarningMessagesListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.materialExpirationWarningMessagesListGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.getMaterialExpirationWarningMessagesListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = e.component;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    getMaterialExpirationWarningMessagesListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                'alignment': 'center',
                'dataField': 'inventoryItemNumber',
                'caption':   lang.INVENTORY_ITEM_NUMBER,
            },
            {
                'alignment': 'center',
                'dataField': 'partNumber',
                'caption':   lang.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "caption":   lang.SHELF_LIFE_EXPIRATION_DATE,
                "format":    'MM/dd/yyyy',
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeWipExpirationDate',
                "caption":   lang.SHELF_LIFE_WIP_EXPIRATION_DATE,
                "format":    'MM/dd/yyyy hh:mm',
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomExpiration',
                "caption":   lang.REMAINING_ROOM_EXPIRATION
            }
        ];

        return columns;
    }
    
    overrideClicked() {
        this.onOverrideClicked.emit();
        // parentScope.openMaterialExpirSupervisorOverrideModal();
    }

    cancelClicked() {
        this.onCancelClicked.emit();
        // parentScope.cancelClickedFromWarnModal();
    }

    openMaterialExpirationWarningMessages(warningMessage: string, selectedRecs) {
        showModal(this.materialExpirationWarningMessagesId.nativeElement);
        this.expirationWarningMessage = warningMessage;
        this.materialExpirationWarningMessagesListGridData = selectedRecs == null ? [] : selectedRecs;
        this.initialize();
    }
}