import { Component, EventEmitter, OnInit, Output, ViewChild, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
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
import { GRepairOrders } from "src/sm_client/app/common/dataservice/domain/gRepairOrders.model";
import { FindFormRepairOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormRepairOrderRequestDTO.model";
import {dateToFrmtDate} from "../../../../utils/dateUtils";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
  selector: 'tip-repair-order-find-form',
  templateUrl: './repairOrderFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        TipDateFieldModule,        
        FindFormButtonRowComponent,        
        FormsModule
    ]
})

export class RepairOrderFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<GRepairOrders[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    partNumberMRUValues: string[];
    customerNumberMRUValues: string[];
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
    }

    prepareGridInfo() {
		let gridContainer = 'repairOrderFindFormGridContainer';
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
                "dataField": 'repairNumber',
                "caption":   this.lang()?.REPAIR_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   this.lang()?.PART_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   this.lang()?.PART_REVISION,
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   this.lang()?.SERIAL_NUMBERS,
            },
            {
                "alignment": 'center',
                "dataField": 'problemDescription',
                "caption":   this.lang()?.PROBLEM_DESC,
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   this.lang()?.LAST_OPERATION,
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   this.lang()?.CUSTOMER_NUM,
            },
            {
                "alignment": 'center',
                "dataField": 'serviceRequestNumber',
                "caption":   this.lang()?.SERVICE_REQ_NUM,
            },
            {
                "alignment": 'center',
                "dataField": 'requestType',
                "caption":   this.lang()?.REQUEST_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'dateCreated',
                "caption":   this.lang()?.DATE_CREATED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateClosed',
                "caption":   this.lang()?.DATE_CLOSED,
            },
            {
                "alignment": 'center',
                "dataField": 'resolveByDate',
                "caption":   this.lang()?.RESOLVE_BY_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'promiseDate',
                "caption":   this.lang()?.PROMISE_DATE,
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   this.lang()?.UNIT_OF_MESURE,
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   this.lang()?.QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyReceived',
                "caption":   this.lang()?.QTY_RECEIVED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyShipped',
                "caption":   this.lang()?.QTY_SHIPPED,
            },
            {
                "alignment": 'center',
                "dataField": 'qtyInWip',
                "caption":   this.lang()?.QTY_IN_WIP,
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   this.lang()?.DATE_MODIFIED,
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   this.lang()?.WHO_MODIFIED,
            }
    ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];
        if (this.findFormData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.findFormData.partNumber);
        }
        if (this.findFormData.customerNumber) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.findFormData.customerNumber);
        }

        let params : FindFormRepairOrderRequestDTO = {
            "repairNumber":         this.findFormData.repairNumber,
            "partNumber":           this.findFormData.partNumber,
            "partRevision":         this.findFormData.partRevision,
            "serialNumber":         this.findFormData.serialNumber,
            "problemDescription":   this.findFormData.problemDescription,
            "customerNumber":       this.findFormData.customerNumber,
            "serviceRequestNumber": this.findFormData.serviceRequestNumber,
            "requestType":          this.findFormData.requestType,
            "dateCreated":          dateToFrmtDate(this.findFormData.dateCreated),
            "dateClosed":           dateToFrmtDate(this.findFormData.dateClosed),
            "resolveByDate":        dateToFrmtDate(this.findFormData.resolveByDate),
            "promiseDate":          dateToFrmtDate(this.findFormData.promiseDate),
            "unitOfMeasure":        this.findFormData.unitOfMeasure,
            "quantity":             this.findFormData.quantity,
            "qtyReceived":          this.findFormData.qtyReceived,
            "qtyShipped":           this.findFormData.qtyShipped,
            "qtyInWip":             this.findFormData.qtyInWip,
            "businessUnit":         this.userData.businessUnit
        };
        this.angularDataService.findRepairOrderList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.repairOrderList;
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
    repairNumber?: string;
    partNumber?: string;
    partRevision?: string;
    serialNumber?: string;
    problemDescription?: string;
    customerNumber?: string;
    serviceRequestNumber?: string;
    requestType?: string;
    dateCreated?: Date;
    dateClosed?: Date;
    resolveByDate?: Date;
    promiseDate?: Date;
    unitOfMeasure?: string;
    quantity?: number;
    qtyReceived?: number;
    qtyShipped?: number;
    qtyInWip?: number;
}// Missing CommonModule export
