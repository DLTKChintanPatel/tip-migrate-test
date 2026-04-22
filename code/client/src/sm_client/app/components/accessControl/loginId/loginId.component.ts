import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, TemplateRef, effect, viewChild } from "@angular/core";
import { BsModalService } from 'ngx-bootstrap/modal';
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
    changeDetection: ChangeDetectionStrategy.OnPush,
    selector: 'login-id',
    templateUrl: './loginId.html',
    styleUrls: ['./loginId.component.css'],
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
    passwordAndPinModal = viewChild.required<TemplateRef<any>>('passwordAndPinModal');

    constructor(public loginIdService: LoginIdService, public domain: LoginIdDomain, tipSharedService: TipSharedService, router: Router, private modalService: BsModalService) {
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
            this.pinModalRef = this.modalService.show(this.passwordAndPinModal(), {
                animated: false,
                ignoreBackdropClick: true,
                keyboard: false,
                class: 'modal-dialog pin-reset-dialog'
            });
        });
        this.subscribeToEventQueueService(this.domain, 'RESET_PIN', () => {
            this.resetPinOpen();
            this.pinModalRef = this.modalService.show(this.passwordAndPinModal(), {
                animated: false,
                ignoreBackdropClick: true,
                keyboard: false,
                class: 'modal-dialog pin-reset-dialog'
            });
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
            this.domain.currentSelectedLoginIdDetail.update(detail => ({...detail, personnelId: selectedRowData.personnelId}));
            this.domain.headerData.personelId = selectedRowData.personnelId;
            if (this.domain.isCreatingNew()) {
                this.domain.currentSelectedLoginIdDetail.update(detail => ({
                    ...detail,
                    firstname: selectedRowData.firstname,
                    lastname: selectedRowData.lastname,
                    phone: selectedRowData.phone,
                    email: selectedRowData.email,
                    inspStampId: selectedRowData.inspStampId,
                    dfltBusinessUnit: selectedRowData.businessUnit,
                    firstInitial: selectedRowData.firstInitial
                }));
            }
            this.domain.loginIdDataModified = true;
            this.dataModified();
        }
        setTimeout(() => {
           this.doFocus("personnelIdFld")
    }  , 200);
    }

}// Missing CommonModule export
