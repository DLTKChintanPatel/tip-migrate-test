// LINT_TAG 2A25E04399FE3EF57FE9F846EC82E0AC353D2D24856BF2D3DB8BA0163653FECB
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {ProgramCodeCommonController} from "../programCodeCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ProgramCodeDomain} from "../programCode.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {ProgramCodeQueryService} from "./programCodeQuery.service";
import {ProgramCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/programCodeListRequestDTO.model";
import {triStateCheckBoxToggled} from "../../../../utils/dxUtils/dxCheckboxUtils";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'program-code-query',
    templateUrl: './programCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],})

export class ProgramCodeQuery extends ProgramCodeCommonController implements OnInit, OnDestroy{
    programCodeQueryService: ProgramCodeQueryService;
    angularDataService: AngularDataService;
    domain: ProgramCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];
    constructor(programCodeQueryService: ProgramCodeQueryService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, programCodeDomain: ProgramCodeDomain, messageDialogBoxService: MessageDialogBoxService) {
        super("programCodeQuery", angularDataService, navigationService, programCodeDomain, messageDialogBoxService, tipSharedService);
        this.programCodeQueryService = programCodeQueryService;
        this.domain = programCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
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

    checkBoxToggled(event : any) : void {
        triStateCheckBoxToggled(event);
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );

        this.domain.userData = {
            usingChildren: false
        };
        this.domain.active = true;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params : ProgramCodeListRequestDTO = {
            "programCode":         this.domain.userData.programCode,
            "programDesc":         this.domain.userData.programDesc,
            "appliesToFracas":     this.domain.userData.appliesToFracas == true ? "T" : this.domain.userData.appliesToFracas == false ? "F" : null,
            "useAutogenTraceInRi": this.domain.userData.useAutogenTraceInRi == true ? "T" : this.domain.userData.useAutogenTraceInRi == false ? "F" : null,
            "useProgramMrbAppr":   this.domain.userData.useProgramMrbAppr == true ? "T" : this.domain.userData.useProgramMrbAppr == false ? "F" : null,
            "rStatus":             this.domain.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "queryLbu":            this.domain.userData.usingChildren
        };
        this.programCodeQueryService.getProgramCodeList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'getProgramCodeList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.programCodes;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}
