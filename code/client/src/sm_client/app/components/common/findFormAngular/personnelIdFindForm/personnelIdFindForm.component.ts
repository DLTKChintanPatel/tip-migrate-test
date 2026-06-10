import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../genericFindForm/findFormGrid/findFormGrid.utils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { FindFormGridInfo } from '../genericFindForm/findForm.types';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import * as lodash from 'lodash';
import { PersonnelIdResponseDTO } from 'src/sm_client/app/common/dataservice/dto/personnelIdResponseDTO.model';

@Component({
  selector: 'tip-personnel-id-find-form',
  templateUrl: './personnelIdFindForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent,        
        FormsModule
    ]
})

export class PersonnelIdFindFormComponent implements OnInit {
	lang = input<any>();
    @Input() title: string; // use this if custom modal title is required for some screens
    @Output() onOkClicked = new EventEmitter<PersonnelIdFindFormEvent>();

    multiSelect: boolean = false;
    findForm: PersonnelIdFindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<PersonnelIdResponseDTO> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    supplierMRUValues: any;
    ignoreFld: string;
    isInstructor: boolean;
    stateInfoService: StateInfoService;
    moduleName: string;
    allowOnlyDepartment: boolean = false;
	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, stateInfoService: StateInfoService) {
		this.findForm = {}
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.stateInfoService = stateInfoService;
	}

    ngOnInit(): void {
        this.prepareGridInfo();
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.ignoreFld = "";
        if (lodash.get(this.stateInfoService.getTransitionInfo(),"currentState","").includes("/app/accesscontrol/loginid")) {
            this.ignoreFld = "LOGINID";
        }
    }

    prepareGridInfo() {
		let gridContainer = 'personnelIdFindFormGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.personnelIdGridClickOK.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'personnelId',
                "caption":   this.lang()?.PERSONNEL_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   this.lang()?.LOGIN_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "caption":   this.lang()?.FIRST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   this.lang()?.LAST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'firstInitial',
                "caption":   this.lang()?.MIDDLE_INITIAL,
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   this.lang()?.DEPT_NUM,
            },
            {
                "alignment": 'center',
                "dataField": 'supervisor',
                "caption":   this.lang()?.SUPERVISOR,
            },
            {
                "alignment": 'center',
                "dataField": 'pisn',
                "caption":   this.lang()?.PERSONNEL_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'instructor',
                "caption":   this.lang()?.INSTRUCTOR,
            },
            {
                "alignment": 'center',
                "dataField": 'instructorType',
                "caption":   this.lang()?.INSTRUCTOR_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   this.lang()?.SUPPLIER,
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
        this.gridInfo.gridData = [];
        let params = {
            "personnelId":    this.findForm.personnelId,
            "loginId":        this.findForm.loginId,
            "firstName":      this.findForm.firstName,
            "lastName":       this.findForm.lastName,
            "deptNum":        this.findForm.deptNumber,
            "supervisor":     this.findForm.supervisor,
            "jobCode":        this.findForm.jobCode,
            "instructor":     this.isInstructor === true ? "T" : undefined,
            "instructorType": this.findForm.instructorType,
            "supplier":       this.findForm.supplier,
            "pIdExist":       this.findForm.pIdExist == true ? "T" : this.findForm.pIdExist == false ? "F" : undefined,
            "businessUnit":   this.userData.businessUnit,
            "ignoreFld":      this.ignoreFld
        };
        this.angularDataService.findPersonnelIdList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridInfo.gridData = data.personnelIdList;
                if (this.gridInfo.gridData) {
                    this.gridInfo.gridData.forEach(element => {
                        element.deptNum = lodash.toUpper(element.deptNum);
                    });
                }
                this.findFormComponent.navigateToListTab();
            }
        });
        this.findFormComponent.navigateToListTab();
    }

    personnelIdGridClickOK() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    personnelIdGridClickCancel() {
        this.findFormComponent.hideFindForm();
    }

    clearFields() {
        this.findForm = {};
        this.gridInfo.gridData = [];
    }

    showFindForm(multiSelect?: boolean, isInstructor?: boolean, moduleInfo?: ModuleInfo) {
        this.findFormComponent.showFindForm(this.findFormGridComponent.dataGrid, this.gridInfo?.rowSelectionKey);
        this.multiSelect = multiSelect ? multiSelect : false;
        this.isInstructor = isInstructor ? isInstructor: false;
        if(moduleInfo && moduleInfo.allowOnlyDepartment) {
            this.moduleName = moduleInfo.moduleName;
            this.allowOnlyDepartment = moduleInfo.allowOnlyDepartment;
            this.findForm.deptNumber = moduleInfo.deptNumber;
        }

    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
    shouldDisableDept () {
        return (this.moduleName == "TM" && this.allowOnlyDepartment);
    }
}

type PersonnelIdFindFormDataType = {
    personnelId?: string;
    loginId?: string;
    firstName?: string;
    lastName?: string;
    deptNumber?: string;
    supervisor?: string;
    jobCode?: string;
    instructorType?: string;
    supplier?: string;
    pIdExist?: boolean;
}

type ModuleInfo = {
    allowOnlyDepartment: boolean;
    moduleName: string;
    deptNumber: string;
}

export type PersonnelIdFindFormEvent = PersonnelIdResponseDTO[];// Missing CommonModule export
