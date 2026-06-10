import { Component, EventEmitter, OnInit, Output, ViewChild, AfterViewInit, input } from "@angular/core";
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
import { TmCourseTemplates } from 'src/sm_client/app/common/dataservice/domain/tmCourseTemplates.model';

@Component({
  selector: 'tip-course-template-find-form',
  templateUrl: './courseTemplateFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class CourseTemplateFindFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<TmCourseTemplates[]>();
    multiSelect: boolean = false;
    findFormData: CourseTemplateFindFormData;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<TmCourseTemplates> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
		let gridContainer = 'courseTemplateFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.courseTemplateGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'courseId',
                "caption":    this.lang()?.COURSE_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'courseDesc',
                "caption":    this.lang()?.DESCRIPTION,
            },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToAm',
            //     caption: lang.APPLIES_TO_AM,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToCa',
            //     caption: lang.APPLIES_TO_CA,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToGt',
            //     caption: lang.APPLIES_TO_GT,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToIp',
            //     caption: lang.APPLIES_TO_IP,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToNc',
            //     caption: lang.APPLIES_TO_NC,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToRi',
            //     caption: lang.APPLIES_TO_RI,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'appliesToSn',
            //     caption: lang.APPLIES_TO_SN,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'trainingTypeCode',
            //     caption: lang.TRAINING_TYPE_CODE,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'trainingType',
            //     caption: lang.TRAINING_TYPE,
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'skillClass',
            //     caption: lang.SKILL_CLASSIFICATION,
            // },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":    this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    findCourseTemplate() {
        this.gridInfo.gridData = [];
        let params = {
            "courseId":     this.findFormData.courseId,
            "courseDesc":   this.findFormData.courseDesc,
            "businessUnit": this.userData.businessUnit
        };

        this.angularDataService.getTmCourseTemplateList(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.tmCourseTemplateList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    courseTemplateGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    courseTemplateGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type CourseTemplateFindFormData = {
    courseId?: string;
    courseDesc?: string;
}// Missing CommonModule export
