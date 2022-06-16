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
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';

@Component({
  selector: 'tip-skill-level-find-form',
  templateUrl: './skillLevelFindForm.html'
})

export class SkillLevelFindFormComponent implements OnInit {
	@Input() lang: any;
    @Input() moduleType: string = null;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<GInspSkillLevel> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    
	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
		this.findFormData = {}
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        this.prepareGridInfo()
    }

    prepareGridInfo() {
        this.gridInfo = {
            "gridContainer":    'skillLevelFindFormGridContainer',
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(this.gridInfo.gridContainer, this.getGridColumns(), 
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
                "caption":   this.lang.SKILL_LEVEL,
            },
            {
                "alignment": 'center',
                "dataField": 'skillDesc',
                "caption":   this.lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToAm',
                "caption":   this.lang.APPLIES_TO_AM,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCa',
                "caption":   this.lang.APPLIES_TO_CA,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToGt',
                "caption":   this.lang.APPLIES_TO_GT,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToIp',
                "caption":   this.lang.APPLIES_TO_IP,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToNc',
                "caption":   this.lang.APPLIES_TO_NC,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToRi',
                "caption":   this.lang.APPLIES_TO_RI,
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToSn',
                "caption":   this.lang.APPLIES_TO_SN,
            },
            {
                "alignment": 'center',
                "dataField": 'trainingTypeCode',
                "caption":   this.lang.TRAINING_TYPE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'trainingType',
                "caption":   this.lang.TRAINING_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'skillClass',
                "caption":   this.lang.SKILL_CLASSIFICATION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT,
            },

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

        console.log(params, "params");

        this.gridInfo.gridData = [];

        this.angularDataService.findSkillLevelList(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.YESNO);
            } else {
                this.gridInfo.gridData = data.skillLevelList;
                this.findFormComponent.navigateToListTab();
            }
        });
    }

    clickOK() {
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows())
        this.findFormComponent.hideFindForm();
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }

    clickCancel() {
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

type FindFormDataType = {
    skillLevel?: string;
    skillDesc?: string;
    trainingType?: string;
    skillClass?: string;
    trainingTypeCode?: string;
}