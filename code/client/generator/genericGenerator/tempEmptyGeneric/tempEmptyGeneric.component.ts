import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import $log from 'hlog';
import { TempEmptyParentCommonController } from "../tempEmptyParentCommon.controller";
import { TempEmptyParentDomain } from "../tempEmptyParent.domain";
import { TempEmptyGenericService } from "./tempEmptyGeneric.service";

@Component({
    selector: 'temp-empty-generic',
    templateUrl: './tempEmptyGeneric.html',
})

export class TempEmptyGeneric extends TempEmptyParentCommonController implements OnInit, OnDestroy{
    tempEmptyGenericService: TempEmptyGenericService;
    angularDataService: AngularDataService;
    domain: TempEmptyParentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    constructor(tempEmptyGenericService: TempEmptyGenericService, angularDataService: AngularDataService, tempEmptyParentDomain: TempEmptyParentDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("tempEmptyGeneric", angularDataService, uiRouter, tempEmptyParentDomain, tipSharedService);
        this.tempEmptyGenericService = tempEmptyGenericService;
        this.angularDataService = angularDataService;
        this.domain = tempEmptyParentDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}