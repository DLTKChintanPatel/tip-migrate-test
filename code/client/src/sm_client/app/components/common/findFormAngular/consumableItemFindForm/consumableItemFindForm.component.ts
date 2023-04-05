import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { TipGridColumn} from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { GtConsumablesListRequestDTO } from "../../../../common/dataservice/dto/gtConsumablesListRequestDTO.model";
import { GtConsumables } from "../../../../common/dataservice/domain/gtConsumables.model";

@Component({
  selector: 'tip-consumable-item-find-form',
  templateUrl: './consumableItemFindForm.html'
})

export class ConsumableItemFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<GtConsumables[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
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
		let gridContainer = 'consumableItemFindFormGridContainer';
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
                "caption":   this.lang.CONSUMABLE_ITEM
            },
            {
                "alignment": 'center',
                "dataField": 'itemDesc',
                "caption":   this.lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   this.lang.CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   this.lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'cost',
                "caption":   this.lang.COST
            }
        ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];
        let params : GtConsumablesListRequestDTO = {
            ...this.findFormData,
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };

        this.angularDataService.getConsumableItemList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.consumableItemList;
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

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    itemNumber?: string;
    itemDesc?: string;
    category?: string;
    manufacturer?: string;
}