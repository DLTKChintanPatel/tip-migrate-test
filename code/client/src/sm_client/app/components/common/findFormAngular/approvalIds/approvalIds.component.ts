import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { GApprGroups } from 'src/sm_client/app/common/dataservice/domain/gApprGroups.model';

@Component({
  selector: 'tip-approval-ids',
  templateUrl: './approvalIds.html'
})

export class ApprovalIdsComponent implements OnInit {
	@Input() lang: any;
    @Input() personOnlyFindForm: boolean;
    @Input() fromModuleScreen: string;
    @Input() parentType: string;
    @Input() showCCLoginFld: boolean;
    @Input() parentScope: any;
    @Input() isApproval: boolean;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    findFormData: FindFormDataType;
    dataService: DataService;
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
            "gridContainer":    'approvalIdsGridContainer',
            "gridConfig":       new FindFormGridUtils().getDefaultFindFormGridConfig(this.gridInfo.gridContainer, this.getGridColumns(), 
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
                "caption":   this.lang.LOGIN_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "caption":   this.lang.FIRST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   this.lang.LAST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'personnelTitle',
                "caption":   this.lang.PERSONNEL_TITLE,
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "caption":   this.lang.TELEPHONE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'phoneExtension',
                "caption":   this.lang.TELEPHONE_NUMBER_EXTENSION,
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   this.lang.EMAIL,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   this.lang.BUSINESS_UNIT,
            },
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
                    let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridInfo.gridData = data.approvalGroupRelOverview;
                }
                resolve('');
            });
        });
    }

    approvalIdsOkClick() {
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
        this.findFormComponent.showFindForm();
        this.multiSelect = multiSelect ? multiSelect : false;
    }

    isOkDisable() {
        return !(this.gridInfo?.gridData?.length > 0);
    }
}

type FindFormDataType = {
    findFormValue?: string;
}