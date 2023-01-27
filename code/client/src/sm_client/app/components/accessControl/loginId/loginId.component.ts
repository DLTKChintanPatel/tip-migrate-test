import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import lodash from "lodash";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { PersonnelIdFindFormComponent, PersonnelIdFindFormEvent } from "../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component";
import { LoginIdDomain } from "./loginId.domain";
import { LoginIdService } from "./loginId.service";
import { LoginIdCommonController } from "./loginIdCommon.controller";

@Component({
    selector: 'login-id',
    templateUrl: './loginId.html'
})
export class LoginIdComponent extends LoginIdCommonController implements OnInit, OnDestroy {

    personnelIdFindForm = new LazyLoadedChildHelper<PersonnelIdFindFormComponent>();
    @ViewChild(PersonnelIdFindFormComponent) set workOrderFindFormInit(element: PersonnelIdFindFormComponent) {
    this.personnelIdFindForm.componentSetter(element);
    }

    constructor(public loginIdService: LoginIdService, public domain: LoginIdDomain, tipSharedService: TipSharedService) {
        super("loginId", loginIdService, domain, tipSharedService);

        super.activate();

        tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
        });

    }

    ngOnInit(): void {
        super.onInit();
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
            this.domain.currentSelectedLoginIdDetail.loginid = selectedRowData.loginId;
            this.domain.currentSelectedLoginIdDetail.firstname = selectedRowData.firstname;
            this.domain.currentSelectedLoginIdDetail.lastname = selectedRowData.lastname;
            this.domain.currentSelectedLoginIdDetail.phone = selectedRowData.phone;
            this.domain.currentSelectedLoginIdDetail.email = selectedRowData.email;
            this.domain.currentSelectedLoginIdDetail.inspStampId = selectedRowData.inspStampId;
            this.domain.currentSelectedLoginIdDetail.dfltBusinessUnit = selectedRowData.businessUnit;
            this.domain.currentSelectedLoginIdDetail.firstInitial = selectedRowData.firstInitial;
            this.domain.loginIdDataModified = true;
            this.dataModified();
        }
        setTimeout(() => {
           this.doFocus("personnelIdFld")
    }  , 200);
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

}