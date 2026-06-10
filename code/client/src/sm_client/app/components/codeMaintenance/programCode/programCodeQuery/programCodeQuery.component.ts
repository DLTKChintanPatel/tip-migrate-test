'use strict';
import {ProgramCodeCommonController} from "../programCodeCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {Component, OnDestroy, OnInit} from "@angular/core";
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ProgramCodeDomain} from "../programCode.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {ProgramCodeQueryService} from "./programCodeQuery.service";
import {ProgramCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/programCodeListRequestDTO.model";
import {triStateCheckBoxToggled} from "../../../../utils/dxUtils/dxCheckboxUtils";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'program-code-query',
    templateUrl: './programCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class ProgramCodeQuery extends ProgramCodeCommonController implements OnInit, OnDestroy{
    programCodeQueryService: ProgramCodeQueryService;
    angularDataService: AngularDataService;
    domain: ProgramCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];

    constructor(programCodeQueryService: ProgramCodeQueryService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, programCodeDomain: ProgramCodeDomain, messageDialogBoxService: MessageDialogBoxService, router: Router) {
        super("programCodeQuery", angularDataService, navigationService, programCodeDomain, messageDialogBoxService, tipSharedService, router);
        this.programCodeQueryService = programCodeQueryService;
        this.domain = programCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    checkBoxToggled(event : any) : void {
        triStateCheckBoxToggled(event);
    }

    clearQuery() {
        this.domain.queryData = {
            usingChildren: false
        };
        this.domain.active = true;
    }

    queryData() {
        let params : ProgramCodeListRequestDTO = {
            "programCode":         this.domain.queryData.programCode,
            "programDesc":         this.domain.queryData.programDesc,
            "appliesToFracas":     this.domain.queryData.appliesToFracas == true ? "T" : this.domain.queryData.appliesToFracas == false ? "F" : null,
            "useAutogenTraceInRi": this.domain.queryData.useAutogenTraceInRi == true ? "T" : this.domain.queryData.useAutogenTraceInRi == false ? "F" : null,
            "useProgramMrbAppr":   this.domain.queryData.useProgramMrbAppr == true ? "T" : this.domain.queryData.useProgramMrbAppr == false ? "F" : null,
            "rStatus":             this.domain.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "queryLbu":            this.domain.queryData.usingChildren
        };
        this.programCodeQueryService.getProgramCodeList( params )
            .subscribe( data => {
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
