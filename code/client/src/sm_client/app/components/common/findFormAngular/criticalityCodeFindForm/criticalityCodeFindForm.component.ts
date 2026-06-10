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
import { FindFormCustomerResponseDTO } from 'src/sm_client/app/common/dataservice/dto/FindFormCustomerResponseDTO.model';

@Component({
  selector: 'tip-criticality-code-find-form',
  templateUrl: './criticalityCodeFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class CriticalityCodeFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<CriticalityCodeFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData:  CriticalityCodeFindFormData;
    customerNumberMRUValues: string[] = [];
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<FindFormCustomerResponseDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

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
                "caption":   this.lang()?.ASSET_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'toolCriticalityDesc',
                "caption":   this.lang()?.DESCRIPTION

            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT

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

        this.angularDataService.listAssetCriticality(params).subscribe(data => {
            if (data.message) {
				let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.toolCriticalities;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

	clickCriticalityCodeOkFunction() {
        this.findFormComponent.hideFindForm();
		this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    criticalityCodeGridClickCancel() {
        this.findFormComponent.hideFindForm();
        this.onCancelClicked.emit();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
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

type CriticalityCodeFindFormData = {
    toolCriticalityCode?: string;
    toolCriticalityDesc?: string;
    businessUnit?: string;
}

export type CriticalityCodeFindFormEvent = FindFormCustomerResponseDTO[];// Missing CommonModule export
