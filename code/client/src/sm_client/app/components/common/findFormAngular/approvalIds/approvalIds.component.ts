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

@Component({
  selector: 'tip-approval-ids',
  templateUrl: './approvalIds.html'
})

export class ApprovalIdsComponent implements OnInit {
	@Input() lang: any;
    @Input() personOnlyFindForm: boolean;
    @Input() fromModuleScreen: any;
    @Input() parentType: any;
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
    newWhoResp: any;
    appGroup: any;
    reassignComntText: any;
    ccLoginId: any;
    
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
                "dataField": 'findFormValue',
                "caption":   this.lang.FIND_FORM_FIELD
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

    getAppIds() {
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
        });
    }

    reassign() {
        switch (this.fromModuleScreen) {
            case "NC":
            case "NC_APPROVALS":
            case "NC_APPROVALS_NO_DEFAULT":
                this.parentScope.reassignNc(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
            case "CH":
            case "CH_APPROVALS":
                this.parentScope.reassignCh(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
            case "CA":
                this.parentScope.reassignCa(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
            case "AM":
                this.parentScope.reassignAm(this.newWhoResp, this.reassignComntText);
                break;
            case "SI":
                this.parentScope.reassignSi(this.newWhoResp, this.reassignComntText);
                break;
            case "DM_CATEGORY_APPROVALS_NOTIFICATION":
                this.parentScope.reassignPersonGroup(this.newWhoResp, this.reassignComntText);
                break;
            case "PLANNING_APPROVAL_TYPE":
                this.parentScope.reassignPersonGroup(this.newWhoResp, this.reassignComntText);
                break;
            case "MASS_CA_NC_COMM":
                this.parentScope.setAssignToValue(this.newWhoResp);
                break;
            case "APQ":
                this.parentScope.reassignApq(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
            case "RSK":
                this.parentScope.reassignRsk(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
            case "FME":
                this.parentScope.reassignFme(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
            case "CM":
                this.parentScope.reassignCm(this.newWhoResp, this.reassignComntText, this.ccLoginId);
                break;
        }
    }

    approvalIdsOkClick() {
        let assigneeRowData:any = this.findFormGridComponent.getSelectedRows();
        this.findFormComponent.hideFindForm();
        if (assigneeRowData) {
            this.newWhoResp = assigneeRowData.loginid;
            switch (this.fromModuleScreen) {
                case "NC_APPROVALS":
                case "NC_APPROVALS_NO_DEFAULT":
                    if (this.parentScope.addApprovalGrp || this.parentScope.isCreateApprovalGroup) {
                        this.parentScope.createNCApprovalGroup(this.newWhoResp, this.appGroup.approvalGroup);
                    }
                    break;
                case "CH_APPROVALS":
                    if (this.parentScope.addApprovalGrp || this.parentScope.isCreateApprovalGroup) {
                        this.parentScope.createCHApprovalGroup(this.newWhoResp, this.appGroup.approvalGroup);
                    }
                    break;
                case "CA_APPROVALS":
                case "CA_APPROVALS_NO_DEFAULT":
                    if (this.parentScope.addApprovalGrp || this.parentScope.isCreateApprovalGroup) {
                        this.parentScope.createCAApprovalGroup(this.newWhoResp, this.appGroup.approvalGroup);
                    }
                    break;
                case "MASS_CA_NC_COMM":
                    this.parentScope.setAssignToValue(this.newWhoResp);
                    break;
                case "RI_ASSIGN":
                    this.parentScope.approvalGroupFindFormGridClickOK(assigneeRowData);
                    break;
                default:
                    this.reassign();
                    break;
            }
        }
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