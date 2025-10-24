'use strict';
import BaseComponentController from "../../baseComponent.controller";
import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {OperationToCommonRelationDomain} from "../operationToCommonRelation.domain";
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import {OperationToCommonQueryService} from "./operationToCommonQuery.service";
import {LazyLoadedChildHelper} from "../../../sharedTools/LazyLoadedChildHelper";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {
    OperationFindFormComponent,
    OperationFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
@Component({
    selector: 'operation-to-common-query',
    templateUrl: 'operationToCommonQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        OperationFindFormComponent
    ],
})
export class OperationToCommonQuery extends BaseComponentController implements OnInit, OnDestroy{

    angularDataService: AngularDataService;
    operationToCommonRelationService
    domain: OperationToCommonRelationDomain;
    navigationService: NavigationService;
    tipSharedService: TipSharedService;
    operationToCommonQueryService: OperationToCommonQueryService;
    operationDesc: string;
    operationCode: string;
    findFormParams: any = {
        appliesTo: "APPLIES_TO_IP"
    };
    operationCodeFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set WarehouseFindFormInit(e: OperationFindFormComponent) {
        this.operationCodeFindForm.componentSetter(e);
    }
    constructor ( operationToCommonQueryService: OperationToCommonQueryService, operationtocommonrelationdomain: OperationToCommonRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super('operationToCommonQuery',  tipSharedService.tipHelpModalService.angularDataService, tipSharedService.navigationService, operationtocommonrelationdomain,tipSharedService, router);
        super.activate();
        this.operationToCommonQueryService = operationToCommonQueryService;
        this.domain = operationtocommonrelationdomain;

        // Initialize domain objects to prevent undefined errors
        if (!this.domain.queryObject) {
            this.domain.queryObject = {};
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.warningMessage = "";
        this.domain.accessType = this.userData?.menuAccessMap?.IPfrmIpOperationToCrit121?.accessType;
        this.operationCode = "";
        this.operationDesc = "";
        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
            this.vari = this.angularDataService.returnLanguage();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    performQuery () {
        let params = {
            "operationCode":          this.domain.queryObject.operationCode ? this.domain.queryObject.operationCode.toUpperCase() : "",
            "operationDesc":          this.domain.queryObject.operationDesc,
            "businessUnit":           this.userData.businessUnit,
            "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "queryLbu":               this.domain.usingChildren
        };
        this.operationToCommonQueryService.getOperationCodeQueryResult( params ).subscribe( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                this.showMessageBox( this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.operationCodeList ) {
                    this.domain.operationToCommonGridData = data.operationCodeList;
                } else {
                    this.domain.operationToCommonGridData = [];
                }
                this.domain.firstLoad = true;
               // this.domain.currentSelectedOperationRecord = {};
                this.domain.currentRecordIndex = this.domain.operationToCommonGridData.length > 0 ? 0 : null;
                this.navigate(['/app/operationtocommonrelation/operationtocommonlist'], {});
            }
        } );
    }
    clear () {
        this.domain.queryObject = {};
        this.domain.usingChildren = false;
    }
    showMessageBox(message, option) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    openOperationFind () {
        this.operationCodeFindForm.loadComponent().then(component => {
            component.showFindForm(false);
        });
    }

    selectOperationFind ( selectedRow: OperationFindFormEvent ): void{
        this.domain.queryObject.operationCode = selectedRow[0].operationCode;
    }
}

