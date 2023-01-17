// LINT_TAG D521509A705AB4A988B0F5A9D888853C4488C0F8AF807507EDFC6EE88B57FCAB
'use strict';
import {RiPartGroupQueryService} from "./riPartGroupQuery.service";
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
    domain: PartGroupToCommonRelationDomain;
    partGroupDesc:string;
    partGroup:string;

    constructor(riPartGroupQueryService: RiPartGroupQueryService,
                ripartgrouptocommonrelationdomain: PartGroupToCommonRelationDomain, tipSharedService: TipSharedService) {
        super("riPartGroupQuery",tipSharedService.tipHelpModalService.dataService,
            tipSharedService.uiRouter, ripartgrouptocommonrelationdomain, tipSharedService);
        this.dataService = tipSharedService.tipHelpModalService.dataService;
        this.riPartGroupQueryService = riPartGroupQueryService;
        this.domain = ripartgrouptocommonrelationdomain;
    }
    ngOnInit(): void {
        super.onInit();
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isPartGroupRelationActive = true;
        this.domain.accessType = this.userData?.menuAccessMap?.RIfrmRiPgrpToCrit70?.accessType;
        this.domain.dispatchEvent( 'STATE_LOADED' );
    }
    ngOnDestroy(): void {
         super.onDestroy();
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
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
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

