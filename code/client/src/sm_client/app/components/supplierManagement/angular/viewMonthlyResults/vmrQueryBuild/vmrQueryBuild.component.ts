import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { ViewMonthlyResultsCommonController } from "../viewMonthlyResultsCommon.controller";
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

@Component({
    selector: 'vmr-query-build',
    templateUrl: './vmrQueryBuild.html',
})

export class VmrQueryBuild extends ViewMonthlyResultsCommonController implements OnInit, OnDestroy{
    vmrQueryBuildService: VmrQueryBuildService;
    dataService: DataService;
    domain: ViewMonthlyResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    partNumber: any; //**TODO */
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

    constructor(vmrQueryBuildService: VmrQueryBuildService, dataService: DataService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService, 
                viewMonthlyResultsService: ViewMonthlyResultsService) {
        super("vmrQueryBuild", dataService, uiRouter, viewMonthlyResultsDomain, tipSharedService, viewMonthlyResultsService);
        this.vmrQueryBuildService = vmrQueryBuildService;
        this.dataService = dataService;
        this.domain = viewMonthlyResultsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.viewMonthlyResultsService = viewMonthlyResultsService;

        this.isParentSupplier = false;
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");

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
                $log.info('Received: ', data);
                if (data.message) {
                    this.uiRouter.stateService.go('error', { "data": data.message });
                }
                this.supplierCategoryList = data.srCategoryList;
                $log.info('RESULTS: ', this.supplierCategoryList);
                this.supplierCategoryList.sort((a, b) => (a.srCategory > b.srCategory) ? 1 : -1);
            });
        
        let params2: CodeRequestDTO = this.getParamBase();
        this.vmrQueryBuildService.getSupplierTypeList(params2)
            .subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.uiRouter.stateService.go('error', { "data": data.message });
                }
                this.supplierTypeList = data.srVendorTypeList;
                $log.info('RESULTS: ', this.supplierTypeList);
                this.supplierTypeList.sort((a, b) => (a.vendorType > b.vendorType) ? 1 : -1);
            });
    }

    getParamBase() {
        let userData = this.dataService.getUser().getUserData();
        return {
            "loginId":      userData.loginId,
            "businessUnit": userData.businessUnit,
            "partNumber":   this.partNumber //**TODO */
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

    // openVMRSupplierFindForm(isParentSupplier) {
    //     angular.element('#supplierQuery').modal('show');
    //     openSupplierFindForm(this);
    //     this.isParentSupplier = isParentSupplier;
    // }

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
        //angular.element('#supplierQuery').modal('hide');
    }

    // openSurveyApprovalFind() {
    //     angular.element("#surveyApprovalQuery").modal("show");
    //     openSurveyApprovalFindForm(this);
    // }

    openSurveyApprovalFindForm() {
       this.surveyApprovalFindForm.loadComponent().then(element => {
            element.showFindForm();
       })
    }

    surveyApprovalFindFormGridClickOK(selectedRow) {
        if (selectedRow != null) {
            this.viewMonthlyResultsService.surveyApprovalClass = selectedRow[0].appClass;
        }
        //angular.element('#surveyApprovalQuery').modal('hide');
    }
}