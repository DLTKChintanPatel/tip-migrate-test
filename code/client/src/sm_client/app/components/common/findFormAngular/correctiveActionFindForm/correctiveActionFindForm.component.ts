import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { PartNumberFindFormComponent } from '../partNumberFindForm/partNumberFindForm.component';
import { ReceiverFindFormComponent } from '../receiverFindForm/receiverFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from '../workOrderFindForm/workOrderFindForm.component';
import { SupplierFindFormComponent } from '../supplierFindForm/supplierFindForm.component';
import { CommodityFindFormComponent } from '../commodityFindForm/commodityFindForm.component';
import { FactoryFindFormComponent } from '../factoryFindForm/factoryFindForm.component'; //
import { LocationFindFormComponent } from '../locationFindForm/locationFindForm.component';
import { CustomerFindFormComponent } from '../customerFindForm/customerFindForm.component';
import { ProjectFindFormComponent } from '../projectFindForm/projectFindForm.component';
import { ProgramFindFormComponent } from '../programFindForm/programFindForm.component';
import { PartCriticalityFindFormComponent } from '../partCriticalityFindForm/partCriticalityFindForm.component';
import { ProductGroupFindFormComponent } from '../productGroupFindForm/productGroupFindForm.component';
import { FindFormCorrectiveActionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormCorrectiveActionRequestDTO.model';
import { Correct } from 'src/sm_client/app/common/dataservice/domain/correct.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
  selector: 'tip-corrective-action-find-form',
  templateUrl: './correctiveActionFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FindFormButtonRowComponent,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        PartNumberFindFormComponent,
        ReceiverFindFormComponent,
        WorkOrderFindFormComponent,
        SupplierFindFormComponent,
        CommodityFindFormComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
        CustomerFindFormComponent,
        ProjectFindFormComponent,
        ProgramFindFormComponent,
        PartCriticalityFindFormComponent,
        ProductGroupFindFormComponent
    ]
})

export class CorrectiveActionFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<CorrectiveActionFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<Correct> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    @ViewChild(PartNumberFindFormComponent) partNumberFindForm : PartNumberFindFormComponent;
    @ViewChild(ReceiverFindFormComponent) receiverFindForm : ReceiverFindFormComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindForm : WorkOrderFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindForm : SupplierFindFormComponent;
    @ViewChild(CommodityFindFormComponent) commodityFindForm : CommodityFindFormComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindForm : FactoryFindFormComponent;
    @ViewChild(LocationFindFormComponent) locationFindForm : LocationFindFormComponent;
    @ViewChild(CustomerFindFormComponent) customerFindForm : CustomerFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindForm : ProjectFindFormComponent;
    @ViewChild(ProgramFindFormComponent) programFindForm : ProgramFindFormComponent;
    @ViewChild(PartCriticalityFindFormComponent) partCriticalityFindForm : PartCriticalityFindFormComponent;
    @ViewChild(ProductGroupFindFormComponent) productGroupFindForm : ProductGroupFindFormComponent;
    
    ncTypeToLimitTo?: any;
    moduleType?: string;
    caNumberMRUValues?: string[];
    partNumberMRUValues?: string[];
    receiverNumberMRUValues?: string[];
    workOrderMRUValues?: string[];
    supplierMRUValues?: string[];
    commodityCodeMRUValues?: string[];
    customerMRUValues?: string[];
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;

        this.moduleType = 'CA';
        this.caNumberMRUValues = this.angularDataService.getMRUList("caNumberMRU");
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.receiverNumberMRUValues = this.angularDataService.getMRUList("receiverNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.commodityCodeMRUValues = this.angularDataService.getMRUList("commodityCodeMRU");
        this.customerMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'correctiveActionFindFormGridContainer';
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
                alignment: 'center',
                dataField: 'canumber',
                caption:   this.lang()?.CA_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'caPn',
                caption:   this.lang()?.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'caRecNum',
                caption:   this.lang()?.RECEIVER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption:   this.lang()?.WORK_ORDER
            },
            {
                alignment: 'center',
                dataField: 'caSupplier',
                caption:   this.lang()?.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'caSummary',
                caption:   this.lang()?.SUMMARY
            },
            {
                alignment: 'center',
                dataField: 'caCommodity',
                caption:   this.lang()?.COMMODITY_CODE
            },
            {
                alignment: 'center',
                dataField: 'caFactoryCode',
                caption:   this.lang()?.FACTORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'caLocation',
                caption:   this.lang()?.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption:   this.lang()?.CUSTOMER
            },
            {
                alignment: 'center',
                dataField: 'caDateCreat',
                dataType:  'date',
                caption:   this.lang()?.DATE_CREATED
            },
            {
                alignment: 'center',
                dataField: 'processDateCls',
                dataType:  'date',
                caption:   this.lang()?.DATE_CLOSED
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType:  'date',
                caption:   this.lang()?.DATE_MODIFIED
            },
            {
                alignment: 'center',
                dataField: 'caProject',
                caption:   this.lang()?.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'caProgramcode',
                caption:   this.lang()?.PROGRAM_CODE,
            },
            {
                alignment: 'center',
                dataField: 'caPartCriticality',
                caption:   this.lang()?.PART_CRITICALITY_CODE
            },
            {
                alignment: 'center',
                dataField: 'productGroup',
                caption:   this.lang()?.PRODUCT_GROUP,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    queryFindFormData() {
        // Add query method here
        if (this.findFormData.caNumber) {
            this.angularDataService.addMRUEntry("caNumberMRU", this.findFormData.caNumber);
        }
        if (this.findFormData.partNumber) {
            this.angularDataService.addMRUEntry("partNumberMRU", this.findFormData.partNumber);
        }
        if (this.findFormData.receiverNumber) {
            this.angularDataService.addMRUEntry("receiverNumberMRU", this.findFormData.receiverNumber);
        }
        if (this.findFormData.workOrder) {
            this.angularDataService.addMRUEntry("workOrderMRU", this.findFormData.workOrder);
        }
        if (this.findFormData.supplier) {
            this.angularDataService.addMRUEntry("supplierMRU", this.findFormData.supplier);
        }
        if (this.findFormData.commodityCode) {
            this.angularDataService.addMRUEntry("commodityCodeMRU", this.findFormData.commodityCode);
        }
        if (this.findFormData.customer) {
            this.angularDataService.addMRUEntry("customerNumberMRU", this.findFormData.customer);
        }

        this.gridInfo.gridData = [];
        let params : FindFormCorrectiveActionRequestDTO = {
            caNumber:            this.findFormData.caNumber || undefined,
            partNumber:          this.findFormData.partNumber || undefined,
            receiverNumber:      this.findFormData.receiverNumber || undefined,
            workOrder:           this.findFormData.workOrder || undefined,
            supplier:            this.findFormData.supplier || undefined,
            commodityCode:       this.findFormData.commodityCode || undefined,
            factoryCode:         this.findFormData.factoryCode || undefined,
            locationCode:        this.findFormData.locationCode || undefined,
            customer:            this.findFormData.customer || undefined,
            dateCreated:         this.findFormData.dateCreated ? this.convertDate(this.findFormData.dateCreated) : undefined,
            dateClosed:          this.findFormData.dateClosed ? this.convertDate(this.findFormData.dateClosed) : undefined,
            dateModified:        this.findFormData.dateModified ? this.convertDate(this.findFormData.dateModified) : undefined,
            project:             this.findFormData.project || undefined,
            programCode:         this.findFormData.programCode || undefined,
            partCriticalityCode: this.findFormData.partCriticalityCode || undefined,
            productGroup:        this.findFormData.productGroup || undefined,
            businessUnit:        this.userData.businessUnit,
            ncTypeToLimitTo:     this.ncTypeToLimitTo
        };

        this.angularDataService.findCorrectiveAction(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.correctiveActionList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }
    
    convertDate(date) {
        return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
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

    childFindFormClickCancel(event?: any) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    openPartNumberFindForm() {
        this.findFormComponent.hideFindForm();
        this.partNumberFindForm.showFindForm(false);
    }
    openReceiverFindForm() {
        this.findFormComponent.hideFindForm();
        this.receiverFindForm.showFindForm();
    }
    openWorkOrderFindForm() {
        this.findFormComponent.hideFindForm();
        this.workOrderFindForm.showFindForm();
    }
    openSupplierFindForm() {
        this.findFormComponent.hideFindForm();
        this.supplierFindForm.showFindForm();
    }
    openCommodityFindForm() {
        this.findFormComponent.hideFindForm();
        this.commodityFindForm.showFindForm();
    }
    openFactoryFindForm() {
        this.findFormComponent.hideFindForm();
        this.factoryFindForm.showFindForm(this.moduleType);
    }
    openLocationFindForm() {
        this.findFormComponent.hideFindForm();
        this.locationFindForm.showFindForm({"moduleType": this.moduleType});
    }
    openCustomerFindForm() {
        this.findFormComponent.hideFindForm();
        this.customerFindForm.showFindForm(this.moduleType);
    }
    openProjectFindForm() {
        this.findFormComponent.hideFindForm();
        this.projectFindForm.showFindForm();
    }
    openProgramFindForm() {
        this.findFormComponent.hideFindForm();
        this.programFindForm.showFindForm();
    }
    openPartCriticalityFindForm() {
        this.findFormComponent.hideFindForm();
        this.partCriticalityFindForm.showFindForm();
    }
    openProductGroupFindForm() {
        this.findFormComponent.hideFindForm();
        this.productGroupFindForm.showFindForm();
    }
    partNumberFindFormClickOk(data) {
        this.findFormData.partNumber = data[0].partNumber;
        this.findFormData.partCriticalityCode = data[0].partCriticalityCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }
    receiverFindFormClickOk(data) {
        this.findFormData.receiverNumber = data[0].receiverNum;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }
    workOrderFindFormClickOk(data: WorkOrderFindFormEvent) {
        this.findFormData.workOrder = data.workOrder;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }
    supplierFindFormClickOk(data) {
        this.findFormData.supplier = data[0].supplierNumber;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }
    commodityFindFormClickOk(data) {
        this.findFormData.commodityCode = data[0].commRefNum;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }
    factoryFindFormClickOk(data) {
        this.findFormData.factoryCode = data[0].factoryCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }
    locationFindFormClickOk(data) {
        this.findFormData.locationCode = data[0].locateCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }
    customerFindFormClickOk(data) {
        this.findFormData.customer = data[0].customer;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }
    projectFindFormClickOk(data) {
        this.findFormData.project = data[0].project;
        this.findFormData.contract = data[0].contract;
        this.findFormData.priorityRating = data[0].priorityRating;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }
    programFindFormClickOk(data) {
        this.findFormData.programCode = data[0].programCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }
    partCriticalityClickOk(data) {
        this.findFormData.partCriticalityCode = data[0].partCriticalityCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }
    productGroupFindFormClickOk(data) {
        this.findFormData.productGroup = data[0].productGroup;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    showFindForm(type?: string, ncType?: string, multiSelect?: boolean) {
        this.clearFields();
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.ncTypeToLimitTo = ncType;
        this.moduleType = type;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

export type CorrectiveActionFindFormEvent = Correct[];

type FindFormDataType = {
    caNumber?: string;
    partNumber?: string;
    receiverNumber?: string;
    workOrder?: string;
    supplier?: string;
    commodityCode?: string;
    factoryCode?: string;
    locationCode?: string;
    customer?: string;
    dateCreated?: string;
    dateClosed?: string;
    dateModified?: string;
    project?: string;
    programCode?: string;
    partCriticalityCode?: string;
    productGroup?: string;
    summary?: string;
    contract?: string;
    priorityRating?: number;
}// Missing CommonModule export
