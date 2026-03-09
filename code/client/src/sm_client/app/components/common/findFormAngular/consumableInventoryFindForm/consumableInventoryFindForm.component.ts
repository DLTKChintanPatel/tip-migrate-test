import { Component, EventEmitter, Input, OnInit, Output, ViewChild, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { GtInventoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtInventoryListRequestDTO.model";
import { GtInventory } from "src/sm_client/app/common/dataservice/domain/gtInventory.model";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
  selector: 'tip-consumable-inventory-find-form',
  templateUrl: './consumableInventoryFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class ConsumableInventoryFindFormComponent implements OnInit {
	lang = input<any>();
	@Input() qtyOnHand?: boolean;
    @Output() onOkClicked= new EventEmitter<GtInventory[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    qtyOnHandGreaterThanZero: boolean;
    consumableInventoryMRUList: string[];
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo();
        this.consumableInventoryMRUList = this.angularDataService.getMRUList("consumableInventoryMRU");
        this.qtyOnHandGreaterThanZero = this.qtyOnHand ? this.qtyOnHand : false;
    }

    prepareGridInfo() {
		let gridContainer = 'consumableInventoryFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'itemNumber',
                "caption":   this.lang()?.CONSUMABLE_ITEM
            },
            {
                "alignment": 'center',
                "dataField": 'itemDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   this.lang()?.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'reorder',
                "caption":   this.lang()?.REORDER_POINT
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOnHand',
                "caption":   this.lang()?.QUANTITY_ON_HAND
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   this.lang()?.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'lastActivity',
                "format":    'MM/dd/yyyy',
                "caption":   this.lang()?.DATE_LAST_ACTIVE
            }
        ];

        return columns;
    }
    queryFindFormData() {
        this.gridInfo.gridData = [];
        if (this.findFormData.itemNumber) {
            this.angularDataService.addMRUEntry("consumableInventoryMRU", this.findFormData.itemNumber);
        }
        let params : GtInventoryListRequestDTO = {
            ...this.findFormData,
            "rStatus":                  "A",
            "qtyOnHandGreaterThanZero": this.qtyOnHandGreaterThanZero,
            "businessUnit":             this.userData.businessUnit
        };

        this.angularDataService.getConsumableInventoryList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.consumableInventoryList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    clickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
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
    itemNumber?: string;
    itemDesc?: string;
    location?: string;
    reorder?: number;
    qtyOnHand?: number;
    unitOfMeasure?: string;
    lastActivity?: Date;
}// Missing CommonModule export
