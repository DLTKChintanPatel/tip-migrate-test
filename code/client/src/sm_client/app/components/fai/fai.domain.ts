// TODO: Fix hlog import - import $log from "hlog";
import { IpType } from './src/sm_client/app/common/dataservice/domain/ipType.model';
import { FaiDTO } from './src/sm_client/app/common/dataservice/dto/faiDTO.model';
import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import DataSource from 'devextreme/data/data_source';
import { IpPwadmin } from 'src/sm_client/app/common/dataservice/domain/ipPwadmin.model';
import { IpSetup } from 'src/sm_client/app/common/dataservice/domain/ipSetup.model';
import { DomainInterface } from "../../interfaces/domain.interface";

export type FaiDomainEventType = "FAI_RECORD_CHANGED" | "FAI_SAVE_RECORD" | "FAI_NEW_RECORD";
type modifiedType = "reviewDate" | "firstDate" | "dateModified" | "dateCompleted" | "configEffectiveDate";

export interface FaiDTOExtendedType extends Omit<FaiDTO, modifiedType> {
    userAcceptedWarnings?: string[];
    faiTypeChoice?: { id: string; name: string; }[];
    partTypeChoice?: { id: string; name: string; }[];
    reviewDate?: string | Date;
    configEffectiveDate?: string | Date;
    firstDate?: string | Date;
    dateModified?: string | Date;
    dateCompleted?: string | Date;
}

@Injectable({
    providedIn: 'root'
})
export class FaiDomain extends EventQueueService<FaiDomainEventType, any> implements DomainInterface {
    userData: any;
    userCanEdit: boolean;
    userViewOnly: boolean;
    recAreActive: boolean;
    isNewRecord: boolean;
    opCodeRequired: boolean;
    currentModified: boolean;

    mapSource: DataSource;
    selectedRow: FaiDTO;       
    faiListData: FaiDTO[];   
    faiListIdx: number;
    currentRecord: FaiDTOExtendedType;     
    gridResults: FaiDTO[];
    ipTypes: IpType[];     
    allAttachmentBarComponents: TipAttachmentBarComponent[] = []
    allAttachmentBarSettings: TipAttachmentBarComponent[];    
    ipPwadmin: IpPwadmin;
    ipSetup: IpSetup;
    queryData: any;

    lookUpParams: any = {
        appliesTo: ['APPLIES_TO_IP']
    }

    constructor() {
        super();
        this.clear();
        this.userData = {};
        this.faiListData = [];
        this.faiListIdx = -1;
        this.selectedRow = null;
        this.gridResults = [];
        this.currentRecord = {};
        this.currentModified = false;
        this.mapSource = null;

        this.userCanEdit = false;
        this.userViewOnly = true;
        this.recAreActive = true;
        this.isNewRecord = false;

        this.ipTypes = [];
        this.opCodeRequired = false;

        this.allAttachmentBarSettings = [];
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData)
    }

    setUserData(userData: any) {
        this.userData = userData;
    }
        
    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear() {}

    getSelectedListRow () {
        return this.selectedRow;
    }

    setSelectedListRow ( row: FaiDTO ) {
        this.selectedRow = row;
    }

    getUserCanEdit () {
        return this.userCanEdit;
    }

    getUserViewOnly () {
        return !this.getUserCanEdit();
    }

    setCurrentGridResults (results: FaiDTO[]) {
        this.gridResults = results;
    }

    getCurrentGridResults () {
        return this.gridResults;
    }

    setCurrentModified () {
        // TODO: Fix hlog usage - $log.info( "setCurrentModified" );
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

    getOriginalGridData(): FaiDTO[] {
        return this.faiListData;
    }

    getCurrentRecordIndex(): number {
        return this.faiListIdx;
    }

    setCurrentRecordIndex(index: number): void {
        this.faiListIdx = index;
    }
}