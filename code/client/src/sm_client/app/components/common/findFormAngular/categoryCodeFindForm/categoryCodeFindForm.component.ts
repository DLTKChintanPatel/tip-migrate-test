import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { MDCategoryCodeQueryRequestDTO } from '../../../../common/dataservice/dto/mdCategoryCodeQueryRequestDTO.model';
import { GCategory } from 'src/sm_client/app/common/dataservice/domain/GCategory.model';

@Component({
  selector: 'tip-category-code-find-form',
  templateUrl: './categoryCodeFindForm.html'
})

export class CategoryCodeFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<CategoryCodeFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: CategoryCodeFindFormDataType;
    angularDataService: AngularDataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GCategory> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
    appliesTo: string;
    disableAppliesToCa: boolean;
    disableAppliesToApq: boolean;
    categoryCodeMRUValues: string[];
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.categoryCodeMRUValues = this.angularDataService.getMRUList("categoryCodeMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'categoryCodeFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.categoryCodeGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'category',
                caption:   this.lang.CATEGORY
            },
            {
                alignment: 'center',
                dataField: 'categoryDesc',
                caption:   this.lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   this.lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'appliesToCa',
                caption:   this.lang.APPLIES_TO_CA
            },
            {
                alignment: 'center',
                dataField: 'appliesToApq',
                caption:   this.lang.APPLIES_TO_APQ
            }
        ];

        return columns;
    }

    findCategoryCode() {
        // Add query method here
        if (this.findFormData.categoryCode) {
            this.angularDataService.addMRUEntry("categoryCodeMRU", this.findFormData.categoryCode);
        }

        this.gridInfo.gridData = [];
        let params : MDCategoryCodeQueryRequestDTO = {
            category:     this.findFormData.categoryCode || null,
            categoryDesc: this.findFormData.categoryCodeDesc || null,
            businessUnit:     this.userData.businessUnit,
            rStatus:          'A',
            appliesToCa:      this.findFormData.appliesToCa != null ? (this.findFormData.appliesToCa ? "T" : "F") : this.findFormData.appliesToCa,
            appliesToApq:     this.findFormData.appliesToApq != null ? (this.findFormData.appliesToApq ? "T" : "F") : this.findFormData.appliesToApq,
        };

        this.angularDataService.getGCategoryListFindForm(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.gCategoryList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    categoryCodeGridClickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    categoryCodeGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
        this.setupAppliesToCheckBoxes();
    }

    showFindForm(appliesTo?: string, multiSelect?: boolean) {
        this.clearFields();
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
        this.appliesTo = appliesTo;
        this.setupAppliesToCheckBoxes();
    }

    setupAppliesToCheckBoxes() {
        this.findFormData.appliesToCa = undefined;
        this.findFormData.appliesToApq = undefined;
        switch (this.appliesTo) {
            case "CA":
                this.findFormData.appliesToCa = 'T';
                this.disableAppliesToCa = false;
                this.disableAppliesToApq = true;
                break;
            case "APQ":
                this.findFormData.appliesToApq = 'T';
                this.disableAppliesToApq = false;
                this.disableAppliesToCa = true;
                break;
        }
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type CategoryCodeFindFormDataType = {
    categoryCode?: string;
    categoryCodeDesc?: string;
    appliesToCa?: string;
    appliesToApq?: string;
}

export type CategoryCodeFindFormEvent = GCategory[];