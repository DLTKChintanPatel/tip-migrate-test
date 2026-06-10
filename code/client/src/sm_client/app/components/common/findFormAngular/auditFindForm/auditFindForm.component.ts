import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import * as lodash from 'lodash';
import moment from 'moment';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';

import { LocationFindFormComponent } from '../locationFindForm/locationFindForm.component';
import { FactoryFindFormComponent } from '../factoryFindForm/factoryFindForm.component';
import { CustomerFindFormComponent } from '../customerFindForm/customerFindForm.component';
import { ProgramFindFormComponent } from '../programFindForm/programFindForm.component';
import { ProjectFindFormComponent } from '../projectFindForm/projectFindForm.component';
import { PartGroupFindFormComponent } from '../partGroupFindForm/partGroupFindForm.component';
import { SupplierFindFormComponent } from '../supplierFindForm/supplierFindForm.component';
import { PartNumberFindFormComponent } from '../partNumberFindForm/partNumberFindForm.component';
import { CommodityFindFormComponent } from '../commodityFindForm/commodityFindForm.component';
import { AuditFindFormRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditFindFormRequestDTO.model';
import { AuditFindFormDTO } from 'src/sm_client/app/common/dataservice/dto/auditFindFormDTO.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
  selector: 'tip-audit-find-form',
  templateUrl: './auditFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FindFormButtonRowComponent,
        FindFormComponent,
        FindFormGridComponent,
        FormsModule,
        LocationFindFormComponent,
        FactoryFindFormComponent,
        CustomerFindFormComponent,
        ProgramFindFormComponent,
        ProjectFindFormComponent,
        PartGroupFindFormComponent,
        SupplierFindFormComponent,
        PartNumberFindFormComponent,
        CommodityFindFormComponent
    ]
})

export class AuditFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() moduleType: string;
    @Output() onOkClicked= new EventEmitter<AuditFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<AuditFindFormDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    @ViewChild(LocationFindFormComponent) locationFindForm : LocationFindFormComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindForm : FactoryFindFormComponent;
    @ViewChild(CustomerFindFormComponent) customerFindForm : CustomerFindFormComponent;
    @ViewChild(ProgramFindFormComponent) programFindForm : ProgramFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindForm : ProjectFindFormComponent;
    @ViewChild(PartGroupFindFormComponent) partGroupFindForm : PartGroupFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindForm : SupplierFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindForm : PartNumberFindFormComponent;
    @ViewChild(CommodityFindFormComponent) commodityFindForm : CommodityFindFormComponent;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;

        this.findFormData.supplierMRUValues = this.angularDataService.getMRUList('supplierMRU');
        this.findFormData.commodityMRUValues = this.angularDataService.getMRUList('commodityCodeMRU');
        this.findFormData.partNumberMRUValues = this.angularDataService.getMRUList('partNumberMRU');
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'auditFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickAuditOkFunction.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'amsn',
                caption:   this.lang()?.SEQUENCE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption:   this.lang()?.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'factoryCode',
                caption:   this.lang()?.FACTORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption:   this.lang()?.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'dateStarted',
                dataType:  'date',
                caption:   this.lang()?.DATE_STARTED
            },
            {
                alignment: 'center',
                dataField: 'dateCompleted',
                dataType:  'date',
                caption:   this.lang()?.DATE_COMPLETED
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType:  'date',
                caption:   this.lang()?.DATE_MODIFIED
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption:   this.lang()?.CUSTOMER
            },
            {
                alignment: 'center',
                dataField: 'programCode',
                caption:   this.lang()?.PROGRAM_CODE
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption:   this.lang()?.PROJECT
            }
        ];

        return columns;
    }

    findAudits() {
        // Add query method here
        if (this.findFormData.partNumber) {
            this.angularDataService.addMRUEntry("partNumberMRU", this.findFormData.partNumber);
        }
        if (this.findFormData.commodityCode) {
            this.angularDataService.addMRUEntry("commodityCodeMRU", this.findFormData.commodityCode);
        }
        if (this.findFormData.supplier) {
            this.angularDataService.addMRUEntry("supplierMRU", this.findFormData.supplier);
        }
        this.gridInfo.gridData = [];

        let dateStartedFrom = lodash.cloneDeep(this.findFormData.dateStartedFrom);
        let dateStartedTo = lodash.cloneDeep(this.findFormData.dateStartedTo);
        let dateCompletedFrom = lodash.cloneDeep(this.findFormData.dateCompletedFrom);
        let dateCompletedTo = lodash.cloneDeep(this.findFormData.dateCompletedTo);
        let dateModifiedFrom = lodash.cloneDeep(this.findFormData.dateModifiedFrom);
        let dateModifiedTo = lodash.cloneDeep(this.findFormData.dateModifiedTo);

        if (dateStartedFrom && !dateStartedTo) {
            dateStartedTo = new Date(moment(dateStartedFrom).add(1, 'd').toString());
        } else if (!dateStartedFrom && dateStartedTo) {
            dateStartedFrom = new Date(moment(dateStartedTo).add(1, 'd').toString());
        }

        if (dateCompletedFrom && !dateCompletedTo) {
            dateCompletedTo = new Date(moment(dateCompletedFrom).add(1, 'd').toString());
        } else if (!dateCompletedFrom && dateCompletedTo) {
            dateCompletedFrom = new Date(moment(dateCompletedTo).add(1, 'd').toString());
        }

        if (dateModifiedFrom && !dateModifiedTo) {
            dateModifiedTo = new Date(moment(dateModifiedFrom).add(1, 'd').toString());
        } else if (!dateModifiedFrom && dateModifiedTo) {
            dateModifiedFrom = new Date(moment(dateModifiedTo).add(1, 'd').toString());
        }

        let params : AuditFindFormRequestDTO = {
            amsn:              this.findFormData.sequenceNumber,
            supplier:          this.findFormData.supplier,
            factoryCode:       this.findFormData.factoryCode,
            location:          this.findFormData.locationCode,
            dateStartedFrom:   dateStartedFrom ? dateStartedFrom.toLocaleDateString() : undefined,
            dateStartedTo:     dateStartedTo ? dateStartedTo.toLocaleDateString() : undefined,
            dateCompletedFrom: dateCompletedFrom ? dateCompletedFrom.toLocaleDateString() : undefined,
            dateCompletedTo:   dateCompletedTo ? dateCompletedTo.toLocaleDateString() : undefined,
            dateModifiedFrom:  dateModifiedFrom ? dateModifiedFrom.toLocaleDateString() : undefined,
            dateModifiedTo:    dateModifiedTo ? dateModifiedTo.toLocaleDateString() : undefined,
            customerNumber:    this.findFormData.customer,
            programCode:       this.findFormData.programCode,
            project:           this.findFormData.project,
            partNumber:        this.findFormData.partNumber,
            commRefNumb:       this.findFormData.commodityCode,
            partGroup:         this.findFormData.partGrp,
            businessUnit:      this.userData.businessUnit
        };

        this.angularDataService.getAuditListFindForm(params).subscribe(data => {
                if (data?.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.auditList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    clickAuditOkFunction() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
    }

    auditGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    childFindFormClickCancel(data) : void {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    openLocationFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.locationFindForm.showFindForm({ moduleType: this.moduleType });
    }

    openFactoryFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.factoryFindForm.showFindForm();
    }

    openCustomerFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.customerFindForm.showFindForm();
    }

    openProgramFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.programFindForm.showFindForm();
    }

    openProjectFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.projectFindForm.showFindForm();
    }

    openPartGroupFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.partGroupFindForm.showFindForm();
    }

    openSupplierFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.supplierFindForm.showFindForm();
    }

    openPartNumberFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.partNumberFindForm.showFindForm();
    }

    openCommodityFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.commodityFindForm.showFindForm();
    }

    locationFindFormClickOk(data) : void {
        this.findFormData.locationCode = data[0].locateCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    factoryFindFormClickOk(data) : void {
        this.findFormData.factoryCode = data[0].factoryCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    customerFindFormClickOk(data) : void {
        this.findFormData.customer = data[0].customer;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    programFindFormClickOk(data) : void {
        this.findFormData.programCode = data[0].programCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    projectFindFormClickOk(data) : void {
        this.findFormData.project = data[0].project;
        this.findFormData.contract = data[0].contract;
        this.findFormData.priorityRating = data[0].priorityRating;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    partGroupFindFormClickOk(data) : void {
        this.findFormData.partGrp = data[0].partGroup;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    supplierFindFormClickOk(data) : void {
        this.findFormData.supplier = data[0].supplierNumber;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    partNumberFindFormClickOk(data) : void {
        this.findFormData.partNumber = data[0].partNumber;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    commodityFindFormClickOk(data) : void {
        this.findFormData.commodityCode = data[0].commRefNum;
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

type FindFormDataType = {
    sequenceNumber?: number;
    supplier?: string;
    factoryCode?: string;
    locationCode?: string;
    customer?: string;
    contract?: string;
    programCode?: string;
    project?: string;
    priorityRating?: number;
    partNumber?: string;
    commodityCode?: string;
    partGrp?: string;
    dateStartedFrom?: Date;
    dateStartedTo?: Date;
    dateCompletedFrom?: Date;
    dateCompletedTo?: Date;
    dateModifiedFrom?: Date;
    dateModifiedTo?: Date;
    supplierMRUValues?: string[];
    commodityMRUValues?: string[];
    partNumberMRUValues?: string[];
}

export type AuditFindFormEvent = AuditFindFormDTO[];// Missing CommonModule export
