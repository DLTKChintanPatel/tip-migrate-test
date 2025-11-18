'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {FracasDomain} from "../fracas.domain";
import {Component, OnDestroy, OnInit} from "@angular/core";
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {FracasQueryService} from "./fracasQuery.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {FracasCommonController} from "../fracasCommon.controller";
import {FracasIdentifierListRequestDTO} from "src/sm_client/app/common/dataservice/dto/fracasIdentifierListRequestDTO.model";
import {MESSAGE_DIALOG_BOX} from "src/sm_client/app/components/common/enums-angular";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'fracas-query',
    templateUrl: './fracasQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class FracasQuery extends FracasCommonController implements OnInit, OnDestroy {
    fracasQueryService: FracasQueryService;
    angularDataService: AngularDataService;
    domain: FracasDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    constructor(fracasQueryService: FracasQueryService, angularDataService: AngularDataService, fracasDomain: FracasDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super(angularDataService, navigationService, fracasDomain, messageDialogBoxService, tipSharedService, router);
        this.fracasQueryService = fracasQueryService;
        this.domain = fracasDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        this.domain.queryData = {
            fracasIdentifier: "",
            description: "",
            usingChildren: false
        };
        this.domain.active = true;
    }

    queryData() {
        let params : FracasIdentifierListRequestDTO= {
            "fracasIdentifier": this.domain.queryData.fracasIdentifier,
            "description":      this.domain.queryData.description,
            "rStatus":          this.domain.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "queryLbu":         this.domain.queryData.usingChildren
        };
        this.fracasQueryService.getFracasIdentifierList( params )
            .subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gFracasIdentifierList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}
