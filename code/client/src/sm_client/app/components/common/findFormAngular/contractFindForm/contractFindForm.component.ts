import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import {triStateCheckBoxToggled} from "../../../../utils/dxUtils/dxCheckboxUtils";
import {FindFormProjectListRequestDTO} from "../../../../common/dataservice/dto/findFormProjectListRequestDTO.model";
import { GProject } from 'src/sm_client/app/common/dataservice/domain/gProject.model';

@Component({
  selector: 'tip-contract-find-form',
  templateUrl: './contractFindForm.html'
})

export class ContractFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<ContractFindFormEvent>();
    @Output() onCancelClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GProject> = {};
    isOkButtonDisable: boolean;
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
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
		let gridContainer = 'contractFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns : TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   this.lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'contractType',
                "caption":   this.lang.CONTRACT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   this.lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'projectDesc',
                "caption":   this.lang.PROJECT_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   this.lang.PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFracas',
                "caption":   this.lang.APPLIES_TO_FRACAS
            },
        ];

        return columns;
    }

    queryFindFormData() {
        this.gridInfo.gridData = [];

        let params : FindFormProjectListRequestDTO = {
            "project":         this.findFormData.project,
            "description":     this.findFormData.description,
            "businessUnit":    this.userData.businessUnit,
            "appliesToFracas": this.findFormData.fracas == true ? 'T' : (this.findFormData.fracas == false ? 'F' : this.findFormData.fracas),
            "contract":        this.findFormData.contract,
            "priorityRating":  this.findFormData.priorityRating,
            "contractType":    this.findFormData.contractType,
        };

        this.angularDataService.getProjectList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.projectList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    clickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
        this.clearFields();
    }

    clickCancel() {
        this.onCancelClicked.emit();
        this.findFormComponent.hideFindForm();
        this.clearFields();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    checkBoxToggled(event: any): void {
	    triStateCheckBoxToggled(event);
    }
}

type FindFormDataType = {
    contract?: string;
    contractType?: string;
    project?: string;
    description?: string;
    priorityRating?: string;
    fracas?: boolean;
}

export type ContractFindFormEvent = GProject[];