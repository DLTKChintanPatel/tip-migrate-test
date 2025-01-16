import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {ItemMasterDomain} from "./itemMaster.domain";
import {map} from "rxjs/operators";
import {
    TipQaUiElement,
    TipQaUiElementId
} from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {GetItemMasterQueryResponseObject} from "../../../common/dataservice/dto/getItemMasterQueryResponseObject.model";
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
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, itemMasterDomain, tipSharedService);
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
            this.uiRouter.stateService.go(url, {}, {reload:url});
        } else {
            this.uiRouter.stateService.go(url);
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
            },
        ];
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
            },
        ];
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
        queryParam.traceByWorkOrder = (this.domain.queryData.traceByWorkOrder == true || this.domain.queryData.traceByWorkOrder == false) ? ((this.domain.queryData.traceByWorkOrder == true) ? "T" : "F") : queryParam.traceByWorkOrder;
        queryParam.traceByUid = (this.domain.queryData.traceByUid == true || this.domain.queryData.traceByUid == false) ? ((this.domain.queryData.traceByUid == true) ? "T" : "F") : queryParam.traceByUid;
        queryParam.traceByInventoryItemNumber = (this.domain.queryData.traceByInventoryItemNumber == true || this.domain.queryData.traceByInventoryItemNumber == false) ? ((this.domain.queryData.traceByInventoryItemNumber == true) ? "T" : "F") : queryParam.traceByInventoryItemNumber;
        queryParam.itemMake = (this.domain.queryData.itemMake == true || this.domain.queryData.itemMake == false) ? ((this.domain.queryData.itemMake == true) ? "T" : "F") : undefined;
        queryParam.itemBuy = (this.domain.queryData.itemBuy == true || this.domain.queryData.itemBuy == false) ? ((this.domain.queryData.itemBuy == true) ? "T" : "F") : undefined;
        queryParam.itemCfeGfe = (this.domain.queryData.itemCfeGfe == true || this.domain.queryData.itemCfeGfe == false) ? ((this.domain.queryData.itemCfeGfe == true) ? "T" : "F") : undefined;
        queryParam.inspRequired = (this.domain.queryData.inspRequired == true || this.domain.queryData.inspRequired == false) ? ((this.domain.queryData.inspRequired == true) ? "T" : "F") : undefined;
        queryParam.riPlanningRequired = (this.domain.queryData.riPlanningRequired == true || this.domain.queryData.riPlanningRequired == false) ? ((this.domain.queryData.riPlanningRequired == true) ? "T" : "F") : undefined;
        queryParam.appliesToFracas = (this.domain.queryData.appliesToFracas == true || this.domain.queryData.appliesToFracas == false) ? ((this.domain.queryData.appliesToFracas == true) ? "T" : "F") : undefined;
        queryParam.configurationRequired = (this.domain.queryData.configurationRequired == true || this.domain.queryData.configurationRequired == false) ? ((this.domain.queryData.configurationRequired == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseOpenIp = (this.domain.queryData.prvntWoCloseOpenIp == true || this.domain.queryData.prvntWoCloseOpenIp == false) ? ((this.domain.queryData.prvntWoCloseOpenIp == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseOpenNc = (this.domain.queryData.prvntWoCloseOpenNc == true || this.domain.queryData.prvntWoCloseOpenNc == false) ? ((this.domain.queryData.prvntWoCloseOpenNc == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseMissingConfig = (this.domain.queryData.prvntWoCloseMissingConfig == true || this.domain.queryData.prvntWoCloseMissingConfig == false) ? ((this.domain.queryData.prvntWoCloseMissingConfig == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseIncompConfig = (this.domain.queryData.prvntWoCloseIncompConfig == true || this.domain.queryData.prvntWoCloseIncompConfig == false) ? ((this.domain.queryData.prvntWoCloseIncompConfig == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseDeviceConfig = (this.domain.queryData.prvntWoCloseDeviceConfig == true || this.domain.queryData.prvntWoCloseDeviceConfig == false) ? ((this.domain.queryData.prvntWoCloseDeviceConfig == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseRoutedQty = (this.domain.queryData.prvntWoCloseRoutedQty == true || this.domain.queryData.prvntWoCloseRoutedQty == false) ? ((this.domain.queryData.prvntWoCloseRoutedQty == true) ? "T" : "F") : undefined;
        queryParam.allowQtyGreaterThanOne = (this.domain.queryData.allowQtyGreaterThanOne == true || this.domain.queryData.allowQtyGreaterThanOne == false) ? ((this.domain.queryData.allowQtyGreaterThanOne == true) ? "T" : "F") : undefined;
        queryParam.manageByAssetNumber = (this.domain.queryData.manageByAssetNumber == true || this.domain.queryData.manageByAssetNumber == false) ? ((this.domain.queryData.manageByAssetNumber == true) ? "T" : "F") : undefined;
        queryParam.externallyManaged = (this.domain.queryData.externallyManaged == true || this.domain.queryData.externallyManaged == false) ? ((this.domain.queryData.externallyManaged == true) ? "T" : "F") : undefined;
        queryParam.serialNumUniqnessPn = (this.domain.queryData.serialNumUniqnessPn == true || this.domain.queryData.serialNumUniqnessPn == false) ? ((this.domain.queryData.serialNumUniqnessPn == true) ? "P" : "") : undefined;
        queryParam.serialNumUniqnessSn = (this.domain.queryData.serialNumUniqnessSn == true || this.domain.queryData.serialNumUniqnessSn == false) ? ((this.domain.queryData.serialNumUniqnessSn == true) ? "S" : "") : undefined;
        queryParam.serialNumUniqnessFamily = (this.domain.queryData.serialNumUniqnessFamily == true || this.domain.queryData.serialNumUniqnessFamily == false) ? ((this.domain.queryData.serialNumUniqnessFamily == true) ? "F" : "") : undefined;
        queryParam.autoGenSnOff = (this.domain.queryData.autoGenSnOff == true || this.domain.queryData.autoGenSnOff == false) ? ((this.domain.queryData.autoGenSnOff == true) ? "O" : "") : undefined;
        queryParam.autoGenSnScreen = (this.domain.queryData.autoGenSnScreen == true || this.domain.queryData.autoGenSnScreen == false) ? ((this.domain.queryData.autoGenSnScreen == true) ? "S" : "") : undefined;
        queryParam.autoGenSnInterface = (this.domain.queryData.autoGenSnInterface == true || this.domain.queryData.autoGenSnInterface == false) ? ((this.domain.queryData.autoGenSnInterface == true) ? "I" : "") : undefined;
        queryParam.softwareTypeNa = (this.domain.queryData.softwareTypeNa == true || this.domain.queryData.softwareTypeNa == false) ? ((this.domain.queryData.softwareTypeNa == true) ? "N" : "") : undefined;
        queryParam.softwareTypeCsc = (this.domain.queryData.softwareTypeCsc == true || this.domain.queryData.softwareTypeCsc == false) ? ((this.domain.queryData.softwareTypeCsc == true) ? "C" : "") : undefined;
        queryParam.softwareTypeCsci = (this.domain.queryData.softwareTypeCsci == true || this.domain.queryData.softwareTypeCsci == false) ? ((this.domain.queryData.softwareTypeCsci == true) ? "I" : "") : undefined;
        queryParam.itemTypeEng = (this.domain.queryData.itemTypeEng == true || this.domain.queryData.itemTypeEng == false) ? ((this.domain.queryData.itemTypeEng == true) ? "E" : "") : undefined;
        queryParam.itemTypeManf = (this.domain.queryData.itemTypeManf == true || this.domain.queryData.itemTypeManf == false) ? ((this.domain.queryData.itemTypeManf == true) ? "M" : "") : undefined;
        queryParam.itemTypePhantom = (this.domain.queryData.itemTypePhantom == true || this.domain.queryData.itemTypePhantom == false) ? ((this.domain.queryData.itemTypePhantom == true) ? "P" : "") : undefined;
        queryParam.itemTypeRepair = (this.domain.queryData.itemTypeRepair == true || this.domain.queryData.itemTypeRepair == false) ? ((this.domain.queryData.itemTypeRepair == true) ? "R" : "") : undefined;
        queryParam.traceByShelfLife = (this.domain.queryData.traceByShelfLife == true || this.domain.queryData.traceByShelfLife == false) ? ((this.domain.queryData.traceByShelfLife == true) ? "T" : "F") : queryParam.traceByShelfLife;
        queryParam.timeControlledItem = (this.domain.queryData.timeControlledItem == true || this.domain.queryData.timeControlledItem == false) ? ((this.domain.queryData.timeControlledItem == true) ? "T" : "F") : undefined;
        queryParam.softwareRequired = (this.domain.queryData.softwareRequired == true || this.domain.queryData.softwareRequired == false) ? ((this.domain.queryData.softwareRequired == true) ? "T" : "F") : undefined;
        queryParam.hazmatControlled = (this.domain.queryData.hazmatControlled == true || this.domain.queryData.hazmatControlled == false) ? ((this.domain.queryData.hazmatControlled == true) ? "T" : "F") : undefined;
        queryParam.cotsItem = (this.domain.queryData.cotsItem == true || this.domain.queryData.cotsItem == false) ? ((this.domain.queryData.cotsItem == true) ? "T" : "F") : undefined;
        queryParam.lineReplaceableUnit = (this.domain.queryData.lineReplaceableUnit == true || this.domain.queryData.lineReplaceableUnit == false) ? ((this.domain.queryData.lineReplaceableUnit == true) ? "T" : "F") : undefined;
        queryParam.RStatus = this.domain.queryData.activeDeactive ? "A" : "I";
        queryParam.rStatus = this.domain.queryData.activeDeactive ? "A" : "I";
        queryParam.suppressMatAllocToHost = (this.domain.queryData.suppressMatAllocToHost == true || this.domain.queryData.suppressMatAllocToHost == false) ? ((this.domain.queryData.suppressMatAllocToHost == true) ? "T" : "F") : undefined;
        queryParam.temperatureControlledItem = (this.domain.queryData.temperatureControlledItem == true || this.domain.queryData.temperatureControlledItem == false) ? ((this.domain.queryData.temperatureControlledItem == true) ? "T" : "F") : undefined;
        queryParam.proprietary = (this.domain.queryData.proprietary == true || this.domain.queryData.proprietary == false) ? ((this.domain.queryData.proprietary == true) ? "T" : "F") : undefined;
        queryParam.emailReceipt = (this.domain.queryData.emailReceipt == true || this.domain.queryData.emailReceipt == false) ? ((this.domain.queryData.emailReceipt == true) ? "T" : "F") : undefined;
        queryParam.intervalControlledItem = this.domain.queryData.intervalControlledItem;
        queryParam.availableForMtbfReporting = this.domain.queryData.availableForMtbfReporting;
        queryParam.queryLbu = this.domain.queryData.usingChildren;
    }

    setupNavigationParameters(){
        console.log("setupNavigationParameters getSelectedRowDataAcrossPages()", this.domain.getSelectedRowDataAcrossPages());
        console.log("setupNavigationParameters getListGridHeaderPageResults()", this.domain.getListGridHeaderPageResults());
        console.log("setupNavigationParameters allSelectedRecordIndex", this.domain.allSelectedRecordIndex);
        if(this.domain.getSelectedRowDataAcrossPages() && this.domain.getSelectedRowDataAcrossPages().length > 1){
            this.domain.navigationList = this.domain.getSelectedRowDataAcrossPages();
            this.domain.navigationIndex = this.domain.allSelectedRecordIndex;
          //  this.domain.navigationIndex = this.domain.getSelectedRowDataAcrossPages().length -1;
            this.domain.navigationAcrossPagesFlag = true;
        }else if(this.domain.getListGridHeaderPageResults()) {
            this.domain.navigationList = this.domain.getListGridHeaderPageResults();
            this.domain.navigationIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
            this.domain.navigationAcrossPagesFlag = false;
        }else{
            this.domain.navigationList = [];
            this.domain.navigationIndex = -1;
            this.domain.navigationAcrossPagesFlag = false;
        } 
    }
}
