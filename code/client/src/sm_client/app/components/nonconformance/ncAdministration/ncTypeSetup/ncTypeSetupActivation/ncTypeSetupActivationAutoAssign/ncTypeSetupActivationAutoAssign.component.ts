// LINT_TAG 6714C8DFAFB59226C5D70280A272D47AC12D25BDBFFCD4097D8D72F1E1EDCBC6
'use strict';
// import $log from 'hlog';
// import ncTypeSetupController from '../../ncTypeSetup.component';
// import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
// import { openPersonApprovalGroupModal } from '../../../../../common/reassigneeFindForm/reassigneeFindForm.controller';

import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupActivationAutoAssignService } from './ncTypeSetupActivationAutoAssign.service';
import { NcTypeSetupService } from '../../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../../ncTypeSetupCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';

@Component({
	selector: 'nc-type-setup-activation-general',
	templateUrl: './ncTypeSetupActivationAutoAssign.html'
  })
export class NcTypeSetupActivationAutoAssign extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    domain: NcTypeSetupDomain;
    prcOptions: any[];
    nmpOptions: any[];
    findFormField: string;
    screenIsViewOnly: boolean;
    revDate: any;
    reassignFindFormSettings: any;
    messageDialogBoxService: MessageDialogBoxService;
    warningOkAction: Function;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindFormComponent: ReassigneeFindFormComponent;

    constructor(ncTypeSetupActivationAutoAssignService: NcTypeSetupActivationAutoAssignService, 
        ncTypeSetupDomain: NcTypeSetupDomain, ncTypeSetupService: NcTypeSetupService, public uiRouter : UIRouter, 
        public tipSharedService: TipSharedService) {
        super("ncTypeSetupActivationAutoAssign", ncTypeSetupService, ncTypeSetupDomain, uiRouter, tipSharedService);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();

        this.manageScreenAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.dataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.manageScreenAccess();
        });

        this.reassignFindFormSettings = {
            "fromModule": 'NC_TYPE_FIELD',
            "approvalOnly": false 
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    autoAssignAuthorSprEdit(val) {
        this.domain.setEditedNcType('autoAssignAuthorSpr', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltSupvr', '');
            this.domain.setNcTypeAndEditedType('dfltSupvrCc', '');
        }
    }
    autoAssignBuyerSprEdit(val) {
        this.domain.setEditedNcType('autoAssignBuyerSpr', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltSupvr', '');
            this.domain.setNcTypeAndEditedType('dfltSupvrCc', '');
        }
    }
    autoAssignPlannerSprEdit(val) {
        this.domain.setEditedNcType('autoAssignPlannerSpr', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltSupvr', '');
            this.domain.setNcTypeAndEditedType('dfltSupvrCc', '');
        }
    }

    autoAssignAuthorWcaEdit(val) {
        this.domain.setEditedNcType('autoAssignAuthorWca', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWca', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcaCc', '');
        }
    }
    autoAssignBuyerWcaEdit(val) {
        this.domain.setEditedNcType('autoAssignBuyerWca', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWca', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcaCc', '');
        }
    }
    autoAssignPlannerWcaEdit(val) {
        this.domain.setEditedNcType('autoAssignPlannerWca', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWca', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcaCc', '');
        }
    }

    autoAssignAuthorWpdEdit(val) {
        this.domain.setEditedNcType('autoAssignAuthorWpd', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpdCc', '');
        }
    }
    autoAssignBuyerWpdEdit(val) {
        this.domain.setEditedNcType('autoAssignBuyerWpd', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpdCc', '');
        }
    }
    autoAssignPlannerWpdEdit(val) {
        this.domain.setEditedNcType('autoAssignPlannerWpd', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWpdCc', '');
        }
    }

    autoAssignAuthorWdEdit(val) {
        this.domain.setEditedNcType('autoAssignAuthorWd', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWdCc', '');
        }
    }
    autoAssignBuyerWdEdit(val) {
        this.domain.setEditedNcType('autoAssignBuyerWd', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWdCc', '');
        }
    }
    autoAssignPlannerWdEdit(val) {
        this.domain.setEditedNcType('autoAssignPlannerWd', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWd', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWdCc', '');
        }
    }

    autoAssignAuthorWclEdit(val) {
        this.domain.setEditedNcType('autoAssignAuthorWcl', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcl', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWclCc', '');
        }
    }
    autoAssignBuyerWclEdit(val) {
        this.domain.setEditedNcType('autoAssignBuyerWcl', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcl', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWclCc', '');
        }
    }
    autoAssignPlannerWclEdit(val) {
        this.domain.setEditedNcType('autoAssignPlanner', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcl', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWclCc', '');
        }
    }
    autoAssignTaskplanWclEdit(val) {
        this.domain.setEditedNcType('autoAssignTaskplan', val);
        if (val == 'T') {
            this.domain.setNcTypeAndEditedType('dfltApprGrpWcl', '');
            this.domain.setNcTypeAndEditedType('dfltApprGrpWclCc', '');
        } if (val == 'F') {
            this.domain.autoAssignTaskplanWclEdit();
        }
    }

    loginIdFindFormModalOpen(field) {
        this.findFormField = field;
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(fieldValue) {
        if (fieldValue[0].loginId != '') {
            this.domain.setNcTypeAndEditedType(this.findFormField, fieldValue[0].loginId);
        }
    }

    validateLoginId(field) {
        if (this.domain.ncType[field]) {
            let params = {
                "loginId": this.domain.ncType[field],
            };
            this.dataService.validateAssignToData(params, true).then(result => {
                if (result.data.message) {
                    let warningMessage = this.getVariMessage(result.data.message);
                    this.messageDialogBoxService.show(result.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.ncType[field] = lodash.cloneDeep(this.domain.originalNcType[field]);
                }
            });
        }
    }

    openReassignFindForm(field) {
        this.findFormField = field;
        this.reassigneeFindFormComponent.showPersonApprovalFindForm();
    }

    approvalGroupFindFormGridClickOK(newAssignee) {
        if (newAssignee != "") {
            this.domain.setNcTypeAndEditedType(this.findFormField, newAssignee);
        }
    }

    cleanup ( eventType, transitionInfo ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
