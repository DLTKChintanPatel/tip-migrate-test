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
import { triStateCheckBoxToggled } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 
import { getGridInstance, GridComponent, gridDoubleClick } from "../../../tipBasicComponents/grid/grid.component";
import lodash from 'lodash';

@Component({
  selector: 'tip-task-plan-template-find-form',
  templateUrl: './taskPlanTemplateFindForm.html'
})

export class TaskPlanTemplateFindFormComponent implements OnInit {
	@Input() lang: any;
    @Input() appliesTo: string;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findForm: FindFormDataType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    upperGridInfo: FindFormGridInfo<any> = {};
    lowerGridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findForm = {}
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.upperGridInfo = {};
	}

    ngOnInit(): void {
        this.prepareGridInfo()
        this.clearFields();
    }

    prepareGridInfo() {
        this.upperGridInfo = {
            "gridContainer":    'upperTaskPlanTemplateFindFormGridContainer',
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(this.upperGridInfo.gridContainer, this.getUpperGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }

        this.lowerGridInfo = {
            "gridContainer":    'lowerTaskPlanTemplateFindFormGridContainer',
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(this.lowerGridInfo.gridContainer, this.getLowerGridColumns(), 
                                            this.multiSelect),
            "gridData":         []
        }

        // let superOnContentReady = this.lowerGridInfo.gridConfig.onContentReady;
        // this.lowerGridInfo.gridConfig.onContentReady = (e) => {
        //     superOnContentReady(e);
        // };

        // let superOnContentReady1 = this.upperGridInfo.gridConfig.onContentReady;
        // this.upperGridInfo.gridConfig.onContentReady = (e) => {
        //     superOnContentReady1(e);
        // };

        this.upperGridInfo.gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length === 1) {
                this.lowerGridInfo.gridData = e.selectedRowsData[0].templateLower;
            } else {
                this.lowerGridInfo.gridData = [];
            }
        }

        
    }

    getUpperGridColumns() {
        // Add grid columns here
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

    getLowerGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   this.lang.TASK_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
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
                "dataField": 'assignTo',
                "caption":   this.lang.ASSIGNED_TO
            }
        ];

        return columns;
    }

    isNullOrUndefined(field) {
        return (field == null || field == undefined);
    }

    queryFindFormData() {
        // Add query method here
        this.upperGridInfo.gridData = [];
        this.lowerGridInfo.gridData = [];

        let params = {
            "templateName": this.findForm.templateName,
            "templateDesc": this.findForm.templateDesc,
            "businessUnit": this.userData.businessUnit,
            "RStatus":      'A',
            "appliesToDM":  this.findForm.appliesToDm ? 'T' : !this.isNullOrUndefined(this.findForm.appliesToDm) ? 'F' : null,
            "appliesToAPQ": this.findForm.appliesToApq  ? 'T' : !this.isNullOrUndefined(this.findForm.appliesToApq) ? 'F' : null,
            "appliesToCM": this.findForm.appliesToCm  ? 'T' : !this.isNullOrUndefined(this.findForm.appliesToCm) ? 'F' : null,

        };

        this.angularDataService.getGTaskPlanTemplates(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                for (let template of data.taskPlanTemplates) {
                     let entry = {};
                     entry = template.gtaskPlanTemplateUpper;
                     entry['templateLower'] = template.gtaskPlanTemplateLower;
                     this.upperGridInfo.gridData.push(template.gtaskPlanTemplateUpper);
                }
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    clickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findForm = {};
        this.upperGridInfo.gridData = [];
        this.lowerGridInfo.gridData = [];
        switch (this.appliesTo) {
            case "DM":
                this.findForm.appliesToDm = true;
                break;
            case "APQ":
                this.findForm.appliesToApq = true;
                break;
            case "CM":
                this.findForm.appliesToCm = true;
                break;
        }
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.upperGridInfo?.gridData?.length > 0);
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}

type FindFormDataType = {
    templateName?: string;
    templateDesc?: string;
    appliesToDm?: boolean;
    appliesToApq?: boolean;
    appliesToCm?: boolean;
}

