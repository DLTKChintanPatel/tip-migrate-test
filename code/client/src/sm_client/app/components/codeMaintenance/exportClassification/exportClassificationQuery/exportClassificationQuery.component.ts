'use strict';
import {ExportClassificationCommonController} from "../exportClassificationCommon.controller";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ExportClassificationDomain} from "../exportClassification.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {ExportClassificationQueryService} from "./exportClassificationQuery.service";
import {AcExportClassificationRequestDTO} from "src/sm_client/app/common/dataservice/dto/acExportClassificationRequestDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";

@Component({
    selector: 'export-classification-query',
    templateUrl: './exportClassificationQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        CapitalizeDirective,
        TipTrimSpaceModule
    ]
})

export class ExportClassificationQuery extends ExportClassificationCommonController implements OnInit, OnDestroy{
    exportClassificationQueryService: ExportClassificationQueryService;
    angularDataService: AngularDataService;
    domain: ExportClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(exportClassificationQueryService: ExportClassificationQueryService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, exportClassificationDomain: ExportClassificationDomain, messageDialogBoxService: MessageDialogBoxService, router: Router) {
        super("exportClassificationQuery", angularDataService, navigationService, exportClassificationDomain, messageDialogBoxService, tipSharedService, router);
        this.exportClassificationQueryService = exportClassificationQueryService;
        this.domain = exportClassificationDomain;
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

    clearQuery() {
        // TODO: Fix hlog usage - $log.info('clearQuery');
        this.domain.queryData = {
            exportClassification: "",
            exportClassificationDesc: ""
        };
        this.domain.active = true;
        this.domain.includeChild = false;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info('queryData');
        let params : AcExportClassificationRequestDTO = {
            "exportClassification":     this.domain.queryData.exportClassification,
            "exportClassificationDesc": this.domain.queryData.exportClassificationDesc,
            "rStatus":                  this.domain.active == true ? "A" : "I",
            "businessUnit":             this.userData.businessUnit,
            "includeChild":             this.domain.includeChild
        };
        this.exportClassificationQueryService.getExportClassificationList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('exportClassificationList: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.exportClassificationList;
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            });
    }
}
