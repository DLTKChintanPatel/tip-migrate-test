import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { ChIdentification } from "../../common/dataservice/domain/chIdentification.model";
import { ChPwadmin } from "../../common/dataservice/domain/chPwadmin.model";
import { ChSerialMaster } from "../../common/dataservice/domain/chSerialMaster.model";
import { ChType } from "../../common/dataservice/domain/ChType.model";
import { ChListDTO } from "../../common/dataservice/dto/chListDTO.model";
import { ComplaintHandlingDTO } from "../../common/dataservice/dto/complaintHandlingDTO.model";
import { SupplierContactDTO } from "../../common/dataservice/dto/supplierContactDTO.model";
import { TipAttachmentSettings } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import $log from 'hlog';
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { StandardTextFindFormComponent } from "../common/findFormAngular/standardTextFindForm/standardTextFindForm.component";

export type ChDomaintEvents = "CH_RECORD_CHANGED";

@Injectable({
    providedIn: "root"
})

export class ComplaintHandlingDomain extends EventQueueService<ChDomaintEvents, any> implements DomainInterface {

    chResults: ChListDTO[];
    currentChRecordIndex: number;
    currentGridResults: ChListDTO[];
    chType: string;
    chTypeObject: ChType;
    chData: ComplaintHandlingDTO;
    siState: string;
    chRecord: ChIdentification;
    lockedChsn: number;
    allAttachmentBarSettings: TipAttachmentSettings[];
    defaultContacts: SupplierContactDTO[];
    chSerialMasterList: ChSerialMaster[];
    isChNonTraceble: boolean;
    isChLotControlled: boolean;
    isChSerialized: boolean;
    highestLetter: string;
    selectedListRow: ChListDTO;
    pwAdmin: ChPwadmin[];
    processEnabled: boolean;
    reassignEnabled: boolean;
    shouldAutoAllocateSerial: boolean;
    isStateFromChUIConfig: boolean;
    keyMap: Map<string, string[]>;
    memoMap: Map<string, string>;
    userData: any;
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    standardTextFindFormComponent = new LazyLoadedChildHelper<StandardTextFindFormComponent>();
    standartTextAppliesToModule: string;
    startMs: number;

    constructor() {
        super();
        this.clear();
    }


    dumpToLog () {
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
    }

    clear () {
        // this.setChList({});
        // this.setChData({});3
        this.chResults = [];
        this.currentChRecordIndex = 0;
        this.currentGridResults = [];
        this.chType = "";
        this.chTypeObject = {};
        this.chData = {};
        this.siState = null;
        this.chRecord = {};
        this.lockedChsn = 0;
        this.allAttachmentBarSettings = [];
        this.defaultContacts = [];
        this.chSerialMasterList = [];
        this.isChNonTraceble = false;
        this.isChLotControlled = false;
        this.isChSerialized = false;
        this.highestLetter = '';
        this.selectedListRow = null;
        this.pwAdmin = [];
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.shouldAutoAllocateSerial = false;
        this.isStateFromChUIConfig = false;
        this.standartTextAppliesToModule = "";
        this.clearMemoText();
    }

    clearOnStateChange(): void {
        this.keyMap = null;
    }

    setPwadmin ( pwadmin: ChPwadmin[] ): void {
        this.pwAdmin = pwadmin;
    }

    getPwadmin (): ChPwadmin[] {
        return this.pwAdmin;
    }

    setCurrentGridResults ( results: ChListDTO[] ) {
        this.currentGridResults = results;
    }

    getCurrentGridResults (): ChListDTO[] {
        return this.currentGridResults;
    }

    getSelectedListRow (): ChListDTO {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow: ChListDTO ): void {
        this.selectedListRow = selectedListRow;
    }

    setChList ( chList: ChListDTO[] ): void {
        this.chResults = chList;
    }

    getChList (): ChListDTO[] {
        return this.chResults;
    }

    setChData ( result: ComplaintHandlingDTO ): void {
        this.chData = result;
    }

    getChData (): ComplaintHandlingDTO {
        return this.chData;
    }

    setSiStateData ( result: string ): void {
        this.siState = result;
    }

    getSiStateData (): string {
        return this.siState;
    }

    setChType ( type: string ) {
        this.chType = type;
    }

    getChType (): string {
        return this.chType;
    }

    setChTypeObject ( typeObject: ChType ) {
        this.chTypeObject = typeObject;
    }

    getChTypeObject (): ChType {
        return this.chTypeObject;
    }

    setIsStateFromChUIConfig ( value: boolean ) {
        this.isStateFromChUIConfig = value;
    }

    getIsStateFromChUIConfig (): boolean {
        return this.isStateFromChUIConfig;
    }

    getChSerialMasterList (): ChSerialMaster[] {
        return this.chSerialMasterList;
    }

    setChSerialMasterList ( list: ChSerialMaster[] ) {
        this.chSerialMasterList = list;
    }

    setIsChSerialized ( isChSerialized: boolean ) {
        this.isChSerialized = isChSerialized;
    }

    getIsChSerialized (): boolean {
        return this.isChSerialized;
    }

    setIsChLotControlled ( isChLotControlled: boolean ): void {
        this.isChLotControlled = isChLotControlled;
    }

    getIsChLotControlled (): boolean {
        return this.isChLotControlled;
    }

    setIsChNonTraceble ( isChNonTraceble: boolean ): void {
        this.isChNonTraceble = isChNonTraceble;
    }

    getIsChNonTraceble (): boolean {
        return this.isChNonTraceble;
    }

    setHighestLetter ( highestLetter: string ): void {
        this.highestLetter = highestLetter;
    }

    getHighestLetter (): string {
        return this.highestLetter;
    }

    getMemoText(keyString: string): string {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        let retval: string = null;
        if (this.memoMap.has(keyString)) {
            $log.info("getMemoText: ", this.memoMap);
            retval = this.memoMap.get(keyString);
        }
        $log.info("getMemoText retval: ", retval);
        return retval;
    }

    setMemoText ( keyString: string, keyValue: string ): void {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        $log.info("setMemoText: ", keyString, keyValue);
        this.memoMap.set( keyString, keyValue );
        $log.info("setMemoText: ", this.memoMap);
    }

    clearMemoText (): void {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        $log.info("clearMemoText");
        this.memoMap.clear();
    }

    getProcessEnabled (): boolean {
        return this.processEnabled;
    }

    setProcessEnabled ( processEnabled: boolean ): void {
        this.processEnabled = processEnabled;
    }

    getReassignEnabled (): boolean {
        return this.reassignEnabled;
    }

    setReassignEnabled ( reassignEnabled: boolean ): void {
        this.reassignEnabled = reassignEnabled;
    }

    objectIsEmpty(obj): boolean {
        return (!obj || Object.keys(obj).length <= 0);
    }

    isTabDisabled (tabName: string): boolean {
        let flg = false;
        if ("chEvaluation" == tabName) {
            flg = !this.objectIsEmpty(this.chTypeObject) && this.chTypeObject.activateWe == "F";
        } else if ("chCauseCorrectiveAction" == tabName) {
            flg = !this.objectIsEmpty(this.chTypeObject) && this.chTypeObject.activateWca == "F";
        } else if ("chApprovals" == tabName) {
            flg = !this.objectIsEmpty(this.chTypeObject) && this.chTypeObject.activateWa == "F";
        } else if ("chClosure" == tabName) {
            flg = !this.objectIsEmpty(this.chTypeObject) && this.chTypeObject.activateWcl == "F";
        }
        return flg;
    }

    onBusinessUnitUpdated(userData: any): void {
        this.setUserData(userData)
    }

    setUserData(userData: any): void {
        this.userData = userData;
    }   

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

}