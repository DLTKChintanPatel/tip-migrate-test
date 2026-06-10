import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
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
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { ComplaintFindFormRequestDTO } from 'src/sm_client/app/common/dataservice/dto/complaintFindFormRequestDTO.model';

import { PartNumberFindFormComponent } from '../partNumberFindForm/partNumberFindForm.component';
import { ProductGroupFindFormComponent } from '../productGroupFindForm/productGroupFindForm.component';
import { ProjectFindFormComponent } from '../projectFindForm/projectFindForm.component';
import { ProgramFindFormComponent } from '../programFindForm/programFindForm.component';
import { CustomerFindFormComponent } from '../customerFindForm/customerFindForm.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
  selector: 'tip-complaint-find-form',
  templateUrl: './complaintFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule,
        PartNumberFindFormComponent,
        ProductGroupFindFormComponent,
        ProjectFindFormComponent,
        ProgramFindFormComponent,
        CustomerFindFormComponent
    ]
})

export class ComplaintFindFormComponent implements OnInit {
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
    @ViewChild(ProductGroupFindFormComponent) productFindForm : ProductGroupFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindForm : ProjectFindFormComponent;
    @ViewChild(ProgramFindFormComponent) programFindForm : ProgramFindFormComponent;
    @ViewChild(CustomerFindFormComponent) customerFindForm : CustomerFindFormComponent;
    
    partNumberMRUValues?: string[];
    chNumberMRUValues?: string[];
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.chNumberMRUValues = this.angularDataService.getMRUList("chNumberMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'complaintFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.complaintGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [ {
            alignment: 'center',
            dataField: 'chnumber',
            caption:   this.lang()?.CH_NUMBER,
        },
        {
            alignment: 'center',
            dataField: 'chSummary',
            caption:   this.lang()?.SUMMARY,
        },
        {
            alignment: 'center',
            dataField: 'customerNumber',
            caption:   this.lang()?.CUSTOMER,
        },
        {
            alignment: 'center',
            dataField: 'chType',
            caption:   this.lang()?.CH_TYPE,
        },
        {
            alignment: 'center',
            dataField: 'partNumber',
            caption:   this.lang()?.PART_NUMBER,
        },
        {
            alignment: 'center',
            dataField: 'chDateCreat',
            "dataType":  'date',
            caption:   this.lang()?.DATE_CREATED
        },
        {
            alignment: 'center',
            dataField: 'dateModified',
            "dataType":  'date',
            caption:   this.lang()?.DATE_MODIFIED
        },
        {
            alignment: 'center',
            dataField: 'businessUnit',
            caption:   this.lang()?.BUSINESS_UNIT
        }
        ];

        return columns;
    }

    findComplaint() {
        let chDateCreatFrom = lodash.cloneDeep(this.findFormData.chDateCreatFrom);
        let chDateCreatTo = lodash.cloneDeep(this.findFormData.chDateCreatTo);
        let dateModifiedFrom = lodash.cloneDeep(this.findFormData.dateModifiedFrom);
        let dateModifiedTo = lodash.cloneDeep(this.findFormData.dateModifiedTo);

        if (chDateCreatFrom && !chDateCreatTo) {
            chDateCreatTo = chDateCreatFrom;
        } else if (!chDateCreatFrom && chDateCreatTo) {
            chDateCreatFrom = chDateCreatTo;
        }
        if (dateModifiedFrom && !dateModifiedTo) {
            dateModifiedTo = dateModifiedFrom;
        } else if (!dateModifiedFrom && dateModifiedTo) {
            dateModifiedFrom = dateModifiedTo;
        }

        chDateCreatTo = chDateCreatTo ? moment(new Date(chDateCreatTo)).add(1, 'days').subtract(1, 'second').toString() : undefined;
        dateModifiedTo = dateModifiedTo ? moment(new Date(dateModifiedTo)).add(1, 'days').subtract(1, 'second').toString() : undefined;

        if (this.findFormData.partNumber) {
            this.angularDataService.addMRUEntry("partNumberMRU", this.findFormData.partNumber);
        }
        if (this.findFormData.chnumber) {
            this.angularDataService.addMRUEntry("chNumberMRU", this.findFormData.chnumber);
        }

        this.gridInfo.gridData = [];
        let params : ComplaintFindFormRequestDTO = {
            chnumber:         this.findFormData.chnumber,
            chSummary:        this.findFormData.chSummary,
            chType:           this.findFormData.chType,
            customerNumber:   this.findFormData.customerNumber,
            partNumber:       this.findFormData.partNumber,
            productGroup:     this.findFormData.productGroup,
            project:          this.findFormData.project,
            programCode:      this.findFormData.programCode,
            chDateCreatFrom:  chDateCreatFrom,
            chDateCreatTo:    chDateCreatTo,
            dateModifiedFrom: dateModifiedFrom,
            dateModifiedTo:   dateModifiedTo,
            businessUnit:     this.userData.businessUnit
        };

        this.angularDataService.findFormGetComplaintList(params).subscribe(data => {
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.complaintList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    complaintGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    complaintGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    dateChanged(dateField) {
        if ((this.findFormData.chDateCreatFrom && this.findFormData.chDateCreatTo && this.findFormData.chDateCreatFrom > this.findFormData.chDateCreatTo) ||
            (this.findFormData.dateModifiedFrom && this.findFormData.dateModifiedTo && this.findFormData.dateModifiedFrom > this.findFormData.dateModifiedTo)) {
            this.findFormData[dateField] = null;
            let warningMessage = this.getVariMessage("FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE");
            this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
        }
    }

    /** Taken from baseComponent.controller.ts during angular migration 6/23/22 */
    getVariMessage(keyFori18nTranslation) {
        let translatedi18nPropertyValue = "";
        if (keyFori18nTranslation) {
            translatedi18nPropertyValue = keyFori18nTranslation.trim();
            if (this.lang()?.[translatedi18nPropertyValue]) {
                translatedi18nPropertyValue = this.lang()?.[translatedi18nPropertyValue];
            }
        }
        return translatedi18nPropertyValue;
    }

    childFindFormClickCancel(data?: any) : void {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    openPartNumberFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.partNumberFindForm.showFindForm(true);
    }

    openProductGroupFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.productFindForm.showFindForm();
    }

    openProjectFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.projectFindForm.showFindForm();
    }

    openProgramFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.programFindForm.showFindForm(null);
    }

    openCustomerFindForm() : void {
        this.findFormComponent.hideFindForm();
        this.customerFindForm.showFindForm();
    }

    partNumberClickOk(data) : void {
        this.findFormData.partNumber = data[0].partNumber;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    productClickOk(data) : void {
        this.findFormData.productGroup = data[0].productGroup;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    projectClickOk(data) : void {
        this.findFormData.project = data[0].project;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    programClickOk(data) : void {
        this.findFormData.programCode = data[0].programCode;
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
    }

    customerClickOk(data) : void {
        this.findFormData.customerNumber = data[0].customer;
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
    chnumber?: string;
    chSummary?: string;
    chType?: string;
    customerNumber?: string;
    partNumber?: string;
    productGroup?: string;
    project?: string;
    programCode?: string;
    chDateCreatFrom?: string;
    chDateCreatTo?: string;
    dateModifiedFrom?: string;
    dateModifiedTo?: string;
}// Missing CommonModule export
