// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmSkillsExpirationService } from './tmSkillsExpiration.service';
import { TmReportsDomain } from '../tmReports.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { PersonnelIdFindFormComponent, PersonnelIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import moment from 'moment';
import { TmReportsCommonController } from '../tmReportsCommon.controller';
import { TmSkillsReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmSkillsReportRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipDownloadFileModule } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module';
import { SkillLevelFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { PersonnelIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module';

@Component({
    selector: 'tm-skills-expiration',
    templateUrl: './tmSkillsExpiration.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDownloadFileComponent,
        FormsModule,
        TipDownloadFileModule,
        SkillLevelFindFormComponent,
        PersonnelIdFindFormComponent,
        LoginIdFindFormComponent,
        TipDateFieldModule,
    ]
})
export class TmSkillsExpiration extends TmReportsCommonController implements OnInit, OnDestroy {
    tmSkillsExpirationService: TmSkillsExpirationService;
    angularDataService: AngularDataService;
    domain: TmReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: TmSkillsReportRequestDTO;
    vari: any[];
    readOnly: boolean;

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(SkillLevelFindFormComponent) skillLevelFindFormComponent: SkillLevelFindFormComponent;
    @ViewChild(PersonnelIdFindFormComponent) personnelIdFindFormComponent: PersonnelIdFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    screenIsViewOnly: boolean;
    isSupervisorFindForm: boolean;

    constructor(tmSkillsExpirationService: TmSkillsExpirationService,
        tmReportsDomain: TmReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('tmSkillsExpiration',tmSkillsExpirationService, messageDialogBoxService, navigationService, tmReportsDomain, tipSharedService);
        this.tmSkillsExpirationService = tmSkillsExpirationService;
        this.domain = tmReportsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    setAccess() {
        this.validateUnAuthorizedAccess('TMfrmTMSkillExpirationRPT573', "NOT_AUTHORIZED");
        // if (this.userData.menuAccessMap['TMfrmTMSkillExpirationRPT573'] && this.userData.menuAccessMap['TMfrmTMSkillExpirationRPT573'].accessType == 'E') {
        //     this.screenIsViewOnly = false;
        // } else {
        //     this.screenIsViewOnly = true;
        // }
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

    loginIdFindFormGridClickOK(selectedRows: LoginIdFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].loginId) {
            this.record.loginId = selectedRows[0].loginId;
        }
    }

    openPersonnelIdFindFormModal() {
        this.isSupervisorFindForm = false;
        this.personnelIdFindFormComponent.showFindForm(false,this.isSupervisorFindForm);
    }

    personnelIdFindFormGridClickOK(selectedRowData: PersonnelIdFindFormEvent) {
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

    skillLevelFindFormGridClickOK(row: SkillLevelFindFormEvent) {
        this.record.skillLevel = row[0].skillLevel;
    }

    isValid(record) {
        if (this.validateDateRange(record.dateSkillExpiresFrom,record.dateSkillExpiresTo) < 0) {
            return false;
        }
        return true;
    }

    triggerReport() {
        fillUpFromToDatesIfNull(this.record, "dateSkillExpiresFrom", "dateSkillExpiresTo");
        if (this.record.dateSkillExpiresFrom && this.record.dateSkillExpiresTo && !this.isValid(this.record)) {
            this.warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        let params : TmSkillsReportRequestDTO = {
            ...this.record,
            'businessUnit': this.userData.businessUnit
        };
        this.tipDownloadFileComponent
        .downloadFileFromServer({method: "PUT", name: 'tm/skillsExpiration', fields: params});
    }

    downloadDisable() {
        return this.screenIsViewOnly;
    }
}
