import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, effect, signal, viewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import moment from "moment";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { CountryCodeFindFormComponent, CountryCodeFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { SecurityGroupFindFormComponent, SecurityGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/securityGroupFindForm/securityGroupFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { LoginIdDomain } from "../loginId.domain";
import { LoginIdService } from "../loginId.service";
import { LoginIdCommonController } from "../loginIdCommon.controller";
import { LoginIdQueryService } from "./loginIdQuery.service";
import { LoginIdQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdQueryRequestDTO.model";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'login-id-query',
    templateUrl: './loginIdQuery.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        CountryCodeFindFormComponent,
        CustomerFindFormComponent,
        DepartmentFindFormComponent,
        ProjectFindFormComponent,
        SecurityGroupFindFormComponent,
        SupplierFindFormComponent
    ],
})
export class LoginIdQueryComponent extends LoginIdCommonController implements OnInit, OnDestroy {

    customerNumberMRUValues = signal<string[]>([]);
    supplierMRUValues = signal<string[]>([]);

    securityGroupsFindForm = new LazyLoadedChildHelper<SecurityGroupFindFormComponent>();
    securityGroupsFindFormViewChild = viewChild(SecurityGroupFindFormComponent);

    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    departmentFindFormViewChild = viewChild(DepartmentFindFormComponent);

    countryCodeFindForm = new LazyLoadedChildHelper<CountryCodeFindFormComponent>();
    countryCodeFindFormViewChild = viewChild(CountryCodeFindFormComponent);

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    supplierFindFormViewChild = viewChild(SupplierFindFormComponent);

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    customerFindFormViewChild = viewChild(CustomerFindFormComponent);

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormViewChild = viewChild(ProjectFindFormComponent);

    constructor(public loginIdQueryService: LoginIdQueryService, public domain: LoginIdDomain, tipSharedService: TipSharedService, loginIdService: LoginIdService, router: Router, private cdr: ChangeDetectorRef) {
        super("loginIdQuery", loginIdService, domain, tipSharedService, router);

        super.activate();

        effect(() => {
            const component = this.securityGroupsFindFormViewChild();
            if (component) this.securityGroupsFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.departmentFindFormViewChild();
            if (component) this.departmentFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.countryCodeFindFormViewChild();
            if (component) this.countryCodeFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.supplierFindFormViewChild();
            if (component) this.supplierFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.customerFindFormViewChild();
            if (component) this.customerFindForm.componentSetter(component);
        });
        effect(() => {
            const component = this.projectFindFormViewChild();
            if (component) this.projectFindForm.componentSetter(component);
        });
    }

    ngOnInit(): void {
        super.onInit();

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/accesscontrol/loginid")) {
            this.initializeVariables();
        }
        this.setMenuItemAccess("ACfrmLoginIdSetup318");

        this.customerNumberMRUValues.set(this.angularDataService.getMRUList("customerNumberMRU"));
        this.supplierMRUValues.set(this.angularDataService.getMRUList("supplierMRU"));
        this.cdr.markForCheck();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeVariables() {
        this.domain.clearNonSetupAttributes();
        this.domain.loginIdQuery = {
            "activeRecords":       true,
            "accesToBusinessUnit": this.userData.businessUnit
        };
    }

    clear() {
        this.initializeVariables();
    }

    handleQuery() {
        let lastLoggedInDateTo: string | Date = lodash.cloneDeep(this.domain.loginIdQuery.lastLoggedInDateTo);
        let lastLoggedInDateFrom = lodash.cloneDeep(this.domain.loginIdQuery.lastLoggedInDateFrom);

        if (lastLoggedInDateFrom && !lastLoggedInDateTo) {
            lastLoggedInDateTo = lastLoggedInDateFrom;
        } else if (!lastLoggedInDateFrom && lastLoggedInDateTo) {
            lastLoggedInDateFrom = lastLoggedInDateTo;
        }

        lastLoggedInDateTo = lastLoggedInDateTo ? moment(new Date(lastLoggedInDateTo)).add(1, 'days').subtract(1, 'second').toDate() : null;

        if (this.domain.loginIdQuery.restrictAccessToCustomer) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.loginIdQuery.restrictAccessToCustomer);
        }
        if (this.domain.loginIdQuery.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.domain.loginIdQuery.supplier);
        }

        let params : LoginIdQueryRequestDTO  = {
            "loginid":                  this.domain.loginIdQuery.loginid,
            "personnelId":              this.domain.loginIdQuery.personnelId,
            "loginidAlias":             this.domain.loginIdQuery.loginidAlias,
            "firstname":                this.domain.loginIdQuery.firstname,
            "lastname":                 this.domain.loginIdQuery.lastname,
            "inspStampId":              this.domain.loginIdQuery.inspStampId,
            "email":                    this.domain.loginIdQuery.email,
            "dfltBusinessUnit":         this.domain.loginIdQuery.dfltBusinessUnit,
            "lastLoggedInDateFrom":     dateToFrmtDate(lastLoggedInDateFrom),
            "lastLoggedInDateTo":       dateToFrmtDate(lastLoggedInDateTo),
            "failedLogins":             this.domain.loginIdQuery.failedLogins,
            "departmentNumber":         this.domain.loginIdQuery.departmentNumber,
            "supervisorId":             this.domain.loginIdQuery.supervisorId,
            "securityGroupId":          this.domain.loginIdQuery.securityGroupId,
            "countryCodeId":            this.domain.loginIdQuery.countryCodeId,
            "accesToBusinessUnit":      this.domain.loginIdQuery.accesToBusinessUnit,
            "supplier":                 this.domain.loginIdQuery.supplier,
            "siteCode":                 this.domain.loginIdQuery.siteCode,
            "restrictAccessToCustomer": this.domain.loginIdQuery.restrictAccessToCustomer,
            "project":                  this.domain.loginIdQuery.project,
            "rStatus":                  this.domain.loginIdQuery.activeRecords == true ? "A" : (this.domain.loginIdQuery.activeRecords == false ? "I" : this.domain.loginIdQuery.activeRecords)
        };
        this.domain.savedQuery = lodash.cloneDeep(params);
        this.domain.gridRefreshClicked = false;
        this.domain.initGridStateInfo();
		this.domain.gridStateInfo.listQueryInitiated = true;
        console.log('LOGIN ID: Query initialized with composite key');
        if (this.domain.gridRefreshClicked) {
            this.navigate(['/app/accesscontrol/loginid/loginidlist']);
        } else {
            this.navigate(['/app/accesscontrol/loginid/loginidlist']);
        }
    }

    dateChanged(dateField: string) {
        if (this.domain.loginIdQuery.lastLoggedInDateFrom && this.domain.loginIdQuery.lastLoggedInDateTo && this.domain.loginIdQuery.lastLoggedInDateFrom > this.domain.loginIdQuery.lastLoggedInDateTo) {
            this.domain.loginIdQuery[dateField] = null;
            let warningMessage = this.lang().FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE ? this.lang().FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE : "FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE";
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openSecurityGroupFindForm() {
      
        this.securityGroupsFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    securityGroupFindFormGridClickOK(selectedRows: SecurityGroupFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.securityGroupId = selectedRows[0].securityGroup;
        }
    }

    openDepartmentFindForm() {
     
        this.departmentFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    departmentFindFormGridClickOK(selectedRows: DepartmentFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.departmentNumber = selectedRows[0].deptNumber;
        }
    }

    openCountryCodeFindForm() {
     
        this.countryCodeFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    countryCodeFindFormGridClickOK(selectedRows: CountryCodeFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.countryCodeId = selectedRows[0].countryCode;
        }
    }

    openCustomerFindForm() {
      
        this.customerFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    customerFindFormGridClickOK(selectedRows: CustomerFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.restrictAccessToCustomer = selectedRows[0].customer;
        }
    }

    openSupplierFindForm() {
     
        this.supplierFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent) {
        if (selectedRow != null) {
            this.domain.loginIdQuery.supplier = selectedRow[0].supplierNumber;
        }
    }

    openProjectFindForm() {
        this.projectFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.project = selectedRows[0].project;
            this.domain.loginIdQuery.contract = selectedRows[0].contract;
            this.domain.loginIdQuery.priorityRating = selectedRows[0].priorityRating;
        }
    }

}// Missing CommonModule export
