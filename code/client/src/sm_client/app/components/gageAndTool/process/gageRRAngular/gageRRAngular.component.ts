import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { GageRRAngularCommonController } from "./gageRRAngularCommon.controller";
import { GageRRAngularDomain } from "./gageRRAngular.domain";
import { GageRRAngularService } from "./gageRRAngular.service";
import { GageRRAnalysisObjDTO } from "src/sm_client/app/common/dataservice/dto/gageRRAnalysisObjDTO.model";
import angular from "angular";
import { PartNumberFindFormComponent } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { CustomerFindFormComponent } from "../../../common/findFormAngular/customerFindForm/customerFindForm.component";
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { GtToolFamilyResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtToolFamilyResponseDTO.model";
import { AssetFamilyFindFormComponent } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component";
import { GageRRDetailsRequestDTO } from "src/sm_client/app/common/dataservice/dto/gageRRDetailsRequestDTO.model";
import { GenericCodeMaintenanceQueryComponent } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import { CODE_MAINTENANCE_TABS } from "../../../common/enums-angular";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";

@Component({
    selector: 'gage-rr-angular',
    templateUrl: './gageRRAngular.html',
})

export class GageRRAngular extends GageRRAngularCommonController implements OnInit, OnDestroy{
    gageRRAngularService: GageRRAngularService;
    dataService: DataService;
    domain: GageRRAngularDomain;
    dialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    API_BASE_URL: string;
    processReport: any; //$$ make sure
    customerNumberMRUValues: any[];
    partNumberMRUValues: any[];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(e: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(e);
    }

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    assetFamilyFindForm = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    @ViewChild(AssetFamilyFindFormComponent) set assetFamilyFindFormInit(e: AssetFamilyFindFormComponent) {
        this.assetFamilyFindForm.componentSetter(e);
    }

    constructor(gageRRAngularService: GageRRAngularService, dataService: DataService, gageRRAngularDomain: GageRRAngularDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRAngular", dataService, uiRouter, gageRRAngularDomain, tipSharedService);
        
        this.gageRRAngularService = gageRRAngularService;
        this.dataService = dataService;
        this.domain = gageRRAngularDomain;
        this.dialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.processReport = {};
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU"); //$$ make sure
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU"); //$$ make sure
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

 

    openPartNumberFindForm() : void {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        })
    }

    partNumberFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.currentSelectedRecord.partNumber = selectedRows[0].partNumber;
        }
    }

    openCustomerFindForm() {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK(selectedListRows) {
        if (selectedListRows && selectedListRows.length > 0) {
            this.domain.currentSelectedRecord.customerName = selectedListRows[0].customer;
        }
    }

    openAssetNumberFindForm() {
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    assetNumberFindFormGridClickOK(selectedRows: AssetNumberFindFormResponseType) {
        if (selectedRows && selectedRows.selectedRows.length > 0) {
            this.domain.currentSelectedRecord.toolNum = selectedRows.selectedRows[0].toolNum;
            this.domain.currentSelectedRecord.toolDesc = selectedRows.selectedRows[0].toolNumDesc;
            this.domain.currentSelectedRecord.toolType = selectedRows.selectedRows[0].gtype;
            // this.domain.currentSelectedRecord.toolFamily = selectedRows.selectedRows[0].toolFamily; //$$ shows error
        }
    }

    openAssetFamilyFindFormModal() {
        this.assetFamilyFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetFamilyFindFormGridClickOK(selectedRows: GtToolFamilyResponseDTO[]) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.currentSelectedRecord.toolFamily = selectedRows[0].toolFamily;
        }
    }

    disableDownloadReport() {
        return this.objectIsEmpty(this.domain.currentSelectedRecord) ||
            this.domain.dataChanged ||
            !this.domain.currentSelectedRecord.gtrrsn;
    }

    downloadReport() {
        if (this.validateRequestData()) {
            let {
                form,
                allowPrint
            } = this.constructDownloadForm('GtRRAnalysisReport');
            if (allowPrint) {
                form.submit();
            }
            document.body.removeChild(form);
        }
        return;
    }

    validateRequestData() {
        let isValid = true;
        if (!this.userData.businessUnit) {
            isValid = false;
        } else if (this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            isValid = false;
        }
        return isValid;
    }

    constructDownloadForm(reportType: string) {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + "gt/get" + reportType;
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        let allowPrint = this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return {
            form,
            allowPrint
        };
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
        return params && params.gtrrsn;
    }

    prepParamsForReport() {
        let params = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit,
            'gtrrsn':       this.domain.currentSelectedRecord.gtrrsn
        };
        return params;
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].GAGE_R_R_ANALYSIS);
        this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }
            
    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        // let params : SaveCountryCodeRequestDTO = {
        //     "gCountryCode": {
        //         ...this.domain.currentSelectedRecord,
        //         "rstatus": isReactivating ? "A" : "I"
        //     }
        // };

        // this.countryCodeService.deleteOrReactivateCountryCodeRecord(params)
        //     .subscribe(data => {
        //         if (!data.success) {
        //             let warningMessage = data.message;
        //             this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //         } else {
        //             this.headerButtonRowComponent.removeFromGrid();
        //             this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
        //         }
        //     });
    }


    // cleanup(eventType, transitionInfo?) {
    //     $log.info("cleanup eventType =" + eventType);
    //     switch (eventType) {
    //         case "stateChange":
    //             super.cleanup()
    //             $log.info("goingtostate=", transitionInfo.goingToState);
    //             if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
    //                 let warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //                 return false;
    //             }
    //             break;
    //         case "unloadHandler":
    //         case "tip:logout":
    //             super.cleanup(eventType);
    //             break;
    //     }
    //     return true;
    // }
}