import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormWarehouseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormWarehouseRequestDTO.model';
import { triStateCheckBoxToggled } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GWarehouse } from 'src/sm_client/app/common/dataservice/domain/gWarehouse.model';

@Component({
  selector: 'tip-warehouse-find-form',
  templateUrl: './warehouseFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FormsModule,
        DxCheckBoxModule,
        FindFormButtonRowComponent
    ]
})

export class WarehouseFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<WarehouseFindFormEvent>();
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
		let gridContainer = 'warehouseFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.warehouseGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'warehouse',
                caption:   this.lang()?.WAREHOUSE,
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption:   this.lang()?.LOCATION,
            },
            {
                alignment: 'center',
                dataField: 'country',
                caption:   this.lang()?.COUNTRY,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    findWarehouse() {
        // Add query method here

        this.gridInfo.gridData = [];
        let params : FindFormWarehouseRequestDTO = {
            warehouse:    this.findFormData.warehouse,
            location:     this.findFormData.location,
            country:      this.findFormData.country,
            reqBaanAutomation: this.findFormData.reqBaanAutomation === true ? 'T' : this.findFormData.reqBaanAutomation === false ? 'F' : undefined,
            autoCompleteReceiver: this.findFormData.autoCompleteReceiver === true ? 'T' : this.findFormData.autoCompleteReceiver === false ? 'F' : undefined,
            businessUnit: this.userData.businessUnit
        };

        this.angularDataService.findWarehouseListFindForm(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.warehouseList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    warehouseGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    warehouseGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.clearFields();
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
        console.log('here');
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    warehouse?: string;
    location?: string;
    country?: string;
    reqBaanAutomation?: boolean;
    autoCompleteReceiver?: boolean;
}

export type WarehouseFindFormEvent = GWarehouse[]// Missing CommonModule export
