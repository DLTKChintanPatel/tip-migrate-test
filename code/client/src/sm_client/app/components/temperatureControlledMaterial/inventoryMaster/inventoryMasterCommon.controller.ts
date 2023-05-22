'use strict';
import lodash from 'lodash';
import moment from 'moment';
import QRCode from 'qrcode';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { InventoryMasterService } from "./inventoryMaster.service";
import { InventoryMasterDomain, TCMInventoryRecordDTOExtenedType } from "./inventoryMaster.domain";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GtLocationResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TCMInventoryFindFormQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryFindFormQueryRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';

type modifiedType = "poReleaseNum" | "dateOfInventory" | "shelfLifeExpirationDate" | "lifeLimitExpDate";

export type keyValueType = {
    displayValue: string,
    displayKey: string
}

export interface TcmInventoryRecordType extends Omit<TCMInventoryRecordDTOExtenedType, modifiedType> {
    poReleaseNum?: string | number;
    dateOfInventory?: string | Date;
    shelfLifeWarningHours?: number;
    shelfLifeExpirationDate?: string | Date;
    lifeLimitExpDate?: string | Date;
    contract?: string;
    priorityRating?: string;
    dateOfReceiver?: string | Date;
};


export class InventoryMasterCommonController extends BaseComponentController {
    gtLocationList: GtLocationResponseDTO[];
    record: TcmInventoryRecordType;
    qrOpts: { margin: number; };
    qrImage: HTMLImageElement;

    constructor(public name: string, 
        public inventoryMasterService: InventoryMasterService,
        public domain: InventoryMasterDomain,
        public tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
    }

    onAfterViewInit(): void {
        this.qrImage = $("#inventorymaster-qrcode")[0] as HTMLImageElement;
        this.qrImage.src = "";
        this.qrOpts = {
            "margin": 1,
        };
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarSettingsComponent).then(() => {
            this.clearFlags();
            this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
        });
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.copyRecordWIP = false;
        this.domain.newRecord = false;
    }

    loadGtLocationList() {
        if (!this.domain.gtLocationList || this.domain.gtLocationList.length == 0) {
            let params: GtLocationRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "rStatus":       "A",
            };
            this.tipSharedService.angularDataService.listStockRoomLocation(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal('#warningMess');
                    } else {
                        this.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList.unshift({location: ""});
                    }
                });
        }
    }

    getNextContainerVal(lotCode: string, partNumber: string) {
        let params: TCMInventoryFindFormQueryRequestDTO = {
            "lotCode":    lotCode,
            "partNumber": partNumber
        };
        return firstValueFrom(this.inventoryMasterService.getMaxContainerVal(params))
            .then(data => {
                let container = this.calculateNextContainerVal(data.maxContainerValue);
                return container;
            })
            .catch(() => {
                let container = '1';
                return container;
            });
    }

    calculateNextContainerVal(val) {
        let nextContainer = lodash.cloneDeep(val);
        nextContainer =  '' + (parseInt(nextContainer) + 1);
        return nextContainer;
    }

    formateBeforeSaving(params) {
        if (!params.inventory.dateRevised) {
            params.inventory.dateRevised = dateToFrmtDateDetailed(new Date());
        }

        if (this.domain.recordEdited && !this.domain.newRecord) {
            params.inventory.revision++;
            params.inventory.revisedBy = this.userData.loginId;
        }

        if (this.domain.newRecord) {
            if (!params.inventory.dateOfInventory) {
                params.inventory.dateOfInventory = dateToFrmtDateDetailedWithoutAmPm(new Date());
            }
            if (!params.inventory.shelfLifeExpirationDate && this.record.shelfLife) {
                params.inventory.shelfLifeExpirationDate = dateToFrmtDate(new Date(moment().add(this.record.shelfLife, 'days').toString()));
            }
        }

        if (typeof params.inventory.dateOfInventory === 'object') {
            params.inventory.dateOfInventory = dateToFrmtDateDetailedWithoutAmPm(params.inventory.dateOfInventory);
        }

        if (typeof params.inventory.dateRevised === 'object') {
            params.inventory.dateRevised = dateToFrmtDateDetailed(params.inventory.dateRevised);
        }

        if (typeof params.inventory.shelfLifeExpirationDate === 'object') {
            params.inventory.shelfLifeExpirationDate = dateToFrmtDate(params.inventory.shelfLifeExpirationDate);
        } else if (isNullOrEmpty(params.inventory.shelfLifeExpirationDate)) {
            params.inventory.shelfLifeExpirationDate = null;
        }

        if (typeof params.inventory.dateReceiverCompleted === 'object') {
            params.inventory.dateReceiverCompleted = dateToFrmtDateDetailed(params.inventory.dateReceiverCompleted);
        }

        if (typeof params.inventory.manufactureDate === 'object') {
            params.inventory.manufactureDate = dateToFrmtDate(params.inventory.manufactureDate);
        }

        if (typeof params.inventory.shelfLifeWipExpirationDate === 'object') {
            params.inventory.shelfLifeWipExpirationDate = dateToFrmtDateDetailedWithoutAmPm(params.inventory.shelfLifeWipExpirationDate);
        }

        if (typeof params.inventory.dateContainerOpened === 'object') {
            params.inventory.dateContainerOpened = dateToFrmtDateDetailed(params.inventory.dateContainerOpened);
        }

        if (typeof params.inventory.lifeLimitExpDate === 'object') {
            params.inventory.lifeLimitExpDate = dateToFrmtDate(params.inventory.lifeLimitExpDate);
        }
    }

    createIm() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.dispatchEvent('INVENTORY_MASTER_RECORD_CHANGED');
        this.tipSharedService.uiRouter.stateService.go('app.inventorymaster.inventory');
        if (this.qrImage) {
            this.qrImage.src = "";
        }
    }

    updateQRImage(record: TCMInventoryRecordDTOExtenedType) {
        let QRString = this.buildQRStringFromRecord(record);
        QRCode.toDataURL(QRString, this.qrOpts)
            .then(url => {
                this.qrImage.src = url;
            })
            .catch(error => {
                this.qrImage.src = "";
            });
    }

    buildQRStringFromRecord(record) {
        let keys = [
            { "recordKey": "partNumber", "qrKey": "PN" },
            { "recordKey": "lotCode", "qrKey": "RR" },
            { "recordKey": "container", "qrKey": "SN" },
            { "recordKey": "inventoryItemNumber", "qrKey": "INV" },
            { "recordKey": "shelfLifeExpirationDate", "qrKey": "EXPIR" },
            { "recordKey": "remainingRoomMinutes", "qrKey": "R/T S/L" },
        ];
        let QRString = "";
        for (let i = 0; i < keys.length; i++) {
            let val = record[keys[i].recordKey];
            if (val || keys[i].recordKey == 'remainingRoomMinutes') {
                if (keys[i].recordKey != 'remainingRoomMinutes') {
                    if (keys[i].recordKey == "shelfLifeExpirationDate") {
                        val = dateToFrmtDateDetailedWithoutAmPm(val);
                    }
                    QRString += keys[i].qrKey + ":" + val + "; ";
                } else {
                    QRString += keys[i].qrKey + ":" + val + " Min ";
                }
            } else {
                val = "";
                QRString += keys[i].qrKey + ":" + val + "; ";
            }
        }
        return QRString;
    }

    getShelfLifeCalcDateTypeOptions(): keyValueType[] {
        return [
            {
                "displayValue": this.getVariMessage('DATE_OF_INVENTORY'),
                "displayKey": 'I'
            },
            {
                "displayValue": this.getVariMessage('DATE_OF_MANUFACTURE'),
                "displayKey": 'M'
            },
            {
                "displayValue": this.getVariMessage('DATE_OF_RECEIPT'),
                "displayKey": 'R'
            },
            {
                "displayValue": this.getVariMessage('DATE_SHIPPED'),
                "displayKey": 'S'
            }
        ];
    }
}