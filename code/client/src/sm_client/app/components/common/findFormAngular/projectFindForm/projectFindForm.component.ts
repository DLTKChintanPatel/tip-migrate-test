import { Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { prepareCheckboxParams, triStateCheckBoxToggled } from "../../../../utils/dxUtils/dxCheckboxUtils";
import { GProject } from "../../../../common/dataservice/domain/gProject.model";
import {FindFormProjectListRequestDTO} from "../../../../common/dataservice/dto/findFormProjectListRequestDTO.model";

@Component({
  selector: 'tip-project-find-form',
  templateUrl: './projectFindForm.html'
})

export class ProjectFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<ProjectFindFormEvent>();
    @Output() onCancelClicked = new EventEmitter<any>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;

    additionalParams: any;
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
		let gridContainer = 'projectFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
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
            "project":             this.findFormData.project,
            "description":         this.findFormData.description,
            "businessUnit":        this.userData.businessUnit,
            "appliesToFracas":     prepareCheckboxParams(this.findFormData, "fracas"),
            "contract":            this.findFormData.contract,
            "priorityRating":      this.findFormData.priorityRating,
            "contractType":        this.findFormData.contractType,
            "useProgramToProject": (this.additionalParams?.useProgramToProject == "T") ? "T" : "F",
            "programCode":         (this.additionalParams?.programCode) ? this.additionalParams.programCode : "",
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
    }

    clickCancel() {
        this.onCancelClicked.emit();
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(params?: any, multiSelect?: boolean) {
        this.clearFields();
	    this.additionalParams = params ? params : null;
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    checkBoxToggled(event : any) : void {
        triStateCheckBoxToggled(event);
    }
}

type FindFormDataType = {
    project?: string;
    description?: string;
    contract?: string;
    contractType?: string;
    priorityRating?: string;
    fracas?: string;
}

export type ProjectFindFormEvent = GProject[]