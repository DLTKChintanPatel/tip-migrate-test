import { Component, EventEmitter, Input, OnInit, Output, ViewChild, input } from "@angular/core";
import { FindFormButtonRowComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormButtonRow/findFormButtonRow.component';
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
import { GApprGroups } from 'src/sm_client/app/common/dataservice/domain/gApprGroups.model';

@Component({
  selector: 'tip-approval-ids',
  templateUrl: './approvalIds.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        FindFormComponent,
        FindFormGridComponent,
        FindFormButtonRowComponent
    ]
})

export class ApprovalIdsComponent implements OnInit {
	lang = input<any>();
    @Input() fromModuleScreen: string;
    @Input() isApproval: boolean;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(FindFormGridComponent) findFormGridComponent : FindFormGridComponent;
    newWhoResp: string;
    appGroup: GApprGroups;
    reassignComntText: string;
    ccLoginId: string;
    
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
		let gridContainer = 'approvalIdsGridContainer';
        this.gridInfo = {
            "gridContainer":    gridContainer,
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(gridContainer, this.getGridColumns(), 
                                            this.multiSelect, this.approvalIdsOkClick.bind(this)),
            "gridData":         []
        }
    }

    getGridColumns() {
        // Add grid columns here
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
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
                "dataField": 'personnelTitle',
                "caption":   this.lang()?.PERSONNEL_TITLE,
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "caption":   this.lang()?.TELEPHONE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'phoneExtension',
                "caption":   this.lang()?.TELEPHONE_NUMBER_EXTENSION,
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   this.lang()?.EMAIL,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang()?.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    getModuleForScreenName(moduleScreenName) {
        let result = "";
        switch (moduleScreenName) {
            case "NC_TYPE_FIELD":
                result = 'NC';
                break;
            default:
                result = moduleScreenName;
        }
        return result;
    }

    getAppIds(appGroup?) {
        return new Promise<string>((resolve)=>{ 
            if (appGroup) this.appGroup = appGroup;
            this.gridInfo.gridData = [];

            let params = {
                "approvalGroup": this.appGroup.approvalGroup,
                "businessUnit":  this.userData.businessUnit,
                "module":        this.getModuleForScreenName(this.fromModuleScreen),
                "approval":      this.isApproval
            };
            this.angularDataService.getApprGroupsIds(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.approvalGroupRelOverview;
                }
                resolve('');
            });
        });
    }

    approvalIdsOkClick() {
        this.findFormComponent.hideFindForm();
        this.onOkClicked.emit(this.findFormGridComponent.getSelectedRows());
    }

    approvalIdsCancelClick() {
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

type FindFormDataType = {
    findFormValue?: string;
}// Missing CommonModule export
