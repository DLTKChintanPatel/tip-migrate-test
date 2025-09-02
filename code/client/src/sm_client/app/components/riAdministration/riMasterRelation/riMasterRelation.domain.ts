'use strict';
import { Injectable } from '@angular/core';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import * as lodash from 'lodash';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { RiMasterQueryResultRecordDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterQueryResultRecordDTO.model';
import { RiPwadmin } from 'src/sm_client/app/common/dataservice/domain/riPwadmin.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { RiMaster } from 'src/sm_client/app/common/dataservice/domain/riMaster.model';
import { RiSampLevel } from 'src/sm_client/app/common/dataservice/domain/riSampLevel.model';
import { TipSharedService } from './../../../sharedTools/tipSharedService.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type RiMasterRelationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class RiMasterRelationDomain extends EventQueueService<RiMasterRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<RiMasterQueryResultRecordDTO, RiMasterRelationDomainEventTypes> {
    currentRecordIndex: number,
    currentGridResults: (RiMasterQueryResultRecordDTO) [],
    recordEdited: boolean,
    currentSelectedRecord: RiMasterQueryResultRecordDTO,
    record: RiMasterQueryResultRecordDTO,
    originalGridData: (RiMasterQueryResultRecordDTO) [],
    newRecord: boolean,
    queryData: RiMasterRelationQueryData,
    userData: RiMasterRelationQueryData,
    businessUnit: string,
    dataGrid: GridComponent,
    gridSettings: any,
    buIndependent: boolean,
    menuAccessKey: string,
    tabInfoList: TabInfo[],
    viewOnly: boolean,
    partNumberMRUValues: string[],
    supplierMRUValues: string[],
     siteCodeMRUValues: string[],
    siteCodeList: string[],
    memoText: string,
    memoTextEdited: boolean,
    customTabSettings: CustomTabInfoListSettings,
    copycurrentSelectedRecord: RiMasterQueryResultRecordDTO,
    readOnly: boolean,
    siteCodeArrayForQuery: string[],
    riPwAdmin: RiPwadmin,
    riSetup: RiSetup,
    currentRiMasterRelRecordIndex: number,
    originalRecord: RiMaster,
    riMasterRelationSamplingList: RiSampLevel[],
    partNumberDisabled: boolean,
    partRevisionDisabled: boolean,
    supplierSiteCodeDisabled: boolean,
    partFamilyDisabled: boolean,
    manufacturerDisabled: boolean,
    navigationService: NavigationService,
    relationDataEdited: boolean,
    newRecordNavigationState: string;

    constructor (tipSharedService: TipSharedService) {
        super();
        // Removed UI-Router reference - replaced with NavigationService
        this.buIndependent = false;
        this.menuAccessKey = 'RIfrmRiMaster70';
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("app.rimasterrelation", this.customTabSettings);
        this.clear();
    }

    getTabSettings(): CustomTabInfoListSettings {
        return [
            {
                title:  'QUERY',
                url:    'query',
                name:   CODE_MAINTENANCE_TABS.QUERY,
            },
            {
                title:  'LIST',
                url:    'list',
                name:   CODE_MAINTENANCE_TABS.LIST,
            },
            {
                title:  'SKIP_LOT',
                url:    'skiplot',
                name:   'skipLot',
            },
            {
                title:  'FIRST_RECEIPT',
                url:    'firstreceipt',
                name:   'firstReceipt',
            },
            {
                title:  'SAMPLING',
                url:    'sampling',
                name:   'sampling',
            }
        ]
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.clearQueryData();
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.record = {};
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = {};
        this.riPwAdmin = {};
        this.riSetup = {};
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: RiMasterQueryResultRecordDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: RiMasterQueryResultRecordDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: RiMasterQueryResultRecordDTO) {
        this.currentSelectedRecord = currentSelectedRecord;
        this.record = lodash.cloneDeep(this.currentSelectedRecord);
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.memoTextEdited = false;
    }

    getNewRecord(userData: any): RiMasterQueryResultRecordDTO {
        return {
            isSkipLotModified:      false,
            isFirstReceiptModified: false,
            isSamplingModified:     false,
            rstatus:                "A",
            partRevision:           this.newRecordNavigationState == "app.rimasterrelation.rimasterrelationsampling"
                                        ? this.riSetup.substPartRev
                                        : null,
            partNumber:             "",
            manufacturer:           "",
            supplier:               "",
            siteCode:               "",
            partFamily:             "",
            businessUnit:           userData.businessUnit,
            riMasterPk:             0,
            useAsFirstRcpt:         "F",
            firstDate:              null,
            forceFOnNextR:          "F",
            useAsSkipLot:           "T",
            allowSkipLotTmpl:       "T",
            qualLotsReq:            1,
        };
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid = dataGrid;
    }

    getDataGrid() {
        return this.dataGrid;
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly = viewOnly;
    }

    isViewOnly() {
        return this.viewOnly;
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited = recordEdited;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord = newRecord;
    }

    isNewRecord() {
        return this.newRecord;
    }

    clearQueryData(){
        this.queryData = {
            active:                     true,
            usingChildren:              false,
            recordUsedInFirstRcptChk:   undefined,
            recordUsedInSkipLotChk:     undefined,
            disContSampl:               undefined,
            recordUsedInSampling:       undefined,
        };
        this.userData = {
            active:                     true,
            usingChildren:              false,
            recordUsedInFirstRcptChk:   undefined,
            recordUsedInSkipLotChk:     undefined,
            disContSampl:               undefined,
            recordUsedInSampling:       undefined,
        };
        this.siteCodeArrayForQuery = [];
    }
}

interface RiMasterRelationQueryData {
    active?: boolean; 
    usingChildren?: boolean;
    recordUsedInFirstRcptChk?: boolean;
    partNumber?: string;
    partRev?: string;
    supplier?: string;
    siteCode?: string;
    manufacturer?: string;
    partFamily?: string;
    dateOfFirstReceipt?: string;
    partCriticalityCode?: string;
    recordUsedInSkipLotChk?: boolean;
    lotsSkipped?: number;
    qualificationLots?: number;
    skipLots?: number;
    qualifyingLotsReq?: number;
    overrideNumberOfDays?: number;
    reasonChangedSkipLot?: string;
    dateLastInspected?: string;
    dateLastSkipped?: string;
    currentLevel?: string;
    previousLevel?: string;
    changeDirection?: string;
    revisedBy?: string;
    changeSource?: string;
    reasonChangedSampling?: string;
    currentLevelRevision?: number;
    dateRevised?: string;
    disContSampl?: boolean;
    recordUsedInSampling?: boolean;
}
