// LINT_TAG 22962819B112037E0575157B985C7314D86457E418CF82DBD82D8C562605123E
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {FracasDomain} from "../fracas.domain";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {FracasQueryService} from "./fracasQuery.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {FracasCommonController} from "../fracasCommon.controller";
import {FracasIdentifierListRequestDTO} from "src/sm_client/app/common/dataservice/dto/fracasIdentifierListRequestDTO.model";
import {MESSAGE_DIALOG_BOX} from "src/sm_client/app/components/common/enums-angular";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'fracas-query',
    templateUrl: './fracasQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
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
                messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("fracasQuery", angularDataService, navigationService, fracasDomain, messageDialogBoxService, tipSharedService);
        this.fracasQueryService = fracasQueryService;
        this.domain = fracasDomain;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            // TODO: Fix hlog usage - $log.info( 'recordChanged' );
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.queryData = {
            fracasIdentifier: "",
            description: "",
            usingChildren: false
        };
        this.domain.active = true;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params : FracasIdentifierListRequestDTO= {
            "fracasIdentifier": this.domain.queryData.fracasIdentifier,
            "description":      this.domain.queryData.description,
            "rStatus":          this.domain.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "queryLbu":         this.domain.queryData.usingChildren
        };
        this.fracasQueryService.getFracasIdentifierList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'getFracasList: ', data );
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
