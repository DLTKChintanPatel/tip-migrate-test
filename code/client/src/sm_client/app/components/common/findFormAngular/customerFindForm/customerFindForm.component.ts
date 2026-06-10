import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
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
import { FindFormButtonRowComponent } from '../genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { FindFormCustomerResponseDTO } from 'src/sm_client/app/common/dataservice/dto/FindFormCustomerResponseDTO.model';

@Component({
  selector: 'tip-customer-find-form',
  templateUrl: './customerFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent
    ]
})

export class CustomerFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<CustomerFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData:  CustomerFindFormData;
    customerNumberMRUValues: string[] = [];
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<FindFormCustomerResponseDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    moduleType: String;
    auxillaryDataLoaded = false;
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

    loadAuxillaryData() {
        if(!this.auxillaryDataLoaded) {
            this.auxillaryDataLoaded = true;
            this.customerNumberMRUValues = this.angularDataService.getMRUList("caCategoryMRU");
        }
    }

    prepareGridInfo() {
		let gridContainer = 'customerFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickCustomerOkFunction.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'customer',
                "caption":   this.lang()?.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   this.lang()?.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'customerName2',
                "caption":   this.lang()?.CUSTOMER_NAME2
            },
            {
                "alignment": 'center',
                "dataField": 'city',
                "caption":   this.lang()?.CITY
            },
            {
                "alignment": 'center',
                "dataField": 'state',
                "caption":   this.lang()?.STATE
            },
            {
                "alignment": 'center',
                "dataField": 'country',
                "caption":   this.lang()?.COUNTRY
            },
            {
                "alignment": 'center',
                "dataField": 'hostAddressId',
                "caption":   this.lang()?.HOST_ADDRESS_ID
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    findCustomers() {
        if (this.findFormData.customer) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.findFormData.customer);
        }
        this.gridInfo.gridData = [];
        let params = {
            "customer":      this.findFormData.customer ? this.findFormData.customer.toUpperCase() : this.findFormData.customer,
            "customerName":  this.findFormData.customerName,
            "customerName2": this.findFormData.customerName2,
            "city":          this.findFormData.city,
            "state":         this.findFormData.state ? this.findFormData.state.toUpperCase() : this.findFormData.state,
            "country":       this.findFormData.country,
            "hostAddressId": this.findFormData.hostAddressId,
            "businessUnit":  this.userData.businessUnit,
        };
        this.angularDataService.getCustomerList( params ).subscribe( data =>{
            if ( data.message ) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.customerList;
                this.findFormComponent.navigateToListTab();
            }
        } );
    }

    clickCustomerOkFunction() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    customerGridClickCancel() {
        this.findFormComponent.hideFindForm();
        this.onCancelClicked.emit();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(type?: String, multiSelect?: boolean) {
        this.clearFields();
        this.loadAuxillaryData();
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.moduleType = type;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type CustomerFindFormData = {
    customer?: string;
    customerName?: string;
    customerName2?: string;
    city?: string;
    state?: string;
    country?: string;
    hostAddressId?: string;

}

export type CustomerFindFormEvent = FindFormCustomerResponseDTO[];// Missing CommonModule export
