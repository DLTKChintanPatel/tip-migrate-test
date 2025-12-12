import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GManufacturer } from 'src/sm_client/app/common/dataservice/domain/gManufacturer.model';

@Component({
  selector: 'tip-manufacturer-find-form',
  templateUrl: './manufacturerFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,        
        FormsModule
    ]
})

export class ManufacturerFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<ManufacturerFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: ManufacturerFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<GManufacturer> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(private messageDialogBoxService: MessageDialogBoxService, private angularDataService: AngularDataService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = "manufacturerListGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                gridContainer, 
                this.getManufacturerListGridColumns(), 
                this.multiSelect, 
                this.manufacturerGridClickOK.bind(this)
                ),
            "gridData":         []
        }
    }

    getManufacturerListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   this.lang()?.MANUFACTURER,
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturerDesc',
                "caption":   this.lang()?.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'add1',
                "caption":   this.lang()?.ADDRESS_1,
            },
            {
                "alignment": 'center',
                "dataField": 'add2',
                "caption":   this.lang()?.ADDRESS_2,
            },
            {
                "alignment": 'center',
                "dataField": 'add3',
                "caption":   this.lang()?.ADDRESS_3,
            },
            {
                "alignment": 'center',
                "dataField": 'add4',
                "caption":   this.lang()?.ADDRESS_4,
            },
            {
                "alignment": 'center',
                "dataField": 'add5',
                "caption":   this.lang()?.ADDRESS_5,
            },
            {
                "alignment": 'center',
                "dataField": 'add6',
                "caption":   this.lang()?.ADDRESS_6,
            },
            {
                "alignment": 'center',
                "dataField": 'city',
                "caption":   this.lang()?.CITY,
            },
            {
                "alignment": 'center',
                "dataField": 'state',
                "caption":   this.lang()?.STATE,
            },
            {
                "alignment": 'center',
                "dataField": 'province',
                "caption":   this.lang()?.PROVINCE,
            },
            {
                "alignment": 'center',
                "dataField": 'country',
                "caption":   this.lang()?.COUNTRY,
            },
            {
                "alignment": 'center',
                "dataField": 'zip',
                "caption":   this.lang()?.ZIP_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "caption":   this.lang()?.PHONE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'fax',
                "caption":   this.lang()?.FAX_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'www',
                "caption":   this.lang()?.WWW_ADDRESS,
            },
            {
                "alignment": 'center',
                "dataField": 'cageCode',
                "caption":   this.lang()?.CAGE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'doDaac',
                "caption":   this.lang()?.DO_DAAC,
            },
            {
                "alignment": 'center',
                "dataField": 'duns',
                "caption":   this.lang()?.DUNS,
            },
            {
                "alignment": 'center',
                "dataField": 'caoAdp',
                "caption":   this.lang()?.CAO_ADP,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESSS_UNIT,
            }
    ];

        return columns;
    }

    findManufacturer() {
        this.gridInfo.gridData = [];
        let params = {
            "manufacturer":     this.findFormData.manufacturer ? this.findFormData.manufacturer.toUpperCase() : "",
            "manufacturerDesc": this.findFormData.description,
            "businessUnit":     this.userData.businessUnit,
            "city":             this.findFormData.city,
            "state":            this.findFormData.state,
            "country":          this.findFormData.country,
            "doDaac":           this.findFormData.doDaac,
            "cageCode":         this.findFormData.cageCode,
            "duns":             this.findFormData.duns,
            "caoAdp":           this.findFormData.caoAdp
        };

        this.angularDataService.findManufacturerList(params)
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.gManufacturerList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    manufacturerGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    manufacturerGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
    }
}

export type ManufacturerFindFormEvent = GManufacturer[];

type ManufacturerFindFormType = {
    manufacturer?: string;
    description?: string;
    cageCode?: string;
    doDaac?: string;
    duns?: string;
    caoAdp?: string;
    city?: string;
    state?: string;
    country?: string;
}// Missing CommonModule export
