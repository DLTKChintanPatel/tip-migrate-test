import { Component, EventEmitter, Input, OnInit, Output, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { FindFormGridUtils } from '../findForm/findFormGrid/findFormGrid.utils';
import DataService from '../../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import Enums from '../../enums';
import { FindFormGridInfo } from '../findForm/findForm.types';
import { FindFormComponent } from '../findForm/findForm.component';
import { FindFormGridComponent } from '../findForm/findFormGrid/findFormGrid.component';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { PersonApprovalGroupFindFormComponent } from '../../../common/findFormAngular/personApprovalGroupFindForm/personApprovalGroupFindForm.component';
import { ApprovalIdsComponent } from '../approvalIds/approvalIds.component';
import lodash from 'lodash';


@Component({
  selector: 'tip-document-reassignment',
  templateUrl: './documentReassignment.html'
})

export class DocumentReassingmentComponent implements OnInit {
	@Input() lang: any;
    @Input() personOnlyFindForm: boolean;
    @Input() fromModuleScreen: any;
    @Input() parentType: any;
    @Input() showCCLoginFld: boolean;
    @Input() parentScope: any;
    @Input() isApproval: boolean;
    @Output() onOkClicked= new EventEmitter<any[]>();
    multiSelect: boolean = false;
    dataService: DataService;
    angularDataService: AngularDataService;
    userData: any;
    messageDialogBoxService: MessageDialogBoxService;
    gridInfo: FindFormGridInfo<any> = {};
    @ViewChild(FindFormComponent) findFormComponent : FindFormComponent;
    @ViewChild(PersonApprovalGroupFindFormComponent) personApprovalGroupFindFormComponent : PersonApprovalGroupFindFormComponent;
    @ViewChild(ApprovalIdsComponent) approvalIdsComponent : ApprovalIdsComponent;
    @ViewChild('reassignModel', { static: false }) reassignModel: ElementRef;
    isNewAssigneeValid: boolean;
    errorShow: boolean;
    showReassignCommentRequired: boolean;
    defaultContacts: any;
    newWhoResp: any;
    isFromCC: any;
    appGroup: any;
    assigneeFindForm: {};
    assigneeRowData: {};
    assigneeListGridData: {};
    hideSearchOn: boolean;
    searchBy: string;
    ccLoginId: any;
    reassignComntText: any;
    warningMessage: any;
    selectContact: any;
    moduleName: string;
    
	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
        this.dataService = dataService;
        this.userData = dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.moduleName = "YTTRT";
	}

    ngOnInit(): void {
        this.isNewAssigneeValid = false;
        this.errorShow = false;
        this.showReassignCommentRequired = false;
        this.funcModule = this.fromModuleScreen;
    }

    ngAfterViewInit() {
        ($(this.reassignModel.nativeElement).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
        ($(this.reassignModel.nativeElement).find('.modal-dialog') as any).draggable({ "handle": '.modal-header' });
        $('#reassignModel').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
    }

    loadContacts() {
        this.defaultContacts = this.parentScope.defaultContacts;
        if (!this.newWhoResp && this.defaultContacts && this.defaultContacts.length > 0) {
            this.newWhoResp = this.defaultContacts[0].id;
            this.isNewAssigneeValid = true;
        }
        return true;
    }
    isSingleCase(value) {
        if (value == value.toUpperCase()) {
            return null;
        } else if (value == value.toLowerCase()) {
            return null;
        } else {
            return this.lang.INVALID_MIXED;
        }
    }
    validateAssignee() {
        return new Promise<string>((resolve)=>{
            if (!this.isFromCC) {
                let params = {
                    "loginId": this.newWhoResp,
                };
                //check for mixed case, which is instant fail without the need for a server call.
                let msg = this.isSingleCase(this.newWhoResp);
                if (msg) {
                    // parentScope.warningMessage = msg;
                    $("#newAssigneeId").css("border-color", "red");
                    this.isNewAssigneeValid = false;
                    this.errorShow = true;
                    this.messageDialogBoxService.show(msg, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.angularDataService.validateAssignToData(params, true).subscribe(data => {
                        if (data.message) {
                            this.parentScope.warningMessage = data.message;
                            $("#newAssigneeId").css("border-color", "red");
                            this.isNewAssigneeValid = false;
                            this.errorShow = true;
                            this.messageDialogBoxService.show(data.message, new Enums().MESSAGE_DIALOG_BOX.OK);
                        } else {
                            $("#newAssigneeId").css("border-color", "");
                            this.appGroup = data.appGroup;
                            this.isNewAssigneeValid = true;
                            this.errorShow = false;
                        }
                        resolve('');
                    });
                }
            } else {
                resolve('');
            }
        });
    }

    clearAllAssigneeInfo(isFromCC) {
        this.assigneeFindForm = {};
        this.assigneeRowData = {};
        this.assigneeListGridData = {};
        this.appGroup = null;
        this.newWhoResp = isFromCC ? this.newWhoResp : null;
    }

    findAssignee(isFromCC) {
        this.clearAllAssigneeInfo(isFromCC);
        ($(this.reassignModel.nativeElement) as any).modal('hide');
        this.personApprovalGroupFindFormComponent.showFindForm();
        this.isFromCC = false;
        this.hideSearchOn = false;
        if (isFromCC) {
            this.searchBy = "person";
            this.hideSearchOn = true;
            this.isFromCC = true;
        }
    }
    validateCC() {
        let params = {
            "loginId": this.ccLoginId,
        };
        //check for mixed case, which is instant fail without the need for a server call.
        let msg = this.isSingleCase(this.ccLoginId);
        if (msg) {
            $("#ccLoginId").css("border-color", "red");
            this.isNewAssigneeValid = false;
            this.messageDialogBoxService.show(msg, new Enums().MESSAGE_DIALOG_BOX.OK);
        } else {
            return this.dataService.validateAssignToData(params, true).then(data => {
                if (data.data.message) {
                    $("#ccLoginId").css("border-color", "red");
                    this.isNewAssigneeValid = false;
                    this.messageDialogBoxService.show(data.message, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    $("#ccLoginId").css("border-color", "");
                    // this.appGroup = data.data.appGroup;
                    this.isNewAssigneeValid = this.newWhoResp ? true : false;
                }
            });
        }
    }
    commentTextChanged() {
        if ((this.fromModuleScreen == "NC" && this.parentScope.ncType.reasCmntPrmpt == 'T') || (this.fromModuleScreen == "CH" && this.parentScope.chType.reasCmntPrmpt == 'T') || (this.fromModuleScreen == "CA" && this.parentScope.caType.reasCmntPrmpt == 'T')) {
            if (this.userData.restrictSupplier) {
                if (this.reassignComntText) {
                    this.isNewAssigneeValid = true;
                } else {
                    this.isNewAssigneeValid = false;
                }
            } else {
                if (this.reassignComntText) {
                    if (this.newWhoResp) {
                        this.isNewAssigneeValid = true;
                    } else {
                        this.isNewAssigneeValid = false;
                    }
                } else {
                    this.isNewAssigneeValid = true;
                }
            }
        }
    }
    reassignCmntCancelClick() {
        this.reassignComntText = "";
        this.newWhoResp = "";
        this.isNewAssigneeValid = false;
        this.errorShow = false;
        this.ccLoginId = "";
        this.isFromCC = false;
        $("#newAssigneeId").css("border-color", "");
        ($(this.reassignModel.nativeElement) as any).modal('hide');
        if (this.fromModuleScreen == "MASS_CA_NC_COMM" || this.fromModuleScreen == "APQ" || this.fromModuleScreen == "FME" || this.fromModuleScreen == "CM") {
            this.parentScope.cancelReassignModal();
        } else if (this.parentScope.cancelReassignModal) {
            this.parentScope.cancelReassignModal();
        }
        ($(this.reassignModel.nativeElement) as any).modal('hide');
    }
    reassignCmntOkClick() {
        this.showReassignCommentRequired = false;
        $("#reassignCmntTextArea").css("border-color", "");
        if (this.fromModuleScreen == "NC" && this.parentScope.ncType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        } else if (this.fromModuleScreen == "CH" && this.parentScope.chType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        } else if (this.fromModuleScreen == "CA" && this.parentScope.caType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                this.showReassignCommentRequired = true;
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        } else if (this.fromModuleScreen == "APQ" && this.parentType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                this.showReassignCommentRequired = true;
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        } else if (this.fromModuleScreen == "RSK" && this.parentType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                this.showReassignCommentRequired = true;
                if (this.parentType.reasCmntPrmpt == 'T') {
                    this.warningMessage = this.lang.PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING;
                    this.messageDialogBoxService.show(this.warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                }
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        } else if (this.fromModuleScreen == "FME" && this.parentType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                this.showReassignCommentRequired = true;
                if (this.parentType.reasCmntPrmpt == 'T') {
                    this.warningMessage = this.lang.PLEASE_ENTER_A_COMMENT_BEFORE_CONTINUING;
                    this.messageDialogBoxService.show(this.warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                }
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        } else if (this.fromModuleScreen == "CM" && this.parentType.forceReassignComment == 'T') {
            if (!this.reassignComntText || this.reassignComntText.length == 0) {
                this.showReassignCommentRequired = true;
                $("#reassignCmntTextArea").css("border-color", "red");
                return;
            }
        }
        if (!this.userData.restrictSupplier && !this.newWhoResp) {
            $("#newAssigneeId").css("border-color", "red");
            this.errorShow = true;
            return;
        }

        ($(this.reassignModel.nativeElement) as any).modal('hide');
        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
            this.getAppIds();
        } else {
            this.reassign();
        }
    }

    funcModule(funcModule: any) {
        throw new Error('Method not implemented.');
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

    clearFieldsForAssigneeFindForm() {
        this.assigneeFindForm = {};
        this.assigneeRowData = {};
        this.assigneeListGridData = {};
    }


    assigneeGridClickOK(rows) {
        let assigneeRowData = rows[0];
        let multiResults = [];
        if (assigneeRowData) {
           // this.personApprovalGroupFindFormComponent.hideFindForm();
            if (this.searchBy == "apprGroup" && assigneeRowData.apprGrp ) {
                for (let i = 0; i < rows.length; i++) {
                    let row = rows[i];
                    multiResults.push({ "approver": row.apprGrp, "businessUnit": row.businessUnit });
                }
                this.newWhoResp = assigneeRowData.apprGrp;
            } else {
                for (let i = 0; i < rows.length; i++) {
                    let row = rows[i];
                    multiResults.push({ "approver": row.loginId, "businessUnit": row.businessUnit });
                }
                if (this.isFromCC) {
                    this.ccLoginId = assigneeRowData.loginId;
                    $("#ccLoginId").css("border-color", "");
                    this.isNewAssigneeValid = this.newWhoResp ? true : false;
                } else {
                    this.newWhoResp = assigneeRowData.loginId;
                }
            }
            if (this.fromModuleScreen.startsWith("QB-")) {
                this.parentScope.approvalGroupFindFormGridClickOK(multiResults);
                return;
            }
            this.validateAssignee().then( () => {
                $("#newAssigneeId").css("border-color", "");
                this.errorShow = false;
                if (this.fromModuleScreen == "AM_IDENTIFICATION" || this.fromModuleScreen == "GT_PROCESS") {
                    this.parentScope.setValueFromAssigneeFindForm(this.newWhoResp);
                    // angular.element('#findAssigneeModel').modal('hide');
                } else if (this.fromModuleScreen == 'LOGIN_OR_APPROVAL_GROUP' || this.parentScope.isAddingApprovalGroupRelation) {
                    // let dataGridApp = getGridInstance(this.assigneeListGridContainer);
                    // let selectedRows = dataGridApp.getSelectedRowsData();
                    this.parentScope.approvalGroupFindFormGridClickOK(assigneeRowData);
                } else if (this.parentScope.isCreateApprovalGroup) {
                    if (this.fromModuleScreen == "CA_APPROVALS" || this.fromModuleScreen == "CA_APPROVALS_NO_DEFAULT") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            this.parentScope.createCAApprovalGroup(this.newWhoResp);
                        }
                    } else if (this.fromModuleScreen == "NC_APPROVALS" || this.fromModuleScreen == "NC_APPROVALS_NO_DEFAULT") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            this.parentScope.createNCApprovalGroup(this.newWhoResp);
                        }
                    } else if (this.fromModuleScreen == "CH_APPROVALS") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            this.parentScope.createCHApprovalGroup(this.newWhoResp, this.newWhoResp);
                        }
                    }
                } else if (this.parentScope.addApprovalGrp) {
                    if (this.fromModuleScreen == "CA_APPROVALS" || this.fromModuleScreen == "CA_APPROVALS_NO_DEFAULT") {
                        this.parentScope.createCAApprovalGroup(this.newWhoResp);
                    } else if (this.fromModuleScreen == "NC_APPROVALS" || this.fromModuleScreen == "NC_APPROVALS_NO_DEFAULT") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            this.parentScope.createNCApprovalGroup(this.newWhoResp);
                        }
                    } else if (this.fromModuleScreen == "CH_APPROVALS") {
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppIds();
                        } else {
                            this.parentScope.createCHApprovalGroup(this.newWhoResp, this.newWhoResp);
                        }
                    } else if (this.fromModuleScreen == "DM_APPROVALS") {
                        this.parentScope.approvalGroupClickOk(this.newWhoResp);
                    } else if (this.fromModuleScreen == "APQ_APPROVAL") {
                        this.parentScope.createApqApprovalGroup(this.newWhoResp);
                    } else if (this.fromModuleScreen == "FME_APPROVAL") {
                        this.parentScope.createFmeApprovalGroup(this.newWhoResp);
                    } else if (this.fromModuleScreen == "CM_APPROVAL") {
                        this.parentScope.createCmApprovalGroup(this.newWhoResp);
                    } else if (this.fromModuleScreen == "RSK_APPROVAL") {
                        this.parentScope.createRskApprovalGroup(this.newWhoResp);
                    }
                } else if (this.fromModuleScreen == "NC_TYPE_APPR" || this.fromModuleScreen == 'ESC_LIMIT_EXC_CONTACT' || this.fromModuleScreen == "LOGIN_ID" || this.fromModuleScreen == "DM_TYPE_APPR" || this.fromModuleScreen == "PLANNING_APPROVAL_TYPE" || this.fromModuleScreen == "DM_RELEASE") {
                    // angular.element('#findAssigneeModel').modal('hide');
                    this.parentScope.approvalGroupClickOk(this.newWhoResp);
                } else if (this.fromModuleScreen == "APPROVAL_FIND_FORM") {
                    // angular.element('#findAssigneeModel').modal('hide');
                    this.parentScope.approvalGroupClickOk(assigneeRowData);
                } else if (this.fromModuleScreen == 'RI') {
                    this.parentScope.approvalGroupFindFormGridClickOK(assigneeRowData);
                    // angular.element('#findAssigneeModel').modal('hide');
                } else if (this.fromModuleScreen == 'RI_ASSIGN') {
                    if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                        this.getAppIds();
                    } else {
                        this.parentScope.approvalGroupFindFormGridClickOK(assigneeRowData);
                        // angular.element('#findAssigneeModel').modal('hide');
                    }
                } else if (this.fromModuleScreen == 'DM_VOID_DOCUMENT' || this.fromModuleScreen == 'FME_VOID_DOCUMENT' || this.fromModuleScreen == "CA_TYPE" || this.fromModuleScreen == "CM_TYPE") {
                    this.parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else if (this.fromModuleScreen == 'DM') {
                    this.parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else if (this.fromModuleScreen == 'DM_OWNER') {
                    this.parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else if (this.fromModuleScreen == "MASS_DOC_REASSIGNMENT" || this.fromModuleScreen == "DM_ESC") {
                    let assignedToValue = "";
                    if (assigneeRowData) {
                        if (this.searchBy == "person") {
                            assignedToValue = assigneeRowData.loginId;
                        } else if (this.searchBy == "apprGroup") {
                            assignedToValue = assigneeRowData.apprGrp;
                        }
                    }
                    this.parentScope.approvalGroupFindFormGridClickOK(assignedToValue);
                    // angular.element('#findAssigneeModel').modal('hide');
                } else if (this.fromModuleScreen == "DM_DEPT_TO_APPROVAL") {
                    this.parentScope.approverFindFormGridClickOK(multiResults);
                    // angular.element('#findAssigneeModel').modal('hide');
                } else if (this.fromModuleScreen == "NC_TYPE_FIELD") {
                    this.parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else if (this.fromModuleScreen == "DM_CATEGORY_APPROVALS_NOTIFICATION") {
                    this.parentScope.reassignPersonGroup(this.newWhoResp);
                } else if (this.fromModuleScreen == "SINGLE_LOGIN_OR_APPROVAL_GROUP") {
                    this.parentScope.approvalGroupFindFormGridClickOK(this.newWhoResp);
                } else {
                    if (this.newWhoResp) {
                        this.isNewAssigneeValid = true;
                    }
                    // angular.element('#findAssigneeModel').modal('hide');
                    ($(this.reassignModel.nativeElement) as any).modal('show');
                    this.isFromCC = false;
                }
                this.clearFieldsForAssigneeFindForm();
            } );
        }
    }

    assigneeGridClickCancel() {
        this.showFindForm();
    }
    getAppIds() {
        this.approvalIdsComponent.getAppIds();
        this.approvalIdsComponent.showFindForm();
    }

    clearFields() {
        this.newWhoResp = "";
        this.ccLoginId = "";
        this.reassignComntText = "";
        this.isNewAssigneeValid = false;
        this.errorShow = false;
        this.isFromCC = false;
    }

    showFindForm(multiSelect?: boolean) {
        ($(this.reassignModel.nativeElement) as any).modal('show');
        this.multiSelect = multiSelect ? multiSelect : false;

        this.personOnlyFindForm = false;
        if (this.userData.restrictSupplier) {
            this.personOnlyFindForm =   true;
            this.defaultContacts = this.parentScope.this.defaultContacts;
            if (this.defaultContacts && this.defaultContacts.length > 0) {
                this.selectContact = this.defaultContacts[0].id;
            }
        }
        this.parentType = this.parentType ? lodash.cloneDeep(this.parentType) : {};
        this.showCCLoginFld = false;
        this.clearFields();
        let modules = [ 'NC', 'CA', 'APQ', 'RSK', 'FME', 'CH', 'CM' ];
        if (modules.includes(this.fromModuleScreen)) {
            this.showCCLoginFld = this.showCCLoginFld ? true : false;
        }
        setTimeout(() => {
            this.showReassignCommentRequired = false;
        }, 0);
        this.findAssignee(false);
        $("#reassignCmntTextArea").css("border-color", "");
        switch (this.fromModuleScreen) {
            case "NC":
                if (this.parentScope.ncType.reasCmntPrmpt != 'T') {
                    $('#commentSection').hide();
                } else {
                    $('#commentSection').show();
                }
                break;
            case "NC_TYPE_FIELD":
                $('#commentSection').hide();
                break;
            case "CA":
                if (this.parentScope.caType.reasCmntPrmpt != 'T') {
                    $('#commentSection').hide();
                } else {
                    $('#commentSection').show();
                }
                break;
            case "CH":
                if (this.parentScope.chType.reasCmntPrmpt != 'T') {
                    $('#commentSection').hide();
                } else {
                    $('#commentSection').show();
                }
                break;
            case "APQ":
                if (this.parentType.reasCmntPrmpt == 'T') {
                    $('#commentSection').show();
                } else {
                    $('#commentSection').hide();
                }
                break;
            case "RSK":
                if (this.parentType.reasCmntPrmpt == 'T') {
                    $('#commentSection').show();
                } else {
                    $('#commentSection').hide();
                }
                break;
            case "FME":
                if (this.parentType.reasCmntPrmpt == 'T') {
                    $('#commentSection').show();
                } else {
                    $('#commentSection').hide();
                }
                break;
            case "CM":
                if (this.parentType.reasCmntPrmpt == 'T') {
                    $('#commentSection').show();
                } else {
                    $('#commentSection').hide();
                }
                break;
            case "AM":
            case "SI":
            case "RI":
            case "DM":
            case "MASS_CA_NC_COMM":
            case "DM_CATEGORY_APPROVALS_NOTIFICATION":
                $('#commentSection').hide();
                break;
            default:
                break;
        }
    }


    approvalIdsOkClick(data) {
        let assigneeRowData = data[0];
        if (assigneeRowData) {
            // angular.element('#approvalIds').modal('hide');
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
}

// type DMNumberFindFormDataType = {
//     dmsn?: number;
//     docTitle?: string;
//     dmTypeCode?: string;
//     dmCategory?: string;
//     dmReferenceDoc?: string;
//     factoryCode?: string;
//     location?: string;
//     keyword?: string;
// }