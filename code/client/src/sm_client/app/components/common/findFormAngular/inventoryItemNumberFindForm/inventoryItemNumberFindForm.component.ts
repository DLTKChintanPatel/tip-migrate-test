import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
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
import { PartNumberFindFormComponent } from "../partNumberFindForm/partNumberFindForm.component";
import { PoNumberFindFormComponent } from "../poNumberFindForm/poNumberFindForm.component";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "../workOrderFindForm/workOrderFindForm.component";
import { ReceiverFindFormComponent, ReceiverFindFormEvent } from "../receiverFindForm/receiverFindForm.component";
import { TCMInventoryFindFormQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryFindFormQueryRequestDTO.model";
import { TcmInventoryStatusByStatusTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryStatusByStatusTypeRequestDTO.model";
import { TCMInventoryListFindFormRecordDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryListFindFormRecordDTO.model';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from '../assetNumberFindForm/assetNumberFindForm.component';
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import * as lodash from 'lodash';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
  selector: 'tip-inventory-item-number-find-form',
  templateUrl: './inventoryItemNumberFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FindFormButtonRowComponent,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        PartNumberFindFormComponent,
        PoNumberFindFormComponent,
        WorkOrderFindFormComponent,
        ReceiverFindFormComponent,
        AssetNumberFindFormComponent
    ]
})

export class InventoryItemNumberFindFormComponent implements OnInit {
	lang = input<any>();
	@Input() forcedPartNumber: string;
    @Input() statusType: string;
    @Output() onOkClicked= new EventEmitter<InventoryItemNumberFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<TCMInventoryListFindFormRecordDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
    @ViewChild(PoNumberFindFormComponent) poNumberFindFormComponent : PoNumberFindFormComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent : WorkOrderFindFormComponent;
    @ViewChild(ReceiverFindFormComponent) receiverFindFormComponent : ReceiverFindFormComponent;

    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    inventoryStatusList: string[];
    findFormQueryInventoryActiveStatus: string;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.forcedPartNumber = this.forcedPartNumber ? this.forcedPartNumber : null;
        if (this.forcedPartNumber) {
            this.findFormData.partNumber = this.forcedPartNumber;
        }
        this.prepareGridInfo();
    }

    prepareGridInfo() {
		let gridContainer = 'inventoryItemNumberFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getInventoryStatus() {
        let params : TcmInventoryStatusByStatusTypeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "statusType":   this.statusType
        };
        this.angularDataService.getInventoryStatusByStatusType(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK)
                } else {
                    let inventoryStatusList = data.inventoryStatusList ? data.inventoryStatusList : [];
                    this.inventoryStatusList = inventoryStatusList.map(row => row.title).sort();
                }
            });
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   this.lang()?.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   this.lang()?.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'container',
                "caption":   this.lang()?.CONTAINER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   this.lang()?.STORAGE_LOCATION_ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   this.lang()?.INVENTORY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   this.lang()?.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateOfInventory',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_OF_INVENTORY
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   this.lang()?.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   this.lang()?.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   this.lang()?.PART_NUMBER
            }
    ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];
        if(this.findFormGridComponent.getGridInstance() && this.multiSelect) {
            this.findFormGridComponent.getGridInstance().deselectAll();
        }
        if ( this.findFormData.workOrder ) {
            this.angularDataService.addMRUEntry( "workOrderMRU", this.findFormData.workOrder );
        }
        if ( this.findFormData.partNumber ) {
            this.angularDataService.addMRUEntry( "partNumberMRU", this.findFormData.partNumber );
        }

        let inventoryRStatus = this.findFormQueryInventoryActiveStatus; // Added for TWJ-8624. Requirment was to show only active inventory item number when making query from screenNameForActiveRecord's screen

        let params : TCMInventoryFindFormQueryRequestDTO = {
            "inventoryItemNumber": this.findFormData.inventoryItemNumber,
            "lotCode":             this.findFormData.lotCode,
            "container":           this.findFormData.container,
            "toolNum":             this.findFormData.toolNum,
            "inventoryStatus":     this.findFormData.inventoryStatus,
            "poNumber":            this.findFormData.poNumber,
            "dateOfInventory":     this.findFormData.dateOfInventory,
            "workOrder":           this.findFormData.workOrder,
            "receiverNumber":      this.findFormData.receiverNumber,
            "partNumber":          this.findFormData.partNumber,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap,
            "rStatus":             inventoryRStatus,
            "statusType":          this.statusType
        };
        this.angularDataService.findInventoryItemNumberList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK)
            } else {
                this.gridInfo.gridData = data.inventoryList;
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
        this.onCancelClicked.emit();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(findFormQueryInventoryActiveStatus?: string, multiSelect?: boolean ) {
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.findFormQueryInventoryActiveStatus = findFormQueryInventoryActiveStatus;
        this.getInventoryStatus();
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    openPoNumberFindForm() {
        this.poNumberFindFormComponent.showFindForm();
    }

    openReceiverFindForm () {
        this.receiverFindFormComponent.showFindForm();
    }

    openWorkOrderFindForm () {
        this.workOrderFindFormComponent.showFindForm();
    }

    openAssetNumberFindForm() {
        this.assetNumberFindFormComponent.showFindForm(false, null);
    }

    openPartNumberFindForm() {
        this.partNumberFindFormComponent.showFindForm();
    }

    poNumberFindFormGridClickOK(data) {
        this.findFormData.poNumber = data[0].poNumber;
    }

    receiverFindFormGridClickOK(selectedRows: ReceiverFindFormEvent): void {
        if (lodash.size(selectedRows) > 0) {
            this.findFormData.receiverNumber = selectedRows[0].receiverNum;
        }
    }

    workOrderFindFormGridClickOK (selectedRow: WorkOrderFindFormEvent) {
        this.findFormData.workOrder = selectedRow.workOrder;
    }

    assetNumberFindFormGridClickOK(data: AssetNumberFindFormResponseType) {
        this.findFormData.toolNum = data.selectedRows[0].toolNum;
    }

    partNumberFindFormGridClickOK(selectedRows) {
	    this.findFormData.partNumber = selectedRows[0].partNumber;
    }

    lotCodeDisabled() {
        return !isNullOrEmptyString(this.forcedPartNumber);
    }

}

type FindFormDataType = {
    inventoryItemNumber?: string;
    lotCode?: string;
    toolNum?: string;
    inventoryStatus?: string;
    poNumber?: string;
    container?: string;
    dateOfInventory?: string;
    workOrder?: string;
    receiverNumber?: string;
    partNumber?: string;
}

export type InventoryItemNumberFindFormEvent = TCMInventoryListFindFormRecordDTO[];// Missing CommonModule export
