import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
// import { UIRouter } from "@uirouter/core";
import { NavigationService } from "../../../services/navigation.service";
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
    navigationService: NavigationService;
    vari: any[];

    constructor(tempEmptyGenericService: TempEmptyGenericService, angularDataService: AngularDataService, tempEmptyParentDomain: TempEmptyParentDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("tempEmptyGeneric", angularDataService, navigationService, tempEmptyParentDomain, tipSharedService);
        this.tempEmptyGenericService = tempEmptyGenericService;
        this.angularDataService = angularDataService;
        this.domain = tempEmptyParentDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}