import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';
import { GtLocationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model';

@Component({
  selector: 'tip-stock-room-loc-find-form',
  templateUrl: './stockRoomLocFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent
    ]
})

export class StockRoomLocFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<StockRoomLocFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GtLocationResponseDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'stockRoomLocFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickStockRoomLocationOkFunction.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   this.lang()?.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'locationDesc',
                "caption":   this.lang()?.DESCRIPTION
            }
    ];

        return columns;
    }

    findStockRoomLocationCodes() {
        this.gridInfo.gridData = [];
        let params : GtLocationRequestDTO = {
            location:     this.findFormData.location,
            locationDesc: this.findFormData.locationDesc,
            gtype:        this.userData.gtData.gtype,
            stockRoom:    this.userData.gtData.stockRoom,
            businessUnit: this.userData.businessUnit,
            rstatus:      "A"
        };

        this.angularDataService.listStockRoomLocation(params).subscribe(data => {
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data?.gtLocationList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    clickStockRoomLocationOkFunction() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    stockRoomLocationGridClickCancel() {
        this.findFormComponent.hideFindForm();
        this.clearFields();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    location?: string;
    locationDesc?: string;
}

export type StockRoomLocFindFormEvent = GtLocationResponseDTO[];
