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
        this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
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

}
