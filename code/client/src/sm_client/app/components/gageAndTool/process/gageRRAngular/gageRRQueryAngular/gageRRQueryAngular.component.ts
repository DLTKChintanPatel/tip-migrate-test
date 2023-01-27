import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { GageRRAngularCommonController } from "../gageRRAngularCommon.controller";
import { GageRRAngularDomain } from "../gageRRAngular.domain";
import { GageRRQueryAngularService } from "./gageRRQueryAngular.service";
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceQueryComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { GtToolFamilyResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtToolFamilyResponseDTO.model";
import { AssetFamilyFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component";

@Component({
    selector: 'gage-rr-query-angular',
    templateUrl: './gageRRQueryAngular.html',
})

export class GageRRQueryAngular extends GageRRAngularCommonController implements OnInit, OnDestroy{
    gageRRQueryAngularService: GageRRQueryAngularService;
    dataService: DataService;
    domain: GageRRAngularDomain;
    dialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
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

    constructor(gageRRQueryAngularService: GageRRQueryAngularService, dataService: DataService, gageRRAngularDomain: GageRRAngularDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRQueryAngular", dataService, uiRouter, gageRRAngularDomain, tipSharedService);
        this.gageRRQueryAngularService = gageRRQueryAngularService;
        this.dataService = dataService;
        this.domain = gageRRAngularDomain;
        this.dialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU"); //$$ make sure
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU"); //$$ make sure

        this.domain.setCurrentGridResults(this.domain.originalGridData);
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
        if (this.domain.queryData.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        if (this.domain.queryData.customer) {
            this.dataService.addMRUEntry('customerNumberMRU', this.domain.queryData.customer);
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
        this.gageRRQueryAngularService.getGageRrQueryResult(params).subscribe(data =>{
            $log.info("getGageRrQueryResult: ", data);
            if ( data.message ) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.dialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.gageRRAnalysisList;
                this.domain.currentGridResults = data.gageRRAnalysisList;
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = {};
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
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm()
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

    // cleanup ( eventType, event ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     var doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange":
    //             super.cleanup();
    //             $log.info( "goingtostate=", event.goingToState );
    //             if (this.domain.dataChanged && !event.goingToState.includes("gagerr") ) {
    //                 event.preventDefault();
    //                 let warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             }
    //             doLogout = false;
    //             break;
    //         case "tip:download":
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //             super.cleanup("unloadHandler");
    //             break;
    //         case "tip:logout":
    //             $log.info( "unloadHandler" );
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }

    

}