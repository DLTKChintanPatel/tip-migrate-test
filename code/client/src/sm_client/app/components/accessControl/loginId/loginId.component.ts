import { Component, OnDestroy, OnInit, effect, viewChild } from "@angular/core";
import { RouterModule } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { PersonnelIdFindFormComponent, PersonnelIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component";
import { Router } from '@angular/router';
import { LoginIdDomain } from "./loginId.domain";
import { LoginIdService } from "./loginId.service";
import { LoginIdCommonController } from "./loginIdCommon.controller";

@Component({
    selector: 'login-id',
    templateUrl: './loginId.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        DxCheckBoxModule,
        FormsModule,
        PersonnelIdFindFormComponent
    ],    
})
export class LoginIdComponent extends LoginIdCommonController implements OnInit, OnDestroy {

    personnelIdFindForm = new LazyLoadedChildHelper<PersonnelIdFindFormComponent>();
    personnelIdFindFormViewChild = viewChild(PersonnelIdFindFormComponent);

    constructor(public loginIdService: LoginIdService, public domain: LoginIdDomain, tipSharedService: TipSharedService, router: Router) {
        super("loginId", loginIdService, domain, tipSharedService, router);
        this.domain.setUserData(this.userData);
        super.activate();

        effect(() => {
            const component = this.personnelIdFindFormViewChild();
            if (component) {
                this.personnelIdFindForm.componentSetter(component);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'MODIFY_PASSWORD', () => {
            this.modifyPasswordOpen();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openPersonnelIdFindFormModal() {
        this.personnelIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    personnelIdFindFormGridClickOK(rows: PersonnelIdFindFormEvent) {
        if (lodash.size(rows)>0) {
            let selectedRowData = rows[0];
            this.domain.currentSelectedLoginIdDetail.personnelId = selectedRowData.personnelId;
            this.domain.headerData.personelId = selectedRowData.personnelId;
            if (this.domain.isCreatingNew) {
                this.domain.currentSelectedLoginIdDetail.firstname = selectedRowData.firstname;
                this.domain.currentSelectedLoginIdDetail.lastname = selectedRowData.lastname;
                this.domain.currentSelectedLoginIdDetail.phone = selectedRowData.phone;
                this.domain.currentSelectedLoginIdDetail.email = selectedRowData.email;
                this.domain.currentSelectedLoginIdDetail.inspStampId = selectedRowData.inspStampId;
                this.domain.currentSelectedLoginIdDetail.dfltBusinessUnit = selectedRowData.businessUnit;
                this.domain.currentSelectedLoginIdDetail.firstInitial = selectedRowData.firstInitial;
            }
            this.domain.loginIdDataModified = true;
            this.dataModified();
        }
        setTimeout(() => {
           this.doFocus("personnelIdFld")
    }  , 200);
    }

}// Missing CommonModule export
