import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {ItemMasterDomain} from "./itemMaster.domain";
import {map} from "rxjs/operators";
import {
    TipQaUiElement,
    TipQaUiElementId
} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {GetItemMasterQueryResponseObject} from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseObject.model";
import { AcItemMasterUiConfig } from "src/sm_client/app/common/dataservice/domain/acItemMasterUiConfig.model";
import { GetItemMasterUiConfigRequestDTO } from "src/sm_client/app/common/dataservice/dto/getItemMasterUiConfigRequestDTO.model";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";

export class ItemMasterCommonController extends BaseComponentController {
    domain: ItemMasterDomain;
    receiving: boolean;
    isFromUIConfig: boolean;
    uiConfig: AcItemMasterUiConfig;
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;
    uiConfigPromise: Promise<void>;

    constructor(name: string, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, itemMasterDomain, tipSharedService);
        this.domain = itemMasterDomain;
        this.setAccess();
    }

    onInit(): void {
        super.onInit();
        this.isFromUIConfig = this.tipSharedService.stateInfoService.getCurrentState().includes('uiconfig');
        this.uiConfigPromise = Promise.resolve();
        if (!this.isFromUIConfig && objectIsEmpty(this.uiConfig)) {
            this.getUiConfig();
        }
    }

    getUiConfig(): void {
        let params: GetItemMasterUiConfigRequestDTO = {
            "securityGroup": this.userData.primarySecurityGroup
        };
        this.uiConfigPromise = firstValueFrom(this.angularDataService.getItemMasterUiConfig(params)
            .pipe(map(response => response.body))).then(data => {
            if (data.itemMasterUiConfig) {
                this.uiConfig = data.itemMasterUiConfig;
            } else {
                this.installMock();
            }
        });
    }

    installMock(): void {
        this.uiConfig =  {
            "lockPartNumber": "F",
            "lockPartRevision": "F",
            "lockPartIsOnHold": "F",
            "lockPartBuyer": "F",
            "lockPartPlanner": "F",
            "lockPartDesc": "F",
            "lockProdGroup": "F",
            "lockProductSubgroup": "F",
            "lockDrawingNumber": "F",
            "lockMslLevel": "F",
            "lockPartCriticalityCode": "F",
            "lockUnitOfMeasure": "F",
            "lockCommRefNum": "F",
            "lockRecevingOpportunityCount": "F",
            "lockPartStdCost": "F",
            "lockModelNumber": "F",
            "lockClassCode": "F",
            "lockInvCode": "F",
            "lockPartGroup": "F",
            "lockFactoryCode": "F",
            "lockRouteCodeSn": "F",
            "lockRouteNumber": "F",
            "lockNationalStockNumber": "F",
            "lockManufacturingPlanRequired": "F",
            "lockPlanningApprovalType": "F",
            "lockTimeControlledItem": "F",
            "lockLifeCycleDuration": "F",
            "lockShelfLife": "F",
            "lockShelfLifeWarningDays": "F",
            "lockShelfLifeDaysWip": "F",
            "lockLifeLimitDays": "F",
            "lockRequireManufactureDate": "F",
            "lockWarnDaysPastManufacture": "F",
            "lockTemperatureControlledItem": "F",
            "lockRoomLifeMinutes": "F",
            "lockRoomLifeWarningMinutes": "F",
            "lockCoolerLifeMinutes": "F",
            "lockMinimumWarmupMinutes": "F",
            "lockRequalificationLimit": "F",
            "lockSuppressMatAllocToHost": "F",
            "lockCureType": "F",
            "lockTraceBySerialNumber": "F",
            "lockTraceByHeatCode": "F",
            "lockTraceByLotCode": "F",
            "lockTraceByTraceCode": "F",
            "lockTraceByDateCode": "F",
            "lockTraceByWorkOrder": "F",
            "lockTraceByReceiverNumber": "F",
            "lockTraceByUid": "F",
            "lockTraceByShelfLife": "F",
            "lockTraceByInventoryItemNumber": "F",
            "lockItemType": "F",
            "lockAppliesToFracas": "F",
            "lockConfigurationRequired": "F",
            "lockLineReplaceableUnit": "F",
            "lockHazmatControlled": "F",
            "lockMsdsNumber": "F",
            "lockCotsItem": "F",
            "lockCustomerReportable": "F",
            "lockSoftwareRequired": "F",
            "lockSoftwareType": "F",
            "lockPartType": "F",
        };
    }

    navToTab(url: string, reload?: boolean): void {
        if (reload) {
            this.navigationService.goToState(url, {}, {reload:url});
        } else {
            this.navigationService.goToState(url);
        }

    }

    isFieldReadOnly(): boolean {
        return this.domain.isViewOnly() ||
            (this.domain.newRecord == false &&
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
                    this.domain.currentSelectedRecord.RStatus == "I"
                )
            );
    }

    setAccess(): void {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        this.domain.accessType = this.userData.menuAccessMap.MDfrmItemMaster953 ? this.userData.menuAccessMap.MDfrmItemMaster953.accessType : 'V';
        if (this.domain.accessType && this.domain.accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    setRecord(record): void {
        this.domain.modifiedItemMasterRecord = null;
        this.domain.currentSelectedRecord = record;
        this.domain.recordCreationInProcess = false;
        this.domain.deleteDisable = this.domain.accessType != "E";
        this.domain.createNewDisable = this.domain.accessType != "E";
        this.domain.headerDisable = this.domain.accessType != "E";
        this.updateHeaderInfo(record);
    }

    openCurrentRecordModal(data, isScreenReadOnly) : void {
        if (data) {
            this.domain.dispatchEvent("OPEN_HOLD_MODAL", {gItemMasterHold: data, isScreenReadOnly: isScreenReadOnly});
        }
    }

    updateHeaderInfo(data: GetItemMasterQueryResponseObject): void {
        this.domain.headerData.partNumber = data ? data.partNumber : "";
        this.domain.headerData.partDesc = data ? data.partDesc : "";

        if (data && data.manufacturingPlanRequired) {
            this.domain.headerData.manufacturingPlanRequired = data.manufacturingPlanRequired === 'T' ? 'T' : 'F';
            this.domain.headerData.planningApprovalType = data.planningApprovalType;
        } else {
            this.domain.headerData.manufacturingPlanRequired = 'F';
            this.domain.headerData.planningApprovalType = data ? data.planningApprovalType : null;
        }
    }

    getSnSetUp(): void {
        this.tipSharedService.angularDataService.getSnSetup().pipe(map(response => response.body)).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.snSetupObj = data.snSetup;
            }
        });
    }

    disableValidationIcons(elements): void {
        elements.forEach(element => {
            element.isValidationIconDisabled = true;
        });
    }

    getMslLevelObjectArray(): any {
        return [
            {   
                id: '',
                name: '',
                toString: function() {
                    return '';
                  }
            },
            {
                id: '1',
                name: '1'
            },
            {
                id: '2',
                name: '2'
            },
            {
                id: '3',
                name: '3'
            },
            {
                id: '3a',
                name: '3a'
            },
            {
                id: '4',
                name: '4'
            },
            {
                id: '5',
                name: '5'
            },
            {
                id: '5a',
                name: '5a'
            },
            {
                id: '6',
                name: '6'
            }];
    }

    getPartTypeObjectArray(): any {
        return [
            {   
                id: '',
                name: '',
                toString: function() {
                    return '';
                  }
            },
            {
                id: 'DETAIL PART',
                name: 'DETAIL PART'
            },
            {
                id: 'SUB-ASSEMBLY',
                name: 'SUB-ASSEMBLY'
            },
            {
                id: 'SOFTWARE',
                name: 'SOFTWARE'
            },
            {
                id: 'STD CATALOG',
                name: 'STD CATALOG'
            },
            {
                id: 'COTS',
                name: 'COTS'
            }];
    }

    convertCheckBoxToValues(queryParam) : void {
        queryParam.partIsOnHold = (this.domain.queryData.partIsOnHold == true || this.domain.queryData.partIsOnHold == false) ? ((this.domain.queryData.partIsOnHold == true) ? "T" : "F") : undefined;
        queryParam.allowSnSpecialChars = (this.domain.queryData.allowSnSpecialChars == true || this.domain.queryData.allowSnSpecialChars == false) ? ((this.domain.queryData.allowSnSpecialChars == true) ? "T" : "F") : undefined;
        queryParam.traceBySerialNumber = (this.domain.queryData.traceBySerialNumber == true || this.domain.queryData.traceBySerialNumber == false) ? ((this.domain.queryData.traceBySerialNumber == true) ? "T" : "F") : queryParam.traceBySerialNumber;
        queryParam.traceByLotCode = (this.domain.queryData.traceByLotCode == true || this.domain.queryData.traceByLotCode == false) ? ((this.domain.queryData.traceByLotCode == true) ? "T" : "F") : queryParam.traceByLotCode;
        queryParam.traceByDateCode = (this.domain.queryData.traceByDateCode == true || this.domain.queryData.traceByDateCode == false) ? ((this.domain.queryData.traceByDateCode == true) ? "T" : "F") : queryParam.traceByDateCode;
        queryParam.traceByReceiverNumber = (this.domain.queryData.traceByReceiverNumber == true || this.domain.queryData.traceByReceiverNumber == false) ? ((this.domain.queryData.traceByReceiverNumber == true) ? "T" : "F") : queryParam.traceByReceiverNumber;
        queryParam.traceByHeatCode = (this.domain.queryData.traceByHeatCode == true || this.domain.queryData.traceByHeatCode == false) ? ((this.domain.queryData.traceByHeatCode == true) ? "T" : "F") : queryParam.traceByHeatCode;
        queryParam.traceByTraceCode = (this.domain.queryData.traceByTraceCode == true || this.domain.queryData.traceByTraceCode == false) ? ((this.domain.queryData.traceByTraceCode == true) ? "T" : "F") : queryParam.traceByTraceCode;
        queryParam.traceByWorkOrder = (this.domain.userData.traceByWorkOrder == true || this.domain.userData.traceByWorkOrder == false) ? ((this.domain.userData.traceByWorkOrder == true) ? "T" : "F") : queryParam.traceByWorkOrder;
        queryParam.traceByUid = (this.domain.userData.traceByUid == true || this.domain.userData.traceByUid == false) ? ((this.domain.userData.traceByUid == true) ? "T" : "F") : queryParam.traceByUid;
        queryParam.traceByInventoryItemNumber = (this.domain.userData.traceByInventoryItemNumber == true || this.domain.userData.traceByInventoryItemNumber == false) ? ((this.domain.userData.traceByInventoryItemNumber == true) ? "T" : "F") : queryParam.traceByInventoryItemNumber;
        queryParam.itemMake = (this.domain.userData.itemMake == true || this.domain.userData.itemMake == false) ? ((this.domain.userData.itemMake == true) ? "T" : "F") : undefined;
        queryParam.itemBuy = (this.domain.userData.itemBuy == true || this.domain.userData.itemBuy == false) ? ((this.domain.userData.itemBuy == true) ? "T" : "F") : undefined;
        queryParam.itemCfeGfe = (this.domain.userData.itemCfeGfe == true || this.domain.userData.itemCfeGfe == false) ? ((this.domain.userData.itemCfeGfe == true) ? "T" : "F") : undefined;
        queryParam.inspRequired = (this.domain.userData.inspRequired == true || this.domain.userData.inspRequired == false) ? ((this.domain.userData.inspRequired == true) ? "T" : "F") : undefined;
        queryParam.riPlanningRequired = (this.domain.userData.riPlanningRequired == true || this.domain.userData.riPlanningRequired == false) ? ((this.domain.userData.riPlanningRequired == true) ? "T" : "F") : undefined;
        queryParam.appliesToFracas = (this.domain.userData.appliesToFracas == true || this.domain.userData.appliesToFracas == false) ? ((this.domain.userData.appliesToFracas == true) ? "T" : "F") : undefined;
        queryParam.configurationRequired = (this.domain.userData.configurationRequired == true || this.domain.userData.configurationRequired == false) ? ((this.domain.userData.configurationRequired == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseOpenIp = (this.domain.userData.prvntWoCloseOpenIp == true || this.domain.userData.prvntWoCloseOpenIp == false) ? ((this.domain.userData.prvntWoCloseOpenIp == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseOpenNc = (this.domain.userData.prvntWoCloseOpenNc == true || this.domain.userData.prvntWoCloseOpenNc == false) ? ((this.domain.userData.prvntWoCloseOpenNc == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseMissingConfig = (this.domain.userData.prvntWoCloseMissingConfig == true || this.domain.userData.prvntWoCloseMissingConfig == false) ? ((this.domain.userData.prvntWoCloseMissingConfig == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseIncompConfig = (this.domain.userData.prvntWoCloseIncompConfig == true || this.domain.userData.prvntWoCloseIncompConfig == false) ? ((this.domain.userData.prvntWoCloseIncompConfig == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseDeviceConfig = (this.domain.userData.prvntWoCloseDeviceConfig == true || this.domain.userData.prvntWoCloseDeviceConfig == false) ? ((this.domain.userData.prvntWoCloseDeviceConfig == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseRoutedQty = (this.domain.userData.prvntWoCloseRoutedQty == true || this.domain.userData.prvntWoCloseRoutedQty == false) ? ((this.domain.userData.prvntWoCloseRoutedQty == true) ? "T" : "F") : undefined;
        queryParam.allowQtyGreaterThanOne = (this.domain.userData.allowQtyGreaterThanOne == true || this.domain.userData.allowQtyGreaterThanOne == false) ? ((this.domain.userData.allowQtyGreaterThanOne == true) ? "T" : "F") : undefined;
        queryParam.manageByAssetNumber = (this.domain.userData.manageByAssetNumber == true || this.domain.userData.manageByAssetNumber == false) ? ((this.domain.userData.manageByAssetNumber == true) ? "T" : "F") : undefined;
        queryParam.externallyManaged = (this.domain.userData.externallyManaged == true || this.domain.userData.externallyManaged == false) ? ((this.domain.userData.externallyManaged == true) ? "T" : "F") : undefined;
        queryParam.serialNumUniqnessPn = (this.domain.userData.serialNumUniqnessPn == true || this.domain.userData.serialNumUniqnessPn == false) ? ((this.domain.userData.serialNumUniqnessPn == true) ? "P" : "") : undefined;
        queryParam.serialNumUniqnessSn = (this.domain.userData.serialNumUniqnessSn == true || this.domain.userData.serialNumUniqnessSn == false) ? ((this.domain.userData.serialNumUniqnessSn == true) ? "S" : "") : undefined;
        queryParam.serialNumUniqnessFamily = (this.domain.userData.serialNumUniqnessFamily == true || this.domain.userData.serialNumUniqnessFamily == false) ? ((this.domain.userData.serialNumUniqnessFamily == true) ? "F" : "") : undefined;
        queryParam.autoGenSnOff = (this.domain.userData.autoGenSnOff == true || this.domain.userData.autoGenSnOff == false) ? ((this.domain.userData.autoGenSnOff == true) ? "O" : "") : undefined;
        queryParam.autoGenSnScreen = (this.domain.userData.autoGenSnScreen == true || this.domain.userData.autoGenSnScreen == false) ? ((this.domain.userData.autoGenSnScreen == true) ? "S" : "") : undefined;
        queryParam.autoGenSnInterface = (this.domain.userData.autoGenSnInterface == true || this.domain.userData.autoGenSnInterface == false) ? ((this.domain.userData.autoGenSnInterface == true) ? "I" : "") : undefined;
        queryParam.softwareTypeNa = (this.domain.userData.softwareTypeNa == true || this.domain.userData.softwareTypeNa == false) ? ((this.domain.userData.softwareTypeNa == true) ? "N" : "") : undefined;
        queryParam.softwareTypeCsc = (this.domain.userData.softwareTypeCsc == true || this.domain.userData.softwareTypeCsc == false) ? ((this.domain.userData.softwareTypeCsc == true) ? "C" : "") : undefined;
        queryParam.softwareTypeCsci = (this.domain.userData.softwareTypeCsci == true || this.domain.userData.softwareTypeCsci == false) ? ((this.domain.userData.softwareTypeCsci == true) ? "I" : "") : undefined;
        queryParam.itemTypeEng = (this.domain.userData.itemTypeEng == true || this.domain.userData.itemTypeEng == false) ? ((this.domain.userData.itemTypeEng == true) ? "E" : "") : undefined;
        queryParam.itemTypeManf = (this.domain.userData.itemTypeManf == true || this.domain.userData.itemTypeManf == false) ? ((this.domain.userData.itemTypeManf == true) ? "M" : "") : undefined;
        queryParam.itemTypePhantom = (this.domain.userData.itemTypePhantom == true || this.domain.userData.itemTypePhantom == false) ? ((this.domain.userData.itemTypePhantom == true) ? "P" : "") : undefined;
        queryParam.itemTypeRepair = (this.domain.userData.itemTypeRepair == true || this.domain.userData.itemTypeRepair == false) ? ((this.domain.userData.itemTypeRepair == true) ? "R" : "") : undefined;
        queryParam.traceByShelfLife = (this.domain.userData.traceByShelfLife == true || this.domain.userData.traceByShelfLife == false) ? ((this.domain.userData.traceByShelfLife == true) ? "T" : "F") : queryParam.traceByShelfLife;
        queryParam.timeControlledItem = (this.domain.userData.timeControlledItem == true || this.domain.userData.timeControlledItem == false) ? ((this.domain.userData.timeControlledItem == true) ? "T" : "F") : undefined;
        queryParam.softwareRequired = (this.domain.userData.softwareRequired == true || this.domain.userData.softwareRequired == false) ? ((this.domain.userData.softwareRequired == true) ? "T" : "F") : undefined;
        queryParam.hazmatControlled = (this.domain.userData.hazmatControlled == true || this.domain.userData.hazmatControlled == false) ? ((this.domain.userData.hazmatControlled == true) ? "T" : "F") : undefined;
        queryParam.cotsItem = (this.domain.userData.cotsItem == true || this.domain.userData.cotsItem == false) ? ((this.domain.userData.cotsItem == true) ? "T" : "F") : undefined;
        queryParam.lineReplaceableUnit = (this.domain.userData.lineReplaceableUnit == true || this.domain.userData.lineReplaceableUnit == false) ? ((this.domain.userData.lineReplaceableUnit == true) ? "T" : "F") : undefined;
        queryParam.RStatus = this.domain.userData.activeDeactive ? "A" : "I";
        queryParam.rStatus = this.domain.userData.activeDeactive ? "A" : "I";
        queryParam.suppressMatAllocToHost = (this.domain.userData.suppressMatAllocToHost == true || this.domain.userData.suppressMatAllocToHost == false) ? ((this.domain.userData.suppressMatAllocToHost == true) ? "T" : "F") : undefined;
        queryParam.temperatureControlledItem = (this.domain.userData.temperatureControlledItem == true || this.domain.userData.temperatureControlledItem == false) ? ((this.domain.userData.temperatureControlledItem == true) ? "T" : "F") : undefined;
        queryParam.proprietary = (this.domain.userData.proprietary == true || this.domain.userData.proprietary == false) ? ((this.domain.userData.proprietary == true) ? "T" : "F") : undefined;
        queryParam.emailReceipt = (this.domain.userData.emailReceipt == true || this.domain.userData.emailReceipt == false) ? ((this.domain.userData.emailReceipt == true) ? "T" : "F") : undefined;
        queryParam.intervalControlledItem = this.domain.userData.intervalControlledItem;
        queryParam.availableForMtbfReporting = this.domain.userData.availableForMtbfReporting;
        queryParam.queryLbu = this.domain.userData.usingChildren;
    }

}
