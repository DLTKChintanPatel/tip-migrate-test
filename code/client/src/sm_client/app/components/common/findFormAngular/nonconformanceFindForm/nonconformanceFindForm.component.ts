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
import { ProcessFindFormComponent } from '../processFindForm/processFindForm.component'
import { WorkCenterFindFormComponent } from '../workCenterFindForm/workCenterFindForm.component'; 
import { ProgramFindFormComponent } from '../programFindForm/programFindForm.component';
import { PartCriticalityFindFormComponent } from '../partCriticalityFindForm/partCriticalityFindForm.component';
import { ProductGroupFindFormComponent } from '../productGroupFindForm/productGroupFindForm.component';
import { FindFormNCRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormNcRequestDTO.model';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';

@Component({
  selector: 'tip-nonconformance-find-form',
  templateUrl: './nonconformanceFindform.html',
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
        ProcessFindFormComponent,
        WorkCenterFindFormComponent,
        ProgramFindFormComponent,
        PartCriticalityFindFormComponent,
        ProductGroupFindFormComponent
    ]
})

export class NonconformanceFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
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
    @ViewChild(ProcessFindFormComponent) processCodeFindForm : ProcessFindFormComponent;
    @ViewChild(WorkCenterFindFormComponent) workCenterFindForm : WorkCenterFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindForm : ProjectFindFormComponent;
    @ViewChild(ProgramFindFormComponent) programFindForm : ProgramFindFormComponent;
    @ViewChild(PartCriticalityFindFormComponent) partCriticalityFindForm : PartCriticalityFindFormComponent;
    @ViewChild(ProductGroupFindFormComponent) productGroupFindForm : ProductGroupFindFormComponent;

    moduleType?: string;
    caNumberMRUValues: string[];
    partNumberMRUValues: string[];
    receiverNumberMRUValues: string[];
    workOrderMRUValues: string[];
    supplierMRUValues: string[];
    commodityCodeMRUValues: string[];
    customerMRUValues: string[];
    workCenterMRUValues: string[];
    customerNumberMRUValues: string[];
    ncNumberMRUValues: string[];
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, private featureFlagService: FeatureFlagService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;

        this.moduleType = 'NC'
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.ncNumberMRUValues = this.angularDataService.getMRUList("ncNumberMRU");
        this.receiverNumberMRUValues = this.angularDataService.getMRUList("receiverNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.commodityCodeMRUValues = this.angularDataService.getMRUList("commodityCodeMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'nonconformanceFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.nonconformanceGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'ncnumber',
                caption:   this.lang()?.NC_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'ncPn',
                caption:   this.lang()?.PART_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'ncRecNum',
                caption:   this.lang()?.RECEIVER_NUMBER,
            },
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption:   this.lang()?.WORK_ORDER,
            },
            {
                alignment: 'center',
                dataField: 'ncSupplier',
                caption:   this.lang()?.SUPPLIER,
            },
            {
                alignment: 'center',
                dataField: 'ncSummary',
                caption:   this.lang()?.SUMMARY,
            },
            {
                alignment: 'center',
                dataField: 'ncCommodity',
                caption:   this.lang()?.COMMODITY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'ncFactoryCode',
                caption:   this.lang()?.FACTORY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'ncLocation',
                caption:   this.lang()?.LOCATION_CODE,
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption:   this.lang()?.CUSTOMER_CODE,
            },
            {
                alignment: 'center',
                dataField: 'processCode',
                caption:   this.lang()?.PROCESS_CODE,
            },
            {
                alignment: 'center',
                dataField: 'workCenter',
                caption:   this.lang()?.WORK_CENTER,
            },
            {
                alignment: 'center',
                dataField: 'workCenterDesc',
                caption:   this.lang()?.WORK_CENTER_DESCRIPTION,
            },
            {
                alignment: 'center',
                dataField: 'ncDateCreat',
                dataType:  'date',
                caption:   this.lang()?.DATE_CREATED,
            },
            {
                alignment: 'center',
                dataField: 'ncDateCls',
                dataType:  'date',
                caption:   this.lang()?.DATE_CLOSED,
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType:  'date',
                caption:   this.lang()?.DATE_MODIFIED,
            },
            {
                alignment: 'center',
                dataField: 'ncProject',
                caption:   this.lang()?.PROJECT,
            },
            {
                alignment: 'center',
                dataField: 'ncProgramcode',
                caption:   this.lang()?.PROGRAM_CODE,
            },
            {
                alignment: 'center',
                dataField: 'ncPartCriticality',
                caption:   this.lang()?.PART_CRITICALITY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'ncPnCost',
                dataType:  'number',
                caption:   this.lang()?.NC_PN_COST,
            },
            {
                alignment: 'center',
                dataField: 'partExtendedCost',
                dataType:  'number',
                caption:   this.lang()?.PART_EXTENDED_COST,
            },
            {
                alignment: 'center',
                dataField: 'productGroup',
                caption:   this.lang()?.PRODUCT_GROUP,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT,
            }
    ];

        // Bug 2581759: NC PN Cost / Part Extended Cost were missing from the column
        // chooser, making both columns impossible to hide. Gate the addition so it
        // can be toggled off if the new columns cause issues post-release.
        if (!this.featureFlagService.isEnabled(FeatureFlagKeys.NC_COLUMN_CHOOSER_PN_COST_COLUMNS)) {
            columns = columns.filter(c => typeof c === 'string' || (c.dataField !== 'ncPnCost' && c.dataField !== 'partExtendedCost'));
        }

        return columns;
    }

    findNonconformance() {
        // Add query method here
        if (this.findFormData.dateCreatedFrom && !this.findFormData.dateCreatedTo) {
            this.findFormData.dateCreatedTo = this.findFormData.dateCreatedFrom;
        }

        if (this.findFormData.dateClosedFrom && !this.findFormData.dateClosedTo) {
            this.findFormData.dateClosedTo = this.findFormData.dateClosedFrom;
        }

        if (this.findFormData.dateModifiedFrom && !this.findFormData.dateModifiedTo) {
            this.findFormData.dateModifiedTo = this.findFormData.dateModifiedFrom;
        }

        this.gridInfo.gridData = [];

        if ( this.findFormData.workOrder ) {
            this.angularDataService.addMRUEntry( "workOrderMRU", this.findFormData.workOrder );
        }
        if ( this.findFormData.partNumber ) {
            this.angularDataService.addMRUEntry( "partNumberMRU", this.findFormData.partNumber );
        }
        if ( this.findFormData.ncNumber ) {
            this.angularDataService.addMRUEntry( "ncNumberMRU", this.findFormData.ncNumber );
        }
        if ( this.findFormData.receiverNumber ) {
            this.angularDataService.addMRUEntry( "receiverNumberMRU", this.findFormData.receiverNumber );
        }
        if ( this.findFormData.supplierNumber ) {
            this.angularDataService.addMRUEntry( "supplierMRU", this.findFormData.supplierNumber );
        }
        if ( this.findFormData.commodityCode ) {
            this.angularDataService.addMRUEntry( "commodityCodeMRU", this.findFormData.commodityCode );
        }
        if ( this.findFormData.customer ) {
            this.angularDataService.addMRUEntry( "customerNumberMRU", this.findFormData.customer );
        }
        if ( this.findFormData.workCenter ) {
            this.angularDataService.addMRUEntry( "workCenterMRU", this.findFormData.workCenter );
        }

        let params : FindFormNCRequestDTO = {
            ncNumber:            this.findFormData.ncNumber,
            partNumber:          this.findFormData.partNumber,
            receiverNumber:      this.findFormData.receiverNumber,
            workOrder:           this.findFormData.workOrder,
            supplier:            this.findFormData.supplierNumber,
            summary:             this.findFormData.summary,
            commodityCode:       this.findFormData.commodityCode,
            factoryCode:         this.findFormData.factoryCode,
            locationCode:        this.findFormData.locationCode,
            customer:            this.findFormData.customer,
            processCode:         this.findFormData.processCode,
            workCenter:          this.findFormData.workCenter,
            dateCreatedFrom:     this.findFormData.dateCreatedFrom ? this.angularDataService.dateToFrmtDate(this.findFormData.dateCreatedFrom) : undefined,
            dateCreatedTo:       this.findFormData.dateCreatedTo ? this.angularDataService.dateToFrmtDate(this.findFormData.dateCreatedTo) : undefined,
            dateClosedFrom:      this.findFormData.dateClosedFrom ? this.angularDataService.dateToFrmtDate(this.findFormData.dateClosedFrom) : undefined,
            dateClosedTo:        this.findFormData.dateClosedTo ? this.angularDataService.dateToFrmtDate(this.findFormData.dateClosedTo) : undefined,
            dateModifiedFrom:    this.findFormData.dateModifiedFrom ? this.angularDataService.dateToFrmtDate(this.findFormData.dateModifiedFrom) : undefined,
            dateModifiedTo:      this.findFormData.dateModifiedTo ? this.angularDataService.dateToFrmtDate(this.findFormData.dateModifiedTo) : undefined,
            project:             this.findFormData.project,
            programCode:         this.findFormData.programCode,
            partCriticalityCode: this.findFormData.partCriticalityCode,
            productGroup:        this.findFormData.productGroup,
            businessUnit:        this.angularDataService.getUser().getUserData().businessUnit,
            workCenterDesc:      this.findFormData.workCenterDesc
        };

        this.angularDataService.findNonconformanceListFindForm(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.nonconformanceList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    nonconformanceGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    nonconformanceGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    childFindFormClickCancel(data?: any) : void {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    openPartNumberFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.partNumberFindForm.showFindForm(true);
    }

    openReceiverNumberFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.receiverFindForm.showFindForm();
    }

    openWorkOrderFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.workOrderFindForm.showFindForm(true);
    }

    openSupplierFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.supplierFindForm.showFindForm();
    }

    openCommodityCodeFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.commodityFindForm.showFindForm();
    }

    openFactoryCodeFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.factoryFindForm.showFindForm(this.moduleType);
    }

    openLocationCodeFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.locationFindForm.showFindForm({"moduleType": this.moduleType});
    }

    openCustomerFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.customerFindForm.showFindForm(this.moduleType);
    }

    openProcessCodeFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.processCodeFindForm.showFindForm();
    }

    openWorkCenterFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.workCenterFindForm.showFindForm();
    }

    openProjectFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.projectFindForm.showFindForm();
    }

    openProgramCodeFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.programFindForm.showFindForm(null);
    }

    openPartCriticalityCodeFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.partCriticalityFindForm.showFindForm();
    }

    openProductGroupFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.productGroupFindForm.showFindForm();
    }

    /** Begin Find Form Ok Click Handlers */
    partNumberFindFormClickOk(data) : void {
        this.findFormData.partNumber = data[0].partNumber;
        this.findFormData.partCriticalityCode = data[0].partCriticalityCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    receiverFindFormClickOk(data) : void {
        this.findFormData.receiverNumber = data[0].receiverNum;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    workOrderFindFormClickOk(data: WorkOrderFindFormEvent) : void {
        this.findFormData.workOrder = data.workOrder;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    supplierFindFormClickOk(data) : void {
        this.findFormData.supplierNumber = data[0].supplierNumber;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    commodityFindFormClickOk(data) : void {
        this.findFormData.commodityCode = data[0].commRefNum;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    factoryFindFormClickOk(data) : void {
        this.findFormData.factoryCode = data[0].factoryCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    locationFindFormClickOk(data) : void {
        this.findFormData.locationCode = data[0].locateCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    customerFindFormClickOk(data) : void {
        this.findFormData.customer = data[0].customer;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    processCodeFindFormClickOk(data) : void {
        this.findFormData.processCode = data[0].processCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    workCenterFindFormClickOk(data) : void {
        this.findFormData.workCenter = data[0].workCenter;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    projectFindFormClickOk(data) : void {
        this.findFormData.project = data[0].project;
        this.findFormData.contract = data[0].contract;
        this.findFormData.priorityRating = data[0].priorityRating;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    programFindFormClickOk(data) : void {
        this.findFormData.programCode = data[0].programCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    partCriticalityClickOk(data) : void {
        this.findFormData.partCriticalityCode = data[0].partCriticalityCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    productGroupFindFormClickOk(data) : void {
        this.findFormData.productGroup = data[0].productGroup;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    showFindForm(multiSelect?: boolean) {
        this.clearFields();
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

export type NonconformanceFindFormEvent = Nonconform[];

type FindFormDataType = {
    ncNumber?: string;
    partNumber?: string;
    receiverNumber?: string;
    workOrder?: string;
    supplier?: string;
    contract?: string;
    priorityRating?: number;
    supplierNumber?: string;
    summary?: string;
    commodityCode?: string;
    factoryCode?: string;
    locationCode?: string;
    customer?: string;
    processCode?: string;
    workCenter?: string;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    dateClosedFrom?: Date;
    dateClosedTo?: Date;
    dateModifiedFrom?: Date;
    dateModifiedTo?: Date;
    project?: string;
    programCode?: string;
    partCriticalityCode?: string;
    productGroup?: string;
    workCenterDesc?: string;
}// Missing CommonModule export
