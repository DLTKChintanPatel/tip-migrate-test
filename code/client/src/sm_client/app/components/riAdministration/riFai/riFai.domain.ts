
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { omit } from 'lodash';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { RiFirstArticle } from 'src/sm_client/app/common/dataservice/domain/riFirstArticle.model';
import { RiFirstArticleTransact } from 'src/sm_client/app/common/dataservice/domain/riFirstArticleTransact.model';
import { RiPwadmin } from 'src/sm_client/app/common/dataservice/domain/riPwadmin.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { RiFaiRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiRequestDTO.model';
import { RiFaiSaveUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiSaveUpdateDTO.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type RiFaiDomainEvents = "FAI_RECORD_CHANGED" | "FAI_NEW_RECORD" | "FAI_SAVE_RECORD";

type ModifiedType = "faiComplete" | "hardCopy";

export interface QueryType extends Omit<RiFaiRequestDTO, ModifiedType> {
    faiComplete?: string | boolean;
    hardCopy?: string | boolean;
    partTypeChoice?: { id?: string, name?: string }[];
    faiTypeChoice?: { id?: string, name?: string }[];
}

type MultiType = "dateCompleted" | "dateModified" | "firstDate" | "reviewDate";
export interface ExtdRiFirstArticle extends Omit<RiFaiSaveUpdateDTO, MultiType> {
    riFAITransactList?: RiFirstArticleTransact[];
    configEffectiveDate?: Date | string;
    isFaiAttachmentRevised?: boolean | string;
    dateCompleted?: any;
    firstDate?: any;
    dateModified?: any;
    reviewDate?: any;
    operationCode?: string;
    partTypeChoice?: { id?: string, name?: string }[];
    faiTypeChoice?: { id?: string, name?: string }[];
}

@Injectable({
    providedIn: 'root',
})

export class RiFaiDomain  extends EventQueueService<RiFaiDomainEvents, any>  implements DomainInterface {

    riFaiListData: ExtdRiFirstArticle[];
    riFaiListIdx: number;
    selectedRow: ExtdRiFirstArticle;
    currentGridResults: ExtdRiFirstArticle[];
    currentRecord: ExtdRiFirstArticle;
    currentModified: boolean;
    mapSource: any;
    userCanEdit: boolean;
    userViewOnly: boolean;
    recAreActive: boolean;
    isNewRecord: boolean;
    siteCodeList: string[];
    ipTypes: any[];
    opCodeRequired: boolean;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    queryData: QueryType;
    userData: QueryType;
    riSetup: RiSetup;
    riPwAdmin: RiPwadmin;
    gridSettings: any;
    businessUnit: string;

    constructor () {
        super();
        this.clear();
        // TODO: Fix hlog usage - $log.info( "RiFaiDomain" );
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return userData.businessUnit != this.businessUnit;
    }

    clear() {
        this.riFaiListData = [];
        this.riFaiListIdx = -1;
        this.selectedRow = null;
        this.currentGridResults = [];
        this.currentRecord = {};
        this.currentModified = false;
        this.mapSource;

        this.userCanEdit = false;
        this.userViewOnly = true;
        this.recAreActive = true;
        this.isNewRecord = false;
        this.siteCodeList = [];

        this.ipTypes = [];
        this.opCodeRequired = false;
        this.userData = {};
        this.queryData = {};
    }

    getUserCanEdit () {
        return this.userCanEdit;
    }
    
    getUserViewOnly () {
        return !this.getUserCanEdit();
    }

    setCurrentModified () {
        // TODO: Fix hlog usage - $log.info( "setCurrentModified" );
        this.currentModified = true;
    }

    getCurrentModified () {
        return this.currentModified;
    }

    setCurrentRecordToNew(): void {
        this.currentRecord = {};
        this.isNewRecord = true;
    }
    
    getSelectedListRow() : ExtdRiFirstArticle{
        return this.selectedRow;
    }
    
    setSelectedListRow ( row: ExtdRiFirstArticle ): void {
        this.selectedRow = row;
    }
    
    setCurrentGridResults ( results: ExtdRiFirstArticle[] ): void {
        this.currentGridResults = results;
    }
    
    getCurrentGridResults(): ExtdRiFirstArticle[] {
        return this.currentGridResults;
    }

    getSelectedRowIndex(): number {
        return this.riFaiListIdx;
    }

    setSelectedRowIndex(index: number): void {
        this.riFaiListIdx = index;
    }

    getOriginalGridData(): ExtdRiFirstArticle[] {
        return this.riFaiListData;
    }

    setGridSetting(gridSettings: any): void {
        this.gridSettings = gridSettings;
    }

    getGridSetting(): any { 
        return this.gridSettings;
    }
}

