import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GageRRCommonController } from "../gageRRCommon.controller";
import { GageRRDomain } from "../gageRR.domain";
import { GageRRQueryService } from "./gageRRQuery.service";
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceQueryComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { GtToolFamilyResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtToolFamilyResponseDTO.model";
import { AssetFamilyFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';

@Component({
    selector: 'gage-rr-query',
    templateUrl: './gageRRQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    CustomerFindFormComponent,
    AssetNumberFindFormComponent,
    AssetFamilyFindFormComponent,
    PartNumberFindFormComponent,
    LoginIdFindFormComponent,
    GenericCodeMaintenanceQueryComponent
  ],
    
})

export class GageRRQuery extends GageRRCommonController implements OnInit, OnDestroy{
    gageRRQueryService: GageRRQueryService;
    angularDataService: AngularDataService;
    domain: GageRRDomain;
    dialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    customerNumberMRUValues: any[];
    partNumberMRUValues: any[];

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetFamilyFindForm = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(e: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(e);
    }
    
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    @ViewChild(AssetFamilyFindFormComponent) set assetFamilyFindFormInit(e: AssetFamilyFindFormComponent) {
        this.assetFamilyFindForm.componentSetter(e);
    }

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    constructor(gageRRQueryService: GageRRQueryService, angularDataService: AngularDataService, gageRRDomain: GageRRDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gageRRQuery", angularDataService, navigationService, gageRRDomain, tipSharedService, router);
        this.gageRRQueryService = gageRRQueryService;
        this.angularDataService = angularDataService;
        this.domain = gageRRDomain;
        this.dialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU"); 
        this.userData = this.angularDataService.getUser().getUserData();
        this.domain.setCurrentGridResults(this.domain.originalGridData);

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', (event) => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        })

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("gagerr")) {
            this.initializeVariables();
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeVariables() {
        this.domain.userData.session = null;
        this.domain.userData.customer = "";
        this.domain.userData.partNumber = "";
        this.domain.userData.nominal = null;
        this.domain.userData.tolerancePlus = null;
        this.domain.userData.toleranceMinus = null;
        this.domain.userData.gageNumber = "";
        this.domain.userData.dateStartedFrom = null;
        this.domain.userData.dateStartedTo = null;
        this.domain.userData.performedBy = "";
        this.domain.userData.toolFamily = "";
    }

    performQuery() {
        if (this.domain.userData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.userData.partNumber);
        }
        if (this.domain.userData.customer) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.userData.customer);
        }
        let params = {
            "businessUnit":    this.userData.businessUnit,
            "session":         this.domain.userData.session,
            "customer":        this.domain.userData.customer,
            "partNumber":      this.domain.userData.partNumber,
            "nominal":         this.domain.userData.nominal,
            "tolerancePlus":   this.domain.userData.tolerancePlus,
            "toleranceMinus":  this.domain.userData.toleranceMinus,
            "gageNumber":      this.domain.userData.gageNumber,
            "performedBy":     this.domain.userData.performedBy,
            "toolFamily":      this.domain.userData.toolFamily,
            "dateStartedFrom": this.domain.userData.dateStartedFrom ? dateToFrmtDate(this.domain.userData.dateStartedFrom) : this.domain.userData.dateStartedFrom,
            "dateStartedTo":   this.domain.userData.dateStartedTo ? dateToFrmtDate(this.domain.userData.dateStartedTo) : this.domain.userData.dateStartedTo,
        };
        this.gageRRQueryService.getGageRrQueryResult(params).subscribe(data =>{
            // TODO: Fix hlog usage - $log.info("getGageRrQueryResult: ", data);
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.dialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                this.domain.originalGridData = data.gageRRAnalysisList;
                this.domain.currentGridResults = data.gageRRAnalysisList;
                this.domain.currentSelectedRecord = {};
                this.domain.currentRecordIndex = 0;
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }

    openPartNumberFindForm() : void {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        })
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.userData.partNumber = selectedRows[0].partNumber;
        }
    }

    openCustomerFindForm() {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK(selectedListRows: CustomerFindFormEvent) {
        if (selectedListRows && selectedListRows.length > 0) {
            this.domain.userData.customer = selectedListRows[0].customer;
        }
    }

    openAssetNumberFindForm() {
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      true
        };
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm(false, gtData);
        });
    }

    assetNumberFindFormGridClickOK(selectedRows: AssetNumberFindFormResponseType) {
        if (selectedRows && selectedRows.selectedRows.length > 0) {
            this.domain.userData.gageNumber = selectedRows.selectedRows[0].toolNum;
        }
    }

    openAssetFamilyFindForm () {
        this.assetFamilyFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetFamilyFindFormGridClickOK(selectedRows: GtToolFamilyResponseDTO[]) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.userData.toolFamily = selectedRows[0].toolFamily;
        }
    }
}// Missing CommonModule export
