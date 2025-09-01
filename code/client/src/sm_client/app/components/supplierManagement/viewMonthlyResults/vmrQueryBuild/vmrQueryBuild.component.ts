import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
// TODO: Fix hlog import - import $log from "hlog";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ViewMonthlyResultsDomain } from "../viewMonthlyResults.domain";
import { VmrQueryBuildService } from "./vmrQueryBuild.service";
import { SrCategoryDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryDTO.model";
import { SrVendorType } from "src/sm_client/app/common/dataservice/domain/srVendorType.model";
import { SrCategoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryListRequestDTO.model";
import { CodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { ViewMonthlyResultsService } from "../viewMonthlyResults.service";
import { SurveyApprovalFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/surveyApprovalFindForm/surveyApprovalFindForm.component";
import { ViewMonthlyResults } from "../viewMonthlyResults.component";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";

@Component({
    selector: 'vmr-query-build',
    templateUrl: './vmrQueryBuild.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],})
export class VmrQueryBuild extends ViewMonthlyResults implements OnInit, OnDestroy{
    vmrQueryBuildService: VmrQueryBuildService;
    angularDataService: AngularDataService;
    domain: ViewMonthlyResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    partNumber: any;
    supplierCategoryList: SrCategoryDTO[];
    supplierTypeList: SrVendorType[];
    isParentSupplier: boolean;
    supplierMRUValues: any
    viewMonthlyResultsService: ViewMonthlyResultsService

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }

    surveyApprovalFindForm = new LazyLoadedChildHelper<SurveyApprovalFindFormComponent>();
    @ViewChild(SurveyApprovalFindFormComponent) set surveyApprovalFindFormInit(element: SurveyApprovalFindFormComponent) {
        this.surveyApprovalFindForm.componentSetter(element);
    }

    constructor(vmrQueryBuildService: VmrQueryBuildService, angularDataService: AngularDataService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, viewMonthlyResultsService: ViewMonthlyResultsService, private router: Router) {
        super(viewMonthlyResultsService, angularDataService, viewMonthlyResultsDomain, messageDialogBoxService, navigationService, tipSharedService)
        this.vmrQueryBuildService = vmrQueryBuildService;
        this.angularDataService = angularDataService;
        this.domain = viewMonthlyResultsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.viewMonthlyResultsService = viewMonthlyResultsService;

        this.isParentSupplier = false;
        let self = this;
        this.supplierCategoryList = [];
        this.supplierTypeList = [];
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.angularDataService.returnLanguage();
        });

        if ( !this.userCanEdit ) {
            let suppliers: string[] = [...this.angularDataService.getUser().getUserData().suppliers];
            this.viewMonthlyResultsService.getDefaultResultsData(suppliers);
        }

        this.getSetupData();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getSetupData() {
        let params1: SrCategoryListRequestDTO = this.getParamBase();
        this.vmrQueryBuildService.getSupplierList(params1)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.router.navigate(['error'], { queryParams: { "data": data.message } });
                }
                this.supplierCategoryList = data.srCategoryList;
                // TODO: Fix hlog usage - $log.info('RESULTS: ', this.supplierCategoryList);
                this.supplierCategoryList.sort((a, b) => (a.srCategory > b.srCategory) ? 1 : -1);
            });
        
        let params2: CodeRequestDTO = this.getParamBase();
        this.vmrQueryBuildService.getSupplierTypeList(params2)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.router.navigate(['error'], { queryParams: { "data": data.message } });
                }
                this.supplierTypeList = data.srVendorTypeList;
                // TODO: Fix hlog usage - $log.info('RESULTS: ', this.supplierTypeList);
                this.supplierTypeList.sort((a, b) => (a.vendorType > b.vendorType) ? 1 : -1);
            });
    }

    getParamBase() {
        let userData = this.angularDataService.getUser().getUserData();
        return {
            "loginId":      userData.loginId,
            "businessUnit": userData.businessUnit,
            "partNumber":   this.partNumber
        };
    }

    getQueryData() {
        this.viewMonthlyResultsService.getMonthlyResultsData();
        //if (this.vmrQueryBuildService.supplier == null || this.vmrQueryBuildService.supplier == null || this.vmrQueryBuildService.supplier == "" ) {
        //    this.warningMessage = this.vari[0].ENTER_SUPPLIER;
        //    angular.element('#vmrWarningMess').modal('show');
        //} else {
        //    this.vmrQueryBuildService.getMonthlyResultsData();
        //}
        // angular.element('#tabSupplierGridView').trigger('click');
    }

    clearFields() {
        this.viewMonthlyResultsService.resetMonthlyResultsDataFilters();
    }

    openSupplierFindForm(isParentSupplier: boolean) {
        this.supplierFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
        this.isParentSupplier = isParentSupplier;
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent) {
        if (selectedRow != null) {
            if (!this.isParentSupplier) {
                this.viewMonthlyResultsService.supplier = selectedRow[0].supplierNumber;
            } else {
                this.viewMonthlyResultsService.parentSupplierId = selectedRow[0].supplierNumber;
            }
        }
    }

    openSurveyApprovalFindForm() {
       this.surveyApprovalFindForm.loadComponent().then(element => {
            element.showFindForm();
       })
    }

    surveyApprovalFindFormGridClickOK(selectedRow) {
        if (selectedRow != null) {
            this.viewMonthlyResultsService.surveyApprovalClass = selectedRow[0].appClass;
        }
    }
}
