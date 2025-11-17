import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { PurchasingDetailCommonController } from "../purchasingDetailCommon.controller";
import { PurchasingDetailDomain } from "../purchasingDetail.domain";
import { QueryBuildService } from "./queryBuild.service";
import { PurchasingDetailService } from "../purchasingDetail.service";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { CommodityFindFormComponent, CommodityFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component";
import { PartFamilyFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component";
import { PartGroupFindFormComponent, PartGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import { FindFormPartCriticalityResponseDTO } from "src/sm_client/app/common/dataservice/dto/findFormPartCriticalityResponseDTO.model";
import { PartCriticalityFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { RouteCodeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
    selector: 'query-build',
    templateUrl: './queryBuild.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        PartNumberFindFormComponent,
        SupplierFindFormComponent,
        CommodityFindFormComponent,
        PartFamilyFindFormComponent,
        PartGroupFindFormComponent,
        PartCriticalityFindFormComponent,
        RouteCodeFindFormComponent,
        CapitalizeDirective,
        ValidateNumber
    ]
})
export class QueryBuild extends PurchasingDetailCommonController implements OnInit, OnDestroy{
    queryBuildService: QueryBuildService;
    angularDataService: AngularDataService;
    domain: PurchasingDetailDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    purchasingDetailService: PurchasingDetailService
    siteCodeArray: string[];
    purchaseData: any;
    partNumberMRUValues: any;
    supplierMRUValues: any;
    commodityCodeMRUValues: any;
    poLineStatus: any;
    purchaseType: any;
    transactionStatusMap: any;
    partNumber: any;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }

    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(element: CommodityFindFormComponent) {
        this.commodityFindForm.componentSetter(element);
    }

    partFamilyFindForm = new LazyLoadedChildHelper<PartFamilyFindFormComponent>();
    @ViewChild(PartFamilyFindFormComponent) set partFamilyFindFormInit(e: PartFamilyFindFormComponent) {
        this.partFamilyFindForm.componentSetter(e);
    }

    partGroupFindFormComponent= new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    @ViewChild(PartGroupFindFormComponent) set partGroupFindFormInit(e: PartGroupFindFormComponent) {
          this.partGroupFindFormComponent.componentSetter(e);
    }
    
    partCriticalityFindForm = new LazyLoadedChildHelper<PartCriticalityFindFormComponent>();
    @ViewChild(PartCriticalityFindFormComponent) set partCriticalityFindFormInit(element: PartCriticalityFindFormComponent) {
        this.partCriticalityFindForm.componentSetter(element);
    }

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(e: RouteCodeFindFormComponent) {
        this.routeCodeFindForm.componentSetter(e);
    }

    constructor(queryBuildService: QueryBuildService, angularDataService: AngularDataService, purchasingDetailDomain: PurchasingDetailDomain,
        messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService,
                purchasingDetailService: PurchasingDetailService, router: Router) {
        super("queryBuild", angularDataService, navigationService, purchasingDetailDomain, tipSharedService, purchasingDetailService, router);
        this.queryBuildService = queryBuildService;
        this.angularDataService = angularDataService;
        this.domain = purchasingDetailDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.purchasingDetailService = purchasingDetailService;
        this.siteCodeArray = [];
        this.purchaseData = this.purchasingDetailService.purchaseData;
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.commodityCodeMRUValues = this.angularDataService.getMRUList("commodityCodeMRU");
        let self = this;
        if (this.vari) {
            this.setLanguageAfterInit();
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                self.vari = self.angularDataService.returnLanguage();
                self.setLanguageAfterInit();
            });
        }
        this.purchasingDetailService.shipFirst = false;
        this.purchasingDetailService.shipPrev = false;
        this.purchasingDetailService.shipNext = false;
        this.purchasingDetailService.shipLast = false;
        // if ( !this.queryBuildService.userCanEdit ) {
        //     if ( this.userData.suppliers ) {
        //         this.queryBuildService.getDefaultPurchaseData(this.userData);
        //     }
        // }
        this.supplierChanged();
        if (!tipSharedService.stateInfoService.getPreviousState().includes("/app/suppliermanagement/purchasingdetail")) {
            this.purchasingDetailService.routeCodeList = [];
            this.purchasingDetailService.clauseList = [];
        }
       
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setLanguageAfterInit() {
        this.poLineStatus = {
            "":  this.vari[0].BLANK,
            "O": this.vari[0].OPEN,
            "C": this.vari[0].CLOSE,
            "V": this.vari[0].VD
        };
        this.purchaseType = {
            "":  this.vari[0].BLANK,
            "O": this.vari[0].PURCHASE_ORDER,
            "S": this.vari[0].PURCHASE_SCHEDULE,
        };
        this.transactionStatusMap = {
            "":  this.vari[0].BLANK,
            "R": this.vari[0].REPROCESS,
            "C": this.vari[0].CLOSED
        };
    }

    getQueryData() {
        if (this.purchaseData.partNumSearch) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.purchaseData.partNumSearch);
        }
        if (this.purchaseData.supplierSearch) {
            this.angularDataService.addMRUEntry('supplierMRU', this.purchaseData.supplierSearch);
        }
        if (this.purchaseData.commodityCode) {
            this.angularDataService.addMRUEntry('commodityCodeMRU', this.purchaseData.commodityCode);
        }
        this.purchasingDetailService.opLineIndex = -1;
        this.purchasingDetailService.origPoLine = null;
        this.purchasingDetailService.firstLoad = true;
        this.purchasingDetailService.updateHeaderSection(this.purchasingDetailService.origPoLine);
        this.purchasingDetailService.getPurchaseData();
    }

    clearFields() {
        for (let field in this.purchaseData) {
            this.purchaseData[field] = undefined;
        }
        this.purchasingDetailService.resetPurchaseDataFilters();
        this.purchaseData = this.purchasingDetailService.purchaseData;
    }

    getParamBase() {
        let userData = this.angularDataService.getUser().getUserData();
        return {
            "loginId":      userData.loginId,
            "businessUnit": userData.businessUnit,
            "partNumber":   this.partNumber
        };
    }

    supplierChanged() {
        if (this.purchaseData && this.purchaseData.supplierSearch) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.purchaseData.supplierSearch
            };
            this.queryBuildService.getSupplierName(params).subscribe(data => {
                this.siteCodeArray = data.siteCodeList ? data.siteCodeList : [];
                this.siteCodeArray.sort();
            });
        }
    }

    validateSupplierAndGetSiteCodes () {
        // DO NOTHING HERE
    }

    openPartNumberFindForm () {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        })
    }

    partNumberFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].partNumber) {
            this.purchaseData.partNumSearch = rowData[0].partNumber;
            this.purchaseData.partCriticalityCode = rowData[0].partCriticalityCode || '';
        }
    }

    openSupplierFindForm() {
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm();
        })
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent) {
        if (supplierRowData && supplierRowData[0].supplierNumber) {
            this.purchaseData.supplierSearch = supplierRowData[0].supplierNumber;
            this.supplierChanged();
        }
    }

    openCommodityFindForm() {
        this.commodityFindForm.loadComponent().then(component => {
            component.showFindForm(false)
        })
    }

    commodityFindFormGridClickOK(selectedRows: CommodityFindFormEvent) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].commRefNum) {
            this.purchaseData.commodityCode = selectedRows[0].commRefNum;
        }
    }

    openPartFamilyFindForm() {
        this.partFamilyFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partFamilyFindFormGridClickOK(data) {
        if (data && data.length > 0 && data[0] && data[0].partFamily) {
            this.purchaseData.partFamily = data[0].partFamily;
        }
    }

    openPartGroupFindForm() {
        this.partGroupFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partGroupFindFormGridClickOK(selectedRow: PartGroupFindFormEvent) {
        if (selectedRow && selectedRow[0] && selectedRow[0].partGroup) {
            this.purchaseData.partGroup = selectedRow[0].partGroup;
        }
    }

    openPartCriticalityFindForm() {
       this.partCriticalityFindForm.loadComponent().then(element => {
            element.showFindForm();
       })
    }

    partCriticalityFindFormGridClickOK(rowData: FindFormPartCriticalityResponseDTO[]) {
        if (rowData && rowData[0].partCriticalityCode) {
            this.purchaseData.partCriticalityCode = rowData[0].partCriticalityCode;
        }
    }

    checkBoxToggled(event: any): void { 
        triStateCheckBoxToggled(event);
    }

    findRouteCode(){
        this.routeCodeFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
        
    }

    routeCodeFindFormGridClickOK(selectedRow){
        if (selectedRow && selectedRow.length > 0){
            this.purchaseData.routeCode = selectedRow[0].routeCode;
        }
    }

}
