import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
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
import { CaCategory } from 'src/sm_client/app/common/dataservice/domain/caCategory.model';

@Component({
  selector: 'tip-asset-category-find-form',
  templateUrl: './assetCategoryFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent
    ]
})

export class AssetCategoryFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<AssetCategoryFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: AssetCategoryFindFormType;
    assetCategoryMRUValues: string[];
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<CaCategory> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
           this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.assetCategoryMRUValues = this.angularDataService.getMRUList("caCategoryMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo();
    }

    prepareGridInfo() {
		let gridContainer = "asstCatFindFormGridContainer";
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getCaCategoryListGridColumns(), 
                                            this.multiSelect, this.assetCategoryGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getCaCategoryListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'caCategory',
                "caption":   this.lang.CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'caCategoryDesc',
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

    findAssetCategory() {
        if (this.findFormData.assetCategory) {
            this.angularDataService.addMRUEntry("caCategoryMRU", this.findFormData.assetCategory);
        }

        this.gridInfo.gridData = [];

        let params = {
            "caCategory":     this.findFormData.assetCategory || null,
            "caCategoryDesc": this.findFormData.assetCategoryDesc || null,
            "businessUnit":   this.userData.businessUnit,
            "RStatus":        'A'
        };

        this.angularDataService.getCaCategoryListByQuery(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.caCategoryList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    assetCategoryGridClickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
        this.findFormComponent.hideFindForm();
    }

    assetCategoryGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }
}

type AssetCategoryFindFormType = {
    assetCategory?: string;
    assetCategoryDesc?: string;
}

export type AssetCategoryFindFormEvent = CaCategory[];// Missing CommonModule export
