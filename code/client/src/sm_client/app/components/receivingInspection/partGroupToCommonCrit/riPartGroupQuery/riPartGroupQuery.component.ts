'use strict';
import {RiPartGroupQueryService} from "./riPartGroupQuery.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { Component, OnDestroy, OnInit } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

import { RiPartGroupQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riPartGroupQueryRequestDTO.model';
import { MESSAGE_DIALOG_BOX} from "src/sm_client/app/components/common/enums-angular";
import {PartGroupToCommonRelationDomain} from "../riPartGroupToCommonRelation.domain";
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
    selector: 'ri-part-group-query',
    templateUrl: './riPartGroupQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        CapitalizeDirective
    ]
})
 export class RiPartGroupQuery extends BaseComponentController implements OnInit, OnDestroy {

    riPartGroupQueryService: RiPartGroupQueryService;
    angularDataService: AngularDataService;
    domain: PartGroupToCommonRelationDomain;
    partGroupDesc:string;
    partGroup:string;

    constructor(riPartGroupQueryService: RiPartGroupQueryService, ripartgrouptocommonrelationdomain: PartGroupToCommonRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super("riPartGroupQuery",tipSharedService.tipHelpModalService.angularDataService,
            tipSharedService.navigationService, ripartgrouptocommonrelationdomain, tipSharedService, router);
        this.angularDataService = tipSharedService.tipHelpModalService.angularDataService;
        this.riPartGroupQueryService = riPartGroupQueryService;
        this.domain = ripartgrouptocommonrelationdomain;
    }
    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();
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
            "RStatus":       this.domain.active == true ? "A" : "I",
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
                this.router.navigate(['/app/ripartgrouptocommonrelation/ripartgrouplist']);
            }
        });
    }

    clearFields() {
        this.partGroupDesc = "";
        this.partGroup = "";
        this.domain.usingChildren = false;
    }

}

