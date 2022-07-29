// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { TmSkillsExpirationService } from './tmSkillsExpiration.service';
import { TmReportsDomain } from '../tmReports.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipDownloadFileComponent } from '../../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { SkillLevelFindFormComponent } from '../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { PersonnelIdFindFormComponent } from '../../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component';
import { LoginIdFindFormComponent } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import moment from 'moment';
import { TmReportsCommonController } from '../tmReportsCommon.controller';

@Component({
    selector: 'tm-skills-expiration',
    templateUrl: './tmSkillsExpiration.html'
})
export class TmSkillsExpiration extends TmReportsCommonController implements OnInit, OnDestroy {
    tmSkillsExpirationService: TmSkillsExpirationService;
    dataService: DataService;
    domain: TmReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newTmReportsRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(SkillLevelFindFormComponent) skillLevelFindFormComponent: SkillLevelFindFormComponent;
    @ViewChild(PersonnelIdFindFormComponent) personnelIdFindFormComponent: PersonnelIdFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    screenIsViewOnly: boolean;
    isSupervisorFindForm: boolean;

    constructor(tmSkillsExpirationService: TmSkillsExpirationService, dataService: DataService,
        tmReportsDomain: TmReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('tmSkillsExpiration',tmSkillsExpirationService, dataService, messageDialogBoxService, uiRouter, tmReportsDomain, tipSharedService);

        this.tmSkillsExpirationService = tmSkillsExpirationService;
        this.domain = tmReportsDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    setAccess() {
        this.validateUnAuthorizedAccess('TMfrmTMSkillExpirationRPT573', "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap['TMfrmTMSkillExpirationRPT573'] && this.userData.menuAccessMap['TMfrmTMSkillExpirationRPT573'].accessType == 'E') {
            this.screenIsViewOnly = false;
        } else {
            this.screenIsViewOnly = true;
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
        this.getTmPwadmin().then(() => {
            this.initObject();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }


    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.screenIsViewOnly || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }



    initObject() {
        let dateSkillExpiresFrom = new Date();
        let dateSkillExpiresTo = new Date();
        dateSkillExpiresTo.setDate(dateSkillExpiresFrom.getDate() + 90);
        this.record = {
            "dateSkillExpiresFrom": dateSkillExpiresFrom,
            "dateSkillExpiresTo":   dateSkillExpiresTo,
            "groupBy":              "loginId"
        };
        if (this.domain.tmPwadmin.personnelAccess == 0) {
            this.record.loginId = this.userData.loginId;
        } else if (this.domain.tmPwadmin.personnelAccess == 1) {
            this.record.departmentNumber = this.userData.deptResp;
        }
    }

    openLoginIdFindForm() {
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0] && selectedRows[0].loginId) {
            this.record.loginId = selectedRows[0].loginId;
        }
    }

    openPersonnelIdFindFormModal() {
        this.isSupervisorFindForm = false;
        this.personnelIdFindFormComponent.showFindForm(false,this.isSupervisorFindForm);
    }

    personnelIdFindFormGridClickOK(selectedRowData) {
        if (selectedRowData) {
            if (this.isSupervisorFindForm) {
                this.record.supervisor  = selectedRowData[0].personnelId;
            } else {
                this.record.personnelId = selectedRowData[0].personnelId;
            }
        }
    }

    openSupervisorFindForm() {
        this.isSupervisorFindForm = true;
        this.personnelIdFindFormComponent.showFindForm(false,this.isSupervisorFindForm);
    }

    openSkillFindForm() {
        this.skillLevelFindFormComponent.showFindForm();
    }

    skillLevelFindFormGridClickOK(row) {
        this.record.skillLevel = row[0].skillLevel;
    }

    isValid(record) {
        if (moment(record.dateSkillExpiresFrom).isAfter(record.dateSkillExpiresTo)) {
            return false;
        }
        return true;
    }

    triggerReport() {
        if (this.record.dateSkillExpiresFrom && this.record.dateSkillExpiresTo && !this.isValid(this.record)) {
            this.warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        let params = {
            ...this.record,
            'businessUnit': this.userData.businessUnit
        };
        this.tipDownloadFileComponent
        .downloadFileFromServer({method: "PUT", name: 'tm/skillsExpiration', fields: params});
    }
}
