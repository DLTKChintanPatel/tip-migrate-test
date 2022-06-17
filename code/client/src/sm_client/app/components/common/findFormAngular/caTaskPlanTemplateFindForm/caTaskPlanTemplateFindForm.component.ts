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
import { getGridInstance } from './../../../grid/grid.controller';
import { CaTaskPlanTemplateUpperDTO } from 'src/sm_client/app/common/dataservice/dto/caTaskPlanTemplateUpperDTO.model';
import { CaTaskPlanTemplateLowerDTO } from 'src/sm_client/app/common/dataservice/dto/caTaskPlanTemplateLowerDTO.model';

@Component({
  selector: 'tip-ca-task-plan-template-find-form',
  templateUrl: './caTaskPlanTemplateFindForm.html'
})

export class CaTaskPlanTemplateFindFormComponent implements OnInit {
	@Input() lang: any;
    @Output() onOkClicked= new EventEmitter<CaTaskPlanTemplateUpperDTO[]>();
    multiSelect: boolean = false;
    findFormData: CaTaskPlanTemplateFindFormType;
    userData: any;
    caTaskPlanTemplateUpperGridInfo: FindFormGridInfo<CaTaskPlanTemplateUpperDTO> = {};
    caTaskPlanTemplateLowerGridInfo: FindFormGridInfo<CaTaskPlanTemplateLowerDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    caTaskPlanTemplateMRUValues: string[];
    caTaskPlanTemplateLowerData: CaTaskPlanTemplateLowerDTO[][];
    
	constructor(private dataService: DataService, private messageDialogBoxService: MessageDialogBoxService, private angularDataService: AngularDataService) {
		this.findFormData = {}
        this.userData = dataService.getUser().getUserData();
        this.caTaskPlanTemplateMRUValues = this.dataService.getMRUList("caTaskPlanTemplateMRU");
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
        this.caTaskPlanTemplateUpperGridInfo = {
            "gridContainer":    "caTaskPlanTemplateUpperListGridContainer",
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                this.caTaskPlanTemplateUpperGridInfo.gridContainer, 
                this.getCaTaskPlanTemplateUpperListGridColumns(), 
                this.multiSelect, 
                this.caTaskPlanTemplateGridClickOK.bind(this)
                ),
            "gridData":         []
        }
        this.caTaskPlanTemplateLowerGridInfo = {
            "gridContainer":    "caTaskPlanTemplateLowerListGridContainer",
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(
                this.caTaskPlanTemplateLowerGridInfo.gridContainer, 
                this.getCaTaskPlanTemplateLowerListGridColumns(), 
                this.multiSelect, 
                this.caTaskPlanTemplateGridClickOK.bind(this)
                ),
            "gridData":         []
        }
        this.caTaskPlanTemplateUpperGridInfo.gridConfig.onSelectionChanged = (e) => {
            if (this.findFormGridComponent.getSelectedRows().length === 1) {
                let index = this.caTaskPlanTemplateUpperGridInfo.gridData.indexOf(this.findFormGridComponent.getSelectedRows()[0]);
                if(index != -1){
                    this.caTaskPlanTemplateLowerGridInfo.gridData = this.caTaskPlanTemplateLowerData[index];
                }
            } else {
                this.caTaskPlanTemplateLowerGridInfo.gridData = [];
            }
            // getGridInstance(this.caTaskPlanTemplateLowerGridInfo.gridContainer).refresh();
        }
    }

    getCaTaskPlanTemplateUpperListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'templateName',
                "caption":   this.lang.TASK_PLAN_TEMPLATE
            },
            {
                "alignment": 'center',
                "dataField": 'templateDesc',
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

    getCaTaskPlanTemplateLowerListGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'correctCode',
                "caption":   this.lang.CORRECTIVE_ACTION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'correctDesc',
                "caption":   this.lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   this.lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   this.lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   this.lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'assignedTo',
                "caption":   this.lang.ASSIGNED_TO
            }
        ];

        return columns;
    }

    findCaTaskPlanTemplate() {
        this.caTaskPlanTemplateUpperGridInfo.gridData = [];
        if (this.findFormData.templateName) {
            this.dataService.addMRUEntry("caTaskPlanTemplateMRU", this.findFormData.templateName);
        }
        let params = {
            "templateName": this.findFormData.templateName || null,
            "templateDesc": this.findFormData.templateDesc || null,
            "businessUnit": this.userData.businessUnit,
            "RStatus":      'A'
        };

        this.angularDataService.getCaTaskPlanTemplateList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.caTaskPlanTemplateUpperGridInfo.gridData = data.taskPlanTemplates.map(record =>  record.taskPlanTemplateUpper);
                    this.caTaskPlanTemplateLowerData = data.taskPlanTemplates.map(record =>  record.taskPlanTemplateLower);
                    this.findFormComponent.navigateToListTab();
                }
            });
    }


    caTaskPlanTemplateGridClickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    caTaskPlanTemplateGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.caTaskPlanTemplateUpperGridInfo.gridData = [];
        this.caTaskPlanTemplateLowerGridInfo.gridData = [];
        this.caTaskPlanTemplateLowerData = [];
    }

    isOkDisable() {
        return !(this.caTaskPlanTemplateUpperGridInfo?.gridData?.length > 0);
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm();
        this.clearFields();
        this.multiSelect = multiSelect ? multiSelect : false;
    }
}

type CaTaskPlanTemplateFindFormType = {
    templateName?: string;
    templateDesc?: string;
}