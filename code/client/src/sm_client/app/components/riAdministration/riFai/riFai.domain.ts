
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { omit } from 'lodash';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { RiFirstArticle } from 'src/sm_client/app/common/dataservice/domain/riFirstArticle.model';
import { RiPwadmin } from 'src/sm_client/app/common/dataservice/domain/riPwadmin.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { RiFaiRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiRequestDTO.model';
import { TipAttachmentBarComponent } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

export type RiFaiDomainEvents = "FAI_RECORD_CHANGED" | "FAI_NEW_RECORD" | "FAI_SAVE_RECORD";

type ModifiedType = "faiComplete" | "hardCopy";

export interface QueryType extends Omit<RiFaiRequestDTO, ModifiedType> {
    faiComplete?: string | boolean;
    hardCopy?: string | boolean;
    partTypeChoice?: { id?: string, name?: string }[]
    faiTypeChoice?: { id?: string, name?: string }[]
}

@Injectable({
    providedIn: 'root',
})

export class RiFaiDomain  extends EventQueueService<RiFaiDomainEvents, any>  implements DomainInterface {

    riFaiListData: RiFirstArticle[];
    riFaiListIdx: number;
    selectedRow: any;
    gridResults: any[];
    currentRecord: any;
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
    riSetup: RiSetup;
    riPwAdmin: RiPwadmin;

    constructor () {
        super();
        this.clear();
        $log.info( "RiFaiDomain" );
    }

    onBusinessUnitUpdated(userData: any) {
        throw new Error('Method not implemented.');
    }

    shouldClear(userData: any): boolean {
        throw new Error('Method not implemented.');
    }

    clear() {
        this.riFaiListData = [];
        this.riFaiListIdx = -1;
        this.selectedRow = null;
        this.gridResults = [];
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
    }

    getSelectedListRow () {
        return this.selectedRow;
    }

    setSelectedListRow ( row ) {
        this.selectedRow = row;
    }

    getUserCanEdit () {
        return this.userCanEdit;
    }

    getUserViewOnly () {
        return !this.getUserCanEdit();
    }

    setCurrentGridResults ( results ) {
        this.gridResults = results;
    }

    getCurrentGridResults () {
        return this.gridResults;
    }

    setCurrentModified () {
        $log.info( "setCurrentModified" );
        this.currentModified = true;
    }

    getCurrentModified () {
        return this.currentModified;
    }

    setCurrentRecordToNew () {
        this.currentRecord = {};
        this.isNewRecord = true;
    }

    processTypesForFAI () {
        if ( this.ipTypes && this.ipTypes.length > 0 ) {
            let typeOcnt = 0;
            let typePcnt = 0;
            let limit = this.ipTypes.length;
            for ( let i = 0 ; i < limit ; i++ ) {
                if ( this.ipTypes[i].firstReceipt == 'T' ) {
                    if ( this.ipTypes[i].firstArticleKeyRel == 'O' ) {
                        typeOcnt++;
                    }
                    if ( this.ipTypes[i].firstArticleKeyRel == 'P' ) {
                        typePcnt++;
                    }
                }
            }
            this.opCodeRequired = ( typePcnt == 0 && typeOcnt > 0 ) ? true : false;
        } else {
            this.opCodeRequired = false;
        }
    }

}


