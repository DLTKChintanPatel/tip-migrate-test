import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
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
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';

@Component({
  selector: 'tip-expired-skill-search-form',
  templateUrl: './expiredSkillSearchForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,
        FormsModule
    ]
})

export class ExpiredSkillSearchFormComponent implements OnInit {
	lang = input<any>();
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = true;
    findFormData: ExpiredSkillSearchFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    modalHeading: string;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    isOKDisabled: boolean;
    
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.findFormData = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
	}

    ngOnInit(): void {
        
    }

    ngAfterViewInit(): void {
        this.getExpiredSkillSearchListGridConfig();
    }

    initialize(skillLevel, description, businessUnit) {
        this.getExpiredSkillSearchListGridConfig();
        this.gridInfo.gridData = [];
        this.findFormData = {
            "skillLevel":    skillLevel,
            "lookAheadDays": 0,
            "businessUnit":  businessUnit,
            "description":   description
        };
        this.isOKDisabled = false;
    }

    getExpiredSkillSearchListGridConfig() {
		let gridContainer = 'expiredSkillSearchFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.expiredSkillSearchFormGridClickOK.bind(this)),
            "gridData":         []
        }

        if (this.multiSelect) {
            let dataGridInstance = this.findFormGridComponent.getGridInstance();
            dataGridInstance.option( 'selection.allowSelectAll', true);
            dataGridInstance.option( 'selection.showCheckBoxesMode', 'always');
        }

}

    getGridColumns() {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'personnelId',
                "caption":   this.lang()?.PERSONNEL_ID
            },
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   this.lang()?.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "caption":   this.lang()?.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   this.lang()?.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   this.lang()?.DEPARTMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supervisor',
                "caption":   this.lang()?.SUPERVISOR
            },
            {
                "alignment": 'center',
                "dataField": 'jobCode',
                "caption":   this.lang()?.JOB_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillObtained',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_SKILL_OBTAINED,
            },
            {
                "alignment": 'center',
                "dataField": 'dateSkillExpires',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_SKILL_EXPIRES
            },
            {
                "alignment": 'center',
                "dataField": 'dateExtended',
                "dataType":  'date',
                "caption":   this.lang()?.DATE_SKILL_EXTENDED

            },
            {
                "alignment": 'center',
                "dataField": 'reasonModified',
                "caption":   this.lang()?.REASON_MODIFIED
            }
        ];

        return columns;
    }

    findExpiredSkillSearchData() {
        this.findFormComponent.navigateToListTab();
        this.gridInfo.gridData = [];
        let params = {
            "skillLevel":    this.findFormData.skillLevel,
            "businessUnit":  this.findFormData.businessUnit,
            "lookAheadDays": this.findFormData.lookAheadDays
        };
        this.updateHeader(this.findFormData.lookAheadDays);
        this.angularDataService.getPersonnelIdWithExpiredSkill(params).subscribe(data =>{
            if (data?.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data?.expiredPersonnelIdList;
                if (this.gridInfo.gridData) {
                    this.gridInfo.gridData.forEach(item => {
                        item.dateSkillObtained = item.dateSkillObtained ? new Date(item.dateSkillObtained) : null;
                        item.dateSkillExpires = item.dateSkillExpires ? new Date(item.dateSkillExpires) : null;
                        item.dateExtended = item.dateExtended ? new Date(item.dateExtended) : null;
                    });
                    let dataGrid = this.findFormGridComponent.getGridInstance();
                    dataGrid.deselectAll();
                    dataGrid.selectRowsByIndexes([0]);
                }
                if (!this.gridInfo.gridData || !(this.gridInfo.gridData.length > 0) ) {
                    this.isOKDisabled = true;
                }
            }
        });

    }

    expiredSkillSearchFormGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    expiredSkillSearchGridClickCancel() {
        this.clearFields();
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findFormData = {};
        this.gridInfo.gridData = [];
    }

    updateHeader(numDays) {
        this.modalHeading = this.lang()?.FIND_PERSONNEL_WITH_EXPIRED_SKILL.replace("%1%", this.findFormData.skillLevel).replace("%2%", numDays || 0);
    }

    openExpiredSkillSearchForm(skillLevel?: string, description?: string, businessUnit?: string, selectionModeMultiple?: boolean) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.initialize(skillLevel, description, businessUnit);
        this.updateHeader(0);
        if ( selectionModeMultiple ) {
            if ( selectionModeMultiple == true ) {
                this.multiSelect = true;
            } else {
                this.multiSelect = false;
            }
        } else {
            this.multiSelect = false;
        }
        this.findExpiredSkillSearchData();
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type ExpiredSkillSearchFormDataType = {
    skillLevel?: string;
    lookAheadDays?: number;
    businessUnit?: string;
    description?: string;
}// Missing CommonModule export
