import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { FindFormCustomerResponseDTO } from '../../../../common/dataservice/dto/FindFormCustomerResponseDTO.model';

@Component({
  selector: 'tip-criticality-code-find-form',
  templateUrl: './criticalityCodeFindForm.html'
})

export class CriticalityCodeFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<CriticalityCodeFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData:  CriticalityCodeFindFormData;
    customerNumberMRUValues: string[] = [];
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<FindFormCustomerResponseDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    loadAuxillaryData() {
        if(!this.auxillaryDataLoaded) {
            this.auxillaryDataLoaded = true;
            this.customerNumberMRUValues = this.dataService.getMRUList("caCategoryMRU");
        }
    }

    prepareGridInfo() {
		let gridContainer = 'CriticalityCodeFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickCriticalityCodeOkFunction.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
			{
                "alignment": 'center',
                "dataField": 'criticalityCode',
                "caption":   'Login Id',
            },
            {
                "alignment": 'center',
                "dataField": 'toolCriticalityCode',
                "caption":   this.lang.ASSET_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'toolCriticalityDesc',
                "caption":   this.lang.DESCRIPTION

            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT

            }
        ];

        return columns;
    }

	findCriticalityCodeCodes() {
        this.gridInfo.gridData = [];
        let params = {
            "toolCriticalityCode": this.findFormData.toolCriticalityCode,
            "toolCriticalityDesc": this.findFormData.toolCriticalityDesc,
            "businessUnit":        this.userData.businessUnit,
        };
        this.dataService.listAssetCriticality(params).then(data => {
            if (data.data.message) {
				let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.toolCriticalities;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

	clickCriticalityCodeOkFunction() {
		this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    criticalityCodeGridClickCancel() {
        this.onCancelClicked.emit();
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(type?: String, multiSelect?: boolean) {
        this.clearFields();
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type CriticalityCodeFindFormData = {
    toolCriticalityCode?: string;
    toolCriticalityDesc?: string;
    businessUnit?: string;
}

export type CriticalityCodeFindFormEvent = FindFormCustomerResponseDTO[];