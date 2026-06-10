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
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'gage-rr-query',
    templateUrl: './gageRRQuery.html',
    standalone: true,
    imports: [
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    CustomerFindFormComponent,
    AssetNumberFindFormComponent,
    AssetFamilyFindFormComponent,
    PartNumberFindFormComponent,
    GenericCodeMaintenanceQueryComponent
  ],

})

export class GageRRQuery extends GageRRCommonController implements OnInit, OnDestroy{
    gageRRQueryService: GageRRQueryService;
    angularDataService: AngularDataService;
    domain: GageRRDomain;
    dialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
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
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.userData = this.angularDataService.getUser().getUserData();
        this.domain.setCurrentGridResults(this.domain.originalGridData);

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', (event) => {
        })

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/gagerr")) {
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
        this.domain.queryData.session = null;
        this.domain.queryData.customer = "";
        this.domain.queryData.partNumber = "";
        this.domain.queryData.nominal = null;
        this.domain.queryData.tolerancePlus = null;
        this.domain.queryData.toleranceMinus = null;
        this.domain.queryData.gageNumber = "";
        this.domain.queryData.dateStartedFrom = null;
        this.domain.queryData.dateStartedTo = null;
        this.domain.queryData.performedBy = "";
        this.domain.queryData.toolFamily = "";
    }

    performQuery() {
        const numericFields = [this.domain.queryData.session, this.domain.queryData.nominal,
                               this.domain.queryData.tolerancePlus, this.domain.queryData.toleranceMinus];
        if (numericFields.some(v => v !== null && v !== undefined && v !== '' && isNaN(Number(v)))) {
            this.dialogBoxService.show(this.lang().INVALID_NUMERIC_FORMAT, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.customer) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.queryData.customer);
        }
        let params = {
            "businessUnit":    this.userData.businessUnit,
            "session":         this.domain.queryData.session,
            "customer":        this.domain.queryData.customer,
            "partNumber":      this.domain.queryData.partNumber,
            "nominal":         this.domain.queryData.nominal,
            "tolerancePlus":   this.domain.queryData.tolerancePlus,
            "toleranceMinus":  this.domain.queryData.toleranceMinus,
            "gageNumber":      this.domain.queryData.gageNumber,
            "performedBy":     this.domain.queryData.performedBy,
            "toolFamily":      this.domain.queryData.toolFamily,
            "dateStartedFrom": this.domain.queryData.dateStartedFrom ? dateToFrmtDate(this.domain.queryData.dateStartedFrom) : this.domain.queryData.dateStartedFrom,
            "dateStartedTo":   this.domain.queryData.dateStartedTo ? dateToFrmtDate(this.domain.queryData.dateStartedTo) : this.domain.queryData.dateStartedTo,
        };
        this.gageRRQueryService.getGageRrQueryResult(params).subscribe(data =>{
            // TODO: Fix hlog usage - $log.info("getGageRrQueryResult: ", data);
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                this.dialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.dataChanged = false;
                this.domain.newRecord = false;
                this.domain.originalRecord = {};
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
            this.domain.queryData.partNumber = selectedRows[0].partNumber;
        }
    }

    openCustomerFindForm() {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK(selectedListRows: CustomerFindFormEvent) {
        if (selectedListRows && selectedListRows.length > 0) {
            this.domain.queryData.customer = selectedListRows[0].customer;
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
            this.domain.queryData.gageNumber = selectedRows.selectedRows[0].toolNum;
        }
    }

    openAssetFamilyFindForm () {
        this.assetFamilyFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetFamilyFindFormGridClickOK(selectedRows: GtToolFamilyResponseDTO[]) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryData.toolFamily = selectedRows[0].toolFamily;
        }
    }
}// Missing CommonModule export
