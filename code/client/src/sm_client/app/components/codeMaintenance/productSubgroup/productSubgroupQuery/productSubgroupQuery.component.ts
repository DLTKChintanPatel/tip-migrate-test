// LINT_TAG B62C08437326090036AFA5B64AACD53BEEE0AD605C38400B60F198563D1613FB
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {ProductSubgroupCommonController} from "../productSubgroupCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ProductSubgroupQueryService} from "./productSubgroupQuery.service";
import {ProductSubgroupDomain} from "../productSubgroup.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {ProductSubgroupListRequestDTO} from "src/sm_client/app/common/dataservice/dto/productSubgroupListRequestDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'product-subgroup-query',
    templateUrl: './productSubgroupQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})

export class ProductSubgroupQuery extends ProductSubgroupCommonController implements OnInit, OnDestroy {
    productSubgroupQueryService: ProductSubgroupQueryService;
    angularDataService: AngularDataService;
    domain: ProductSubgroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(productSubgroupQueryService: ProductSubgroupQueryService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, productSubgroupDomain: ProductSubgroupDomain, messageDialogBoxService: MessageDialogBoxService) {

        super('productSubgroupQuery', angularDataService, navigationService, productSubgroupDomain, messageDialogBoxService, tipSharedService);
        this.domain = productSubgroupDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.productSubgroupQueryService = productSubgroupQueryService;
        this.angularDataService = angularDataService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject

    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            // TODO: Fix hlog usage - $log.info( 'recordChanged' );
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.queryData = {
            usingChildren: false,
            productSubgroup: "",
            productSubgroupDesc: ""
        };;
        this.domain.active = true;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params : ProductSubgroupListRequestDTO= {
            "productSubgroup":     this.domain.queryData.productSubgroup,
            "productSubgroupDesc": this.domain.queryData.productSubgroupDesc,
            "rstatus":             this.domain.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "queryLbu":            this.domain.queryData.usingChildren
        };
        this.productSubgroupQueryService.getProductSubgroupList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'productSubgroupList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.productSubgroupList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}
