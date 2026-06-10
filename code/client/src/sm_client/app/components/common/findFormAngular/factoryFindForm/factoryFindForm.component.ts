import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { Component, EventEmitter, OnInit, Output, ViewChild, input } from "@angular/core";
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
import { GFactoryCode } from 'src/sm_client/app/common/dataservice/domain/gFactoryCode.model';
import { FindFormFactoryCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormFactoryCodeRequestDTO.model';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';

@Component({
  selector: 'tip-factory-find-form',
  templateUrl: './factoryFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormButtonRowComponent,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent
    ]
})

export class FactoryFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<FactoryFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData: FactoryFindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GFactoryCode> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
    moduleType?: string;
    isOKDisabled: boolean;
    locateCode: string;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;

        this.isOKDisabled = false;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'factoryFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickFactoryOkFunction.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'factoryCode',
                caption:   this.lang()?.FACTORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'factoryDesc',
                caption:   this.lang()?.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'appliesToAm',
                caption:   this.lang()?.APPLIES_TO_AM
            },
            {
                alignment: 'center',
                dataField: 'appliesToIp',
                caption:   this.lang()?.APPLIES_TO_IP
            },
            {
                alignment: 'center',
                dataField: 'appliesToRi',
                caption:   this.lang()?.APPLIES_TO_RI
            },
            {
                alignment: 'center',
                dataField: 'appliesToNc',
                caption:   this.lang()?.APPLIES_TO_NC
            },
            {
                alignment: 'center',
                dataField: 'appliesToCa',
                caption:   this.lang()?.APPLIES_TO_CA
            },
            {
                alignment: 'center',
                dataField: 'appliesToDm',
                caption:   this.lang()?.APPLIES_TO_DM
            }
    ];

        return columns;
    }

    findFactoryCodes() {
        // Add query method here
        this.gridInfo.gridData = [];
        let params: FindFormFactoryCodeRequestDTO = {
            "factoryCode":  this.findFormData.factoryCode ? this.findFormData.factoryCode.toUpperCase() : "",
            "description":  this.findFormData.description,
            "moduleType":   this.moduleType,
            "businessUnit": this.userData.businessUnit,
            "locateCode":   this.locateCode,
        };
        this.angularDataService.getFactoryList( params ).subscribe( data =>{
            if ( data?.message ) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK)
            } else {
                this.gridInfo.gridData = data.gFactoryCodesList;
                this.findFormComponent.navigateToListTab();
                if ( !this.gridInfo.gridData || !( this.gridInfo.gridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                }
            }
        } );
    }

    clickFactoryOkFunction() {
        let selectedRows: any[] = this.findFormGridComponent.getSelectedRows();
        this.findFormComponent.hideFindForm();
        if(!listNullOrEmpty(selectedRows)) {
            this.onOkClicked.emit(selectedRows);
        }
    }

    factoryGridClickCancel() {
        this.findFormComponent.hideFindForm();
        this.onCancelClicked.emit();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(type?: string, multiSelect?: boolean, locateCode?: string) {
        this.clearFields();
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.moduleType = type;
        this.locateCode = locateCode;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FactoryFindFormDataType = {
    factoryCode?: string;
    description?: string;
}

export type FactoryFindFormEvent = GFactoryCode[];// Missing CommonModule export
