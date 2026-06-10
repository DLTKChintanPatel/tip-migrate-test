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
import { FindFormPartCriticalityRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormPartCriticalityRequestDTO.model';
import { FindFormPartCriticalityResponseDTO } from 'src/sm_client/app/common/dataservice/dto/findFormPartCriticalityResponseDTO.model';

@Component({
  selector: 'tip-part-criticality-find-form',
  templateUrl: './partCriticalityFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,        
        FormsModule
    ]
})

export class PartCriticalityFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<PartCriticalityFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData: PartCriticalityFindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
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
		let gridContainer = 'partCriticalityFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.partCriticalityGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'partCriticalityCode',
                caption:   this.lang()?.PART_CRITICALITY_CODE
            },
            {
                alignment: 'center',
                dataField: 'description',
                caption:   this.lang()?.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang()?.BUSINESS_UNIT
            }
        ];

        return columns;
    }

    findPartCriticality() {
        // Add query method here
        this.gridInfo.gridData = [];
        let params : FindFormPartCriticalityRequestDTO = {
            partCriticalityCode: this.findFormData.partCriticalityCode || null,
            description:         this.findFormData.description || null,
            businessUnit:        this.userData.businessUnit,
            rStatus:             "A"
        };

        this.angularDataService.findPartCriticality(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK)
            } else {
                this.gridInfo.gridData = data.partCriticalityList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    partCriticalityGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    partCriticalityGridClickCancel() {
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

type PartCriticalityFindFormDataType = {
    partCriticalityCode?: string;
    description?: string;
}

export type PartCriticalityFindFormEvent = FindFormPartCriticalityResponseDTO[];// Missing CommonModule export
