// LINT_TAG D521509A705AB4A988B0F5A9D888853C4488C0F8AF807507EDFC6EE88B57FCAB
'use strict';
import RiPartGroupQueryService from "./riPartGroupQuery.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/angular";
import DataService from "../../../../common/dataservice/dataService";
import BaseComponentController from "../../../baseComponent.controller";
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

import { RiPartGroupQueryRequestDTO } from '../../../../common/dataservice/dto/riPartGroupQueryRequestDTO.model';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from "../../../common/enums-angular";
import {GenericCodeMaintenanceQueryComponent} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import {StateParams} from "@uirouter/core";
import {PartGroupToCommonRelationDomain} from "../riPartGroupToCommonRelation.domain";
@Component({
    selector: 'ri-part-group-query',
    templateUrl: './riPartGroupQuery.html'
})
 export class RiPartGroupQuery extends BaseComponentController implements OnInit, OnDestroy {

    riPartGroupQueryService: RiPartGroupQueryService;
    dataService: DataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    domain: PartGroupToCommonRelationDomain;
    partGroupDesc:string;
    partGroup:string;
    stateParams: StateParams;

    constructor(riPartGroupQueryService: RiPartGroupQueryService, dataService:DataService, ripartgrouptocommonrelationdomain: PartGroupToCommonRelationDomain,
                essageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService, @Inject('$rootScope') rootScope: any) {
        super("riPartGroupQuery", dataService, uiRouter, ripartgrouptocommonrelationdomain, tipSharedService);
        this.dataService = dataService;
        this.riPartGroupQueryService = riPartGroupQueryService;
        this.domain = ripartgrouptocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isPartGroupRelationActive = true;
        this.domain.accessType = this.userData?.menuAccessMap?.RIfrmRiPgrpToCrit70?.accessType;
        this.vari = this.dataService.languageObject;
    }

     ngOnDestroy(): void {
         super.onDestroy();
     }

     ngOnInit(): void {
        super.onInit();
         this.domain.dispatchEvent( 'STATE_LOADED' );
     }

    query() {
        let params: RiPartGroupQueryRequestDTO = {
            "partGroupDesc": this.partGroupDesc,
            "partGroup":     this.partGroup ? this.partGroup.toUpperCase() : this.partGroup,
            "businessUnit":  this.userData.businessUnit,
            "queryLbu":      this.domain.usingChildren
        };
        this.riPartGroupQueryService.getPartGroupListForPartGroupToCommonRel(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clearPartGroupToCommCritDomain();
                this.domain.setPartGroupListForUI(data.partGroupList);
                this.tipSharedService.uiRouter.stateService.go('app.ripartgrouptocommonrelation.ripartgrouplist', {});
            }
        });
    }

    clearFields() {
        this.partGroupDesc = "";
        this.partGroup = "";
        this.domain.usingChildren = false;
    }

}

