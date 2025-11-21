'use strict';
import { Injectable } from '@angular/core';
import * as lodash from 'lodash';
import { EventQueueService } from '../../../../../../appEvent/event.queue.service';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
export type ItemMasterUiConfigTypes = 'UPDATE_LANG' | 'RECORD_CHANGED' | 'SAVE_DATA' | 'ITEM_MASTER_UI_CONFIG_EDITED' | 'UPDATE_UI_CONFIG' | 'SAVE_CONFIGURATION';
@Injectable({
    providedIn: 'root',
})
export class ItemMasterUiConfigDomain extends EventQueueService<ItemMasterUiConfigTypes, any> implements DomainInterface{
    screenIsViewOnly: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    saveDataDisable: boolean;
    uiConfig: any;
    originalUiConfig: any;
    editedUiConfig: any;
    uiConfigHist: any;
    uiConfigEdited: boolean;
    uiConfigNameList: any[];
    userData: any;
    securityGroupRecord: any;
    securityGroup: any;
    viewOnly: any;

    constructor() {
        super();
        this.screenIsViewOnly = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.uiConfig = {};
        this.originalUiConfig = {};
        this.editedUiConfig = {};
        this.uiConfigHist = {};
        this.uiConfigNameList = [];
        this.uiConfigEdited = false;
    }

    /**Call on new NC Type creation */
    setDefaults(userData) {
        this.uiConfig = this.defaultUiConfig();
        this.originalUiConfig = {};
        this.uiConfigEdited = false;
    }

    defaultUiConfig() {
        return {
            "acItemMasterUiConfigPk":         0,
            "uiConfigRev":                    0,
            "lockPartNumber":                 "F",
            "lockPartRevision":               "F",
            "lockPartIsOnHold":               "F",
            "lockPartBuyer":                  "F",
            "lockPartPlanner":                "F",
            "lockPartDesc":                   "F",
            "lockProdGroup":                  "F",
            "lockProductSubgroup":            "F",
            "lockDrawingNumber":              "F",
            "lockMslLevel":                   "F",
            "lockPartCriticalityCode":        "F",
            "lockUnitOfMeasure":              "F",
            "lockCommRefNum":                 "F",
            "lockRecevingOpportunityCount":   "F",
            "lockPartStdCost":                "F",
            "lockModelNumber":                "F",
            "lockClassCode":                  "F",
            "lockInvCode":                    "F",
            "lockPartGroup":                  "F",
            "lockFactoryCode":                "F",
            "lockRouteCodeSn":                "F",
            "lockRouteNumber":                "F",
            "lockNationalStockNumber":        "F",
            "lockManufacturingPlanRequired":  "F",
            "lockPlanningApprovalType":       "F",
            "lockTimeControlledItem":         "F",
            "lockLifeCycleDuration":          "F",
            "lockShelfLife":                  "F",
            "lockShelfLifeWarningDays":       "F",
            "lockShelfLifeDaysWip":           "F",
            "lockLifeLimitDays":              "F",
            "lockRequireManufactureDate":     "F",
            "lockWarnDaysPastManufacture":    "F",
            "lockTemperatureControlledItem":  "F",
            "lockRoomLifeMinutes":            "F",
            "lockRoomLifeWarningMinutes":     "F",
            "lockCoolerLifeMinutes":          "F",
            "lockMinimumWarmupMinutes":       "F",
            "lockRequalificationLimit":       "F",
            "lockSuppressMatAllocToHost":     "F",
            "lockCureType":                   "F",
            "lockTraceBySerialNumber":        "F",
            "lockTraceByHeatCode":            "F",
            "lockTraceByLotCode":             "F",
            "lockTraceByTraceCode":           "F",
            "lockTraceByDateCode":            "F",
            "lockTraceByWorkOrder":           "F",
            "lockTraceByReceiverNumber":      "F",
            "lockTraceByUid":                 "F",
            "lockTraceByShelfLife":           "F",
            "lockTraceByInventoryItemNumber": "F",
            "lockItemType":                   "F",
            "lockAppliesToFracas":            "F",
            "lockConfigurationRequired":      "F",
            "lockLineReplaceableUnit":        "F",
            "lockHazmatControlled":           "F",
            "lockMsdsNumber":                 "F",
            "lockCotsItem":                   "F",
            "lockCustomerReportable":         "F",
            "lockSoftwareRequired":           "F",
            "lockSoftwareType":               "F",
            "lockPartType":                   "F"
        };
    }

    setUiConfig( uiConfig ) {
        if (!uiConfig || Object.keys(uiConfig).length == 0) {
            uiConfig = this.defaultUiConfig();
        }
        this.uiConfig = uiConfig;
        this.originalUiConfig = lodash.cloneDeep( uiConfig );
        this.uiConfigEdited = false;
    }

    saveUiConfigCallback( savedUiConfig, newUiConfig ) {
        this.uiConfig = savedUiConfig;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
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

    clear(){
        
    }

}

