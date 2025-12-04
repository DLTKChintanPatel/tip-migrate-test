import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { WarehouseCommonController } from "../warehouseCommon.controller";
import { WarehouseDomain } from "../warehouse.domain";
import { WarehouseFormViewService } from "./warehouseFormView.service";
import { LocationFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import * as lodash from 'lodash';
import { InterfaceProfileRequestDTO } from "src/sm_client/app/common/dataservice/dto/interfaceProfileRequestDTO.model";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { SaveWarehouseRecordRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveWarehouseRecordRequestDTO.model";
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@Component({
    selector: 'warehouse-form-view',
    templateUrl: './warehouseFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        LocationFindFormComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class WarehouseFormView extends WarehouseCommonController implements OnInit, OnDestroy{
    warehouseFormViewService: WarehouseFormViewService;
    angularDataService: AngularDataService;
    domain: WarehouseDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: { [key: string]: any };
    isDELTEKMrp: boolean;
    isOracleMrp: boolean;
    currentLocationCodeModel: string;

    @ViewChild(LocationFindFormComponent) locationFindForm: LocationFindFormComponent;

    constructor(warehouseFormViewService: WarehouseFormViewService, angularDataService: AngularDataService, warehouseDomain: WarehouseDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("warehouseFormView", angularDataService, navigationService, warehouseDomain, tipSharedService, router);
        this.warehouseFormViewService = warehouseFormViewService;
        this.angularDataService = angularDataService;
        this.domain = warehouseDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.isDELTEKMrp = false;
        this.isOracleMrp = false;
        this.getMrpTypeListoforCurrentBU();

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(this.getNewWarehouseRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_CHANGES", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CREATED", () => {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(this.getNewWarehouseRecord());
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_DELETED", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_SAVED", () => {
            this.saveData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    valueChanged() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    validationCheck() {
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        if (this.isNullOrEmpty(this.record.warehouse)) {
            this.warningMessage = this.vari[0]["PLEASE_ENTER_A_WAREHOUSE_BEFORE_CONTINUING"];
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let params : SaveWarehouseRecordRequestDTO = {
            "warehouseRecord": {
                ...this.record,
                "warehouse":            this.record.warehouse,
                "location":             this.record.location,
                "country":              this.record.country,
                "reqBaanAutomation":    this.record.reqBaanAutomation ? 'T' : 'F',
                "autoCompleteReceiver": this.record.autoCompleteReceiver ? 'T' : 'F',
                "locationAccept":       this.record.locationAccept,
                "locationReject":       this.record.locationReject,
                "locationMrb":          this.record.locationMrb,
                "locationScrap":        this.record.locationScrap,
                "locationDit":          this.record.locationDit,
                "locationAcceptBin":    this.record.locationAcceptBin,
                "locationRejectBin":    this.record.locationRejectBin,
                "locationMrbBin":       this.record.locationMrbBin,
                "locationScrapBin":     this.record.locationScrapBin,
                "locationDitBin":       this.record.locationDitBin,
                "reasonCdScrap":        this.record.reasonCdScrap,
                "reasonCdReject":       this.record.reasonCdReject,
                "reasonCdDestroy":      this.record.reasonCdDestroy,
                "costpointPrepend":     this.record.costpointPrepend,
                "costpointLeftpadRisn": this.record.costpointLeftpadRisn ? 'T' : 'F',
                "rstatus":              this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew": this.domain.newRecord
        };

        if (this.domain.newRecord) {
            params.warehouseRecord = {
                ...params.warehouseRecord,
                "warehouse": this.record.warehouse
            };
        }

        this.warehouseFormViewService.saveOrUpdateWarehouse(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else if (data.warehouseRecord) {
                if (!params.isNew) {
                    let warehouseRecord = lodash.cloneDeep(data.warehouseRecord);
                    let index = this.domain.originalGridData.findIndex(row => lodash.isEqual(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = warehouseRecord;
                    }
                    if (lodash.isEqual(this.domain.currentWarehouseGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentWarehouseGridResults[this.domain.currentRecordIndex] = warehouseRecord;
                    }
                    this.domain.currentSelectedRecord = warehouseRecord;
                    this.record = data.warehouseRecord;
                    this.record.reqBaanAutomation = this.record.reqBaanAutomation == 'T';
                    this.record.autoCompleteReceiver = this.record.autoCompleteReceiver == 'T';
                    this.record.costpointLeftpadRisn = this.record.costpointLeftpadRisn == 'T';
                } else {
                    this.record = data.warehouseRecord;
                    this.record.reqBaanAutomation = this.record.reqBaanAutomation == 'T';
                    this.record.autoCompleteReceiver = this.record.autoCompleteReceiver == 'T';
                    this.record.costpointLeftpadRisn = this.record.costpointLeftpadRisn == 'T';
                    this.domain.currentWarehouseGridResults.push(lodash.cloneDeep(this.record));
                    this.domain.originalGridData.push(lodash.cloneDeep(this.record));
                    this.domain.currentSelectedRecord = lodash.cloneDeep(this.record);
                    this.domain.currentRecordIndex = this.domain.currentWarehouseGridResults.length - 1;
                }
                this.domain.clearFlags();
            }
        });
    }

    getNewWarehouseRecord() {
        return {
            "businessUnit":         this.userData.businessUnit,
            "costpointLeftpadRisn": false,
            "reqBaanAutomation":    false,
            "autoCompleteReceiver": false
        };
    }

    isReadOnly() {
        let screenIsReadOnly =  this.domain.readOnly;
        if (!screenIsReadOnly && !this.domain.newRecord && this.domain.currentSelectedRecord) {
            screenIsReadOnly = (this.domain.currentSelectedRecord.rstatus === 'I' || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit));
        }
        return screenIsReadOnly;
    }

    openLocationFindForm(modelName) {
        this.currentLocationCodeModel = modelName;
        this.locationFindForm.showFindForm();
    }

    locationFindFormGridClickedOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.record[this.currentLocationCodeModel] = selectedRows[0].locateCode;
            this.valueChanged();
        }
    }

    checkBoxToggled(data) {
        if(data.event) {
            this.valueChanged();
        }
    }

    shouldHideItem(groupName) {
        const itemInterfaceTypeMap = {
            "costpointQCInspection": !this.isDELTEKMrp,
            "binLocation":           !this.isOracleMrp,
            "locationCodeDIT":       !this.isOracleMrp,
        };

        return itemInterfaceTypeMap[groupName];
    }

    getMrpTypeListoforCurrentBU() {
        let params: InterfaceProfileRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };

        this.warehouseFormViewService.getInterFaceProfile(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.isDELTEKMrp = data.interfaceProfileToBuDTO.find(x => x.mrpType == 'DELTEK') ? true : false;
                this.isOracleMrp = data.interfaceProfileToBuDTO.find(x => x.mrpType == 'ORACLE') ? true : false;
            }
        });
    }

    changeRecordTo(record) {
        this.record = lodash.cloneDeep(record);
    }
}