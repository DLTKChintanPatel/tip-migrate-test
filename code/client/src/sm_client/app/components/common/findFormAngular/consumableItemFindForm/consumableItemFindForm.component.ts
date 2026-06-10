import { Component, EventEmitter, OnInit, Output, ViewChild, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { GtConsumablesListRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtConsumablesListRequestDTO.model";
import { GtConsumables } from "src/sm_client/app/common/dataservice/domain/gtConsumables.model";

@Component({
  selector: 'tip-consumable-item-find-form',
  templateUrl: './consumableItemFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class ConsumableItemFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<GtConsumables[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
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
                "caption":   this.lang()?.CONSUMABLE_ITEM
            },
            {
                "alignment": 'center',
                "dataField": 'itemDesc',
                "caption":   this.lang()?.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   this.lang()?.CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   this.lang()?.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'cost',
                "caption":   this.lang()?.COST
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
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.consumableItemList;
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
    category?: string;
    manufacturer?: string;
}// Missing CommonModule export
