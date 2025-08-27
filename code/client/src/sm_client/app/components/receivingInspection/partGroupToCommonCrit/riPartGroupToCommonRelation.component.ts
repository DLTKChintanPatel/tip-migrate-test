import { RouterModule } from '@angular/router';// LINT_TAG AFE8BE37AB2F208FBCAC14EAEA4EDEFA5B2EE0F861730A25A124C449AB2BCA09
'use strict';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import BaseComponentController from "../../baseComponent.controller";
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import { Component, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {RiPartGroupToCommonRelationService} from "./riPartGroupToCommonRelation.service";
import {
    PartGroupToCommonRelationDomain,
    PartGroupToCommonRelationDomainEventTypes
} from "./riPartGroupToCommonRelation.domain";

@Component({
    selector: 'ri-part-group-to-common-relation',
    templateUrl: './riPartGroupToCommonRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class PartGroupToCommonRelation extends BaseComponentController implements OnInit, OnDestroy{
    domain: PartGroupToCommonRelationDomain;
    angularDataService: AngularDataService;
    riPartGroupToCommmonRelationService: RiPartGroupToCommonRelationService;
    partGroupToCommonRelationDomainEventTypes: PartGroupToCommonRelationDomainEventTypes;
    constructor ( angularDataService:AngularDataService,navigationService:NavigationService, ripartgrouptocommonrelationdomain:PartGroupToCommonRelationDomain, tipSharedService: TipSharedService) {
        super( 'partGroupToCommonRelation', angularDataService,navigationService, ripartgrouptocommonrelationdomain, tipSharedService);
        this.domain = ripartgrouptocommonrelationdomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        super.activate();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.userData = this.angularDataService.getUser().getUserData();
        this.validateUnAuthorizedAccess("RIfrmRiPgrpToCrit70");
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    setRecord ( record) : void {
        this.domain.setCurrentPartGroupData(record);
        this.domain.dispatchEvent( 'PART_GROUP_RECORD_CHANGED' );
    }

    prevRecord () : void {
        if ( this.domain.partGroupList && this.domain.partGroupList.length && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.partGroupList[this.domain.currentRecordIndex]);
        }
    }

    nextRecord () : void {
        if ( this.domain.partGroupList && this.domain.partGroupList.length && this.domain.currentRecordIndex < this.domain.partGroupList.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.partGroupList[this.domain.currentRecordIndex]);
        }
    }

    firstRecord () : void {
        if ( this.domain.partGroupList && this.domain.partGroupList.length ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.partGroupList[this.domain.currentRecordIndex]);
        }
    }

    lastRecord () : void {
        if ( this.domain.partGroupList && this.domain.partGroupList.length ) {
            this.domain.currentRecordIndex = this.domain.partGroupList.length - 1;
            this.setRecord( this.domain.partGroupList[this.domain.currentRecordIndex]);
        }
    }

    allowPrev() {
        return this.domain.partGroupList && this.domain.partGroupList.length && this.domain.currentRecordIndex > 0;
    }
    allowNext() {
        return this.domain.partGroupList && this.domain.partGroupList.length && this.domain.currentRecordIndex < (this.domain.partGroupList.length - 1);
    }
}

