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
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';

@Component({
  selector: 'tip-skill-level-find-form',
  templateUrl: './skillLevelFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent
    ]
})

export class SkillLevelFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() moduleType: string = null;
    @Output() onOkClicked= new EventEmitter<SkillLevelFindFormEvent>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GInspSkillLevel> = {};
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
		let gridContainer = 'skillLevelFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.clickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   this.lang()?.SKILL_LEVEL,
            },
            {
                "alignment": 'center',
                "dataField": 'skillDesc',
                "caption":   this.lang()?.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToAm',
                "caption":   this.lang()?.APPLIES_TO_AM,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCa',
                "caption":   this.lang()?.APPLIES_TO_CA,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToGt',
                "caption":   this.lang()?.APPLIES_TO_GT,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToIp',
                "caption":   this.lang()?.APPLIES_TO_IP,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToNc',
                "caption":   this.lang()?.APPLIES_TO_NC,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToRi',
                "caption":   this.lang()?.APPLIES_TO_RI,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToSn',
                "caption":   this.lang()?.APPLIES_TO_SN,
            },
            {
                "alignment": 'center',
                "dataField": 'trainingTypeCode',
                "caption":   this.lang()?.TRAINING_TYPE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'trainingType',
                "caption":   this.lang()?.TRAINING_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'skillClass',
                "caption":   this.lang()?.SKILL_CLASSIFICATION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;

    }

    queryFindFormData() {
        let params = {
            "skillLevel":       this.findFormData.skillLevel,
            "skillDesc":        this.findFormData.skillDesc,
            "trainingTypeCode": this.findFormData.trainingTypeCode,
            "trainingType":     this.findFormData.trainingType,
            "skillClass":       this.findFormData.skillClass,
            "moduleType":       this.moduleType,
            "businessUnit":     this.userData.businessUnit
        };

        this.gridInfo.gridData = [];

        this.angularDataService.findSkillLevelList(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.skillLevelList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    clickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
        this.findFormGridComponent.getGridInstance().deselectAll();
    }

    clickCancel() {
        this.findFormComponent.hideFindForm();
        this.findFormGridComponent.getGridInstance().deselectAll();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.prepareGridInfo();
    }
}

type FindFormDataType = {
    skillLevel?: string;
    skillDesc?: string;
    trainingType?: string;
    skillClass?: string;
    trainingTypeCode?: string;
}

export type SkillLevelFindFormEvent = GInspSkillLevel[];// Missing CommonModule export
