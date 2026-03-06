import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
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
import { GModelNumber } from 'src/sm_client/app/common/dataservice/domain/gModelNumber.model';

@Component({
  selector: 'tip-model-number-find-form',
  templateUrl: './modelNumberFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class ModelNumberFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() includeInactive: boolean;
    @Output() onOkClicked= new EventEmitter<ModelNumberFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: ModelNumberFindFormType;
    userData: any;
    gridInfo: FindFormGridInfo<GModelNumber> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    modelNumberMRUValues: string[];
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.userData = angularDataService.getUser().getUserData();
        this.modelNumberMRUValues = this.angularDataService.getMRUList("modelNumberMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = "modelNumberListGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                gridContainer, 
                this.getModelNumberListGridColumns(), 
                this.multiSelect, 
                this.modelNumberGridClickOK.bind(this)
                ),
            "gridData":         []
        }
    }

    getModelNumberListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'modelNumber',
                "caption":   this.lang()?.MODEL_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'modelDesc',
                "caption":   this.lang()?.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    findModelNumber() {
        if ( this.findFormData.modelNumber ) {
            this.angularDataService.addMRUEntry( "modelNumberMRU", this.findFormData.modelNumber );
        }
        this.gridInfo.gridData = [];
        let params = {
            "modelNumber":         this.findFormData.modelNumber,
            "modelDesc":           this.findFormData.modelDesc,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap,
            "includeInactive":     this.includeInactive
        };

        this.angularDataService.findModelNumberList(params)
            .subscribe(data =>{
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.modelNumberList;
                    this.findFormComponent.navigateToListTab();
                }
            });
    }

    modelNumberGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    modelNumberGridClickCancel() {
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

type ModelNumberFindFormType = {
    modelNumber?: string;
    modelDesc?: string;
}

export type ModelNumberFindFormEvent = GModelNumber[];// Missing CommonModule export
