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

    constructor(gageRRAngularService: GageRRAngularService, dataService: DataService, gageRRAngularDomain: GageRRAngularDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("gageRRAngular", dataService, uiRouter, gageRRAngularDomain, tipSharedService);
        
        this.gageRRAngularService = gageRRAngularService;
        this.dataService = dataService;
        this.domain = gageRRAngularDomain;
        this.dialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    prevRecord (flag: string ) {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0 ) {
                this.domain.currentRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentRecordIndex], flag );
            }
        }
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.dialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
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

    openAssetNumberFindFormModal() {
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    // assetNumberFindFormGridClickOK(selectedRows: GageRRAnalysisObjDTO) {
    //     if (selectedRows && selectedRowslength > 0) {
    //         this.domain.currentSelectedRecord.toolNum = selectedRows.toolNum;
    //         this.domain.currentSelectedRecord.toolDesc = selectedRows.toolNumDesc;
    //         this.domain.currentSelectedRecord.toolType = selectedRows.selectedRows[0].gtype;
    //         this.domain.currentSelectedRecord.toolFamily = selectedRows.selectedRows[0].toolFamily;
    //     }
    // }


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