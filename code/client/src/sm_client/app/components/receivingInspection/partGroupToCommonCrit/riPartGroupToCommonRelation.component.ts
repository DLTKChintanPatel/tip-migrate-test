// LINT_TAG AFE8BE37AB2F208FBCAC14EAEA4EDEFA5B2EE0F861730A25A124C449AB2BCA09
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import DataService from "../../../common/dataservice/dataService";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/angular";
import BaseComponentController from "../../baseComponent.controller";
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import {AfterViewInit, Component, Inject, OnDestroy, OnInit} from "@angular/core";
import {RiPartGroupToCommonRelationService} from "./riPartGroupToCommonRelation.service";
import {
    PartGroupToCommonRelationDomain,
    PartGroupToCommonRelationDomainEventTypes
} from "./riPartGroupToCommonRelation.domain";

@Component({
    selector: 'ri-part-group-to-common-relation',
    templateUrl: './riPartGroupToCommonRelation.html'
})


export class PartGroupToCommonRelation extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit{
    domain: PartGroupToCommonRelationDomain;
    dataService: DataService;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari:any[];
    riPartGroupToCommmonRelationService: RiPartGroupToCommonRelationService;
    partGroupToCommonRelationDomainEventTypes: PartGroupToCommonRelationDomainEventTypes;
    constructor ( dataService:DataService,uiRouter:UIRouter, ripartgrouptocommonrelationdomain:PartGroupToCommonRelationDomain, tipSharedService: TipSharedService) {
        super( 'partGroupToCommonRelation', dataService,uiRouter, ripartgrouptocommonrelationdomain, tipSharedService);
        this.domain = ripartgrouptocommonrelationdomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();



        super.activate();

        this.validateUnAuthorizedAccess("RIfrmRiPgrpToCrit70");
    }

    setRecord ( record) : void {
        this.domain.setCurrentPartGroupData(record);
        this.domain.dispatchEvent( 'PART_GROUP_RECORD_CHANGED' );
    }

    // Navigation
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
    ngOnInit(): void {
      super.onInit();
      this.domain.onBusinessUnitUpdated(this.userData);
    }
    ngAfterViewInit(): void {
    }

    ngOnDestroy(): void {
    }


}


