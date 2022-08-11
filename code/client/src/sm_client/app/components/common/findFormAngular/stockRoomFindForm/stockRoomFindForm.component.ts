import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipInfoDrilldownComponent } from '../../tipInfoDrilldown/tipInfoDrilldown.component';
import { GtStockRoomResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomResponseDTO.model';

@Component({
  selector: 'tip-stock-room-find-form',
  templateUrl: './stockRoomFindForm.html'
})

export class StockRoomFindFormComponent implements OnInit {
	@Input() lang: any;
    @Input() currentBusinessUnitOnly: boolean;
    @Output() onOkClicked= new EventEmitter<StockRoomFindFormEvent[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GtStockRoomResponseDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'stockRoomFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   this.lang.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoomDesc',
                "caption":   this.lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    queryFindFormData() {
        // Add query method here
        this.gridInfo.gridData = [];

        let params = {
            "stockRoom":     this.findFormData.stockRoom,
            "stockRoomDesc": this.findFormData.stockRoomDesc,
            "businessUnit":  this.userData.businessUnit,
            "currentBUOnly": this.currentBusinessUnitOnly,
        };
        this.angularDataService.listStockRoom(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.gtStockRoomList;
                this.findFormComponent.navigateToListTab();

            }
        });
    }

    clickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean, currentBusinessUnitOnly?: boolean) {
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
        this.currentBusinessUnitOnly = currentBusinessUnitOnly ? currentBusinessUnitOnly : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    stockRoom?: string;
    supervisor?: string;
    stockRoomDesc?: string;
}

export type StockRoomFindFormEvent = GtStockRoomResponseDTO[];