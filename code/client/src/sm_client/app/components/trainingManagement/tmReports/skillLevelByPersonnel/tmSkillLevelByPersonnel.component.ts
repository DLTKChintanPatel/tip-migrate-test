// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TmSkillLevelByPersonnelService } from './tmSkillLevelByPersonnel.service';
import {TmReportsDomain} from '../tmReports.domain';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { PersonnelIdFindFormComponent, PersonnelIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { SkillLevelFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { PersonnelIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TmReportsCommonController } from '../tmReportsCommon.controller';
import { TmSkillsReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmSkillsReportRequestDTO.model';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@Component({
	selector: 'tm-skill-level-by-personnel',
	templateUrl: './tmSkillLevelByPersonnel.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipDownloadFileComponent,
        SkillLevelFindFormComponent,
        PersonnelIdFindFormComponent,
        LoginIdFindFormComponent
    ],    
  })
export class TmSkillLevelByPersonnel extends TmReportsCommonController implements OnInit, OnDestroy {
    tmSkillLevelByPersonnelService: TmSkillLevelByPersonnelService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmReportsDomain;
    navigationService: NavigationService;
    screenIsViewOnly: boolean;
    queryActive: any; 

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(SkillLevelFindFormComponent) skillLevelFindFormComponent: SkillLevelFindFormComponent;
    @ViewChild(PersonnelIdFindFormComponent) personnelIdFindFormComponent: PersonnelIdFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    record: TmSkillsReportRequestDTO;
    isSupervisorFindForm: boolean;

    constructor(tmSkillLevelByPersonnelService: TmSkillLevelByPersonnelService,
        tmReportsDomain: TmReportsDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super('tmSkillLevelByPersonnel',tmSkillLevelByPersonnelService, messageDialogBoxService, navigationService, tmReportsDomain, tipSharedService);
        
        this.tmSkillLevelByPersonnelService = tmSkillLevelByPersonnelService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = tmReportsDomain;
        this.vari = this.angularDataService.languageObject;
        this.record = {};
    }

    setAccess() {
        this.validateUnAuthorizedAccess('TMfrmTMSkillLevelByEmpRpt573', "NOT_AUTHORIZED");
        // if (this.userData.menuAccessMap['TMfrmTMSkillLevelByEmpRpt573'] && this.userData.menuAccessMap['TMfrmTMSkillLevelByEmpRpt573'].accessType == 'E') {
        //     this.screenIsViewOnly = false;
        // } else {
        //     this.screenIsViewOnly = true;
        // }
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
        this.queryActive = true;
        this.getTmPwadmin().then(() => {
            this.initRecord();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initRecord() {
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
        //this.personnelIdFindFormComponent.showFindForm(false,this.isSupervisorFindForm);
        this.personnelIdFindFormComponent.showFindForm(false,false);
    }

    openSkillFindForm() {
        this.skillLevelFindFormComponent.showFindForm();
    }

    skillLevelFindFormGridClickOK(row: SkillLevelFindFormEvent) {
        this.record.skillLevel = row[0].skillLevel;
    }

    triggerReport() {
        let params : TmSkillsReportRequestDTO = {
            ...this.record,
            'businessUnit': this.userData.businessUnit
        };
        if (this.queryActive == true || this.queryActive == false) {
            params.rStatus = this.queryActive ? "A" : "I";
        }
        this.tipDownloadFileComponent
        .downloadFileFromServer({method: "PUT", name: 'tm/skillLevelByPersonnel', fields: params});
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
