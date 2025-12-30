import {Component, OnDestroy, OnInit, viewChild, effect, ChangeDetectionStrategy} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ItemMasterDomain} from '../itemMaster.domain';
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import {ItemMasterSnControlService} from "./itemMasterSnControl.service";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import * as lodash from 'lodash';
import {ValidatePartNumberRequestDTO} from "src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model";
import { GetItemMasterQueryResponseObject } from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseObject.model";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'item-master-sn-control',
    templateUrl: './itemMasterSnControl.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule,
        PartNumberFindFormComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemMasterSnControl extends ItemMasterCommonController implements OnInit, OnDestroy {
    domain: ItemMasterDomain;
    itemMasterSnControlService: ItemMasterSnControlService;
    isDataModified: boolean;
    dataLoading: boolean;
    isScreenReadOnly: boolean;
    itemMasterRecord: GetItemMasterQueryResponseObject;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormRef = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);

    constructor(itemMasterSnControlService: ItemMasterSnControlService, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService, router: Router) {
        super("itemMasterSnControl", itemMasterDomain, tipSharedService, router);
        this.itemMasterSnControlService = itemMasterSnControlService;
        this.domain = itemMasterDomain;

        // Reactively initialize lazy loaded components when they appear in DOM
        effect(() => {
            const partNumberForm = this.partNumberFindFormRef();
            if (partNumberForm) {
                this.partNumberFindForm.componentSetter(partNumberForm);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;

        this.subscribeToEventQueueService(this.domain, "UPDATE_DOMAIN_OBJ", () => {
            this.updateDomainItemMasterObjectOnTabChange();
        });
        this.subscribeToEventQueueService(this.domain, "ERROR_ON_SAVE", (event) => {
            this.handleSavingErrors(event.payload);
        });
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });
        this.subscribeToEventQueueService(this.domain, "LOAD_ITEM_MASTER_HOLD_DATA", () => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });
        this.loadDataOnScreen();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadDataOnScreen() : void {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.domain.modifiedItemMasterRecord ? lodash.cloneDeep(this.domain.modifiedItemMasterRecord) : lodash.cloneDeep(this.domain.getCurrentSelectedRecord());
        this.manageScreenAccess();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    manageScreenAccess() : void {
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = !this.domain.modifiedItemMasterRecord;
        if (this.domain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.domain.deleteDisable = true;
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            }
        } else if (this.domain.modifiedItemMasterRecord) {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    convertStringToBoolean(property): boolean {
        return property == "T";
    }

    updateDomainItemMasterObjectOnTabChange() : void {
        if (this.itemMasterRecord) {
            if (this.isDataModified && !this.isScreenReadOnly) {
                this.domain.modifiedItemMasterRecord = this.itemMasterRecord;
            } else {
                this.domain.modifiedItemMasterRecord = this.domain.modifiedItemMasterRecord ? this.domain.modifiedItemMasterRecord : null;
            }
        }
    }

    dataChanged() : void {
        if (!this.dataLoading && !this.isScreenReadOnly) {
            this.isDataModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    promptCustSnInforChanged() : void {
        if (this.itemMasterRecord.promptCustSnInfo == "F") {
            this.itemMasterRecord.allowQtyGreaterThanOne = 'F';
        }
    }

    lowerLevelConfigChanged() : void {
        if (this.itemMasterRecord.allowDupLlForAQty == "F") {
            this.itemMasterRecord.allowDupLlForQty = null;
        }
    }

    openPartFind() : void {
        if (this.isScreenReadOnly || this.itemMasterRecord.serialNumberUniqueness != 'F') {
            return;
        }
        setTimeout(() => {
            this.partNumberFindForm.loadComponent().then(component => {
                component.showFindForm();
            });

        }, 0);
    }

    partNumberFindFormGridClickOK(rowData) : void {
        if (rowData && rowData[0].partNumber && rowData[0].partNumber == this.itemMasterRecord.partNumber) {
            this.itemMasterRecord.partFamily = rowData[0].partNumber;
            this.itemMasterRecord.patternNumber = rowData[0].patternNumber;
            this.itemMasterRecord.startingSerialNumber = rowData[0].startingSerialNumber;
            this.itemMasterRecord.endingSerialNumber = rowData[0].endingSerialNumber;
            this.itemMasterRecord.lastSerialNumberUsed = rowData[0].lastSerialNumberUsed;
            this.dataChanged();
        } else {
            if (rowData && rowData[0].partNumber && rowData[0].startingSerialNumber != "") {
                this.itemMasterRecord.partFamily = rowData[0].partNumber;
                this.itemMasterRecord.patternNumber = rowData[0].patternNumber;
                this.itemMasterRecord.startingSerialNumber = "";
                this.itemMasterRecord.lastSerialNumberUsed = "";
                this.itemMasterRecord.endingSerialNumber = "";
                this.dataChanged();
            } else {
                this.warningMessage = this.lang().ENTER_VALID_PART_FAMILY;
                this.showWarningMessage(this.warningMessage);
            }
        }
    }

    handleSavingErrors(arg) : void {
        if (arg) {
            if (arg.includes("PART_FAMILY")) {
                setTimeout(() => this.doFocus("partFamily"), 300);
            } else if (arg.includes("SERIAL_NUMBER_PATTERN")) {
                setTimeout(() => this.doFocus("snPattern"),300);
            } else if (arg.includes("PATTERN_FIRST_SN") || arg.includes("START_SN") || arg == "ENTER_VALID_SERIAL_NUMBER" || arg == "ENTER_VALID_STARTING_SERIAL_NUMBER") {
                setTimeout(() => this.doFocus("startSn"), 300);
            } else if (arg.includes("PATTERN_LAST_SN") || arg.includes("LAST_SN")) {
                setTimeout(() => this.doFocus("lastSn"), 300);
            } else if (arg.includes("PATTERN_END_SN") || arg.includes("END_SN")) {
                setTimeout(() => this.doFocus("endSn"), 300);
            }
        }
    }

    validatePnFamily(): void {
        if (this.itemMasterRecord.partFamily && this.itemMasterRecord.serialNumberUniqueness == "F") {
            let params: ValidatePartNumberRequestDTO = {
                "businessUnit": this.itemMasterRecord.businessUnit,
                "partNumber": this.itemMasterRecord.partFamily
            };
            this.itemMasterSnControlService.validatePartNum(params).subscribe(data => {
                if (!data.isValidPartNumber) {
                    this.showWarningMessage(this.lang().ENTER_VALID_PART_FAMILY);
                } else {
                    if (this.itemMasterRecord.serialNumberUniqueness == "F" && this.itemMasterRecord.partFamily && (this.itemMasterRecord.partNumber != this.itemMasterRecord.partFamily)) {
                        if (data.gItemMaster.startingSerialNumber != "") {
                            this.itemMasterRecord.startingSerialNumber = "";
                            this.itemMasterRecord.lastSerialNumberUsed = "";
                            this.itemMasterRecord.endingSerialNumber = "";
                            this.itemMasterRecord.patternNumber = data.gItemMaster.patternNumber;
                        } else {
                            this.showWarningMessage(this.lang().ENTER_VALID_PART_FAMILY);
                        }
                    } else if (this.itemMasterRecord.serialNumberUniqueness == "F" && this.itemMasterRecord.partFamily && (this.itemMasterRecord.partNumber == this.itemMasterRecord.partFamily)) {
                        this.itemMasterRecord.patternNumber = data.gItemMaster.patternNumber;
                        this.itemMasterRecord.startingSerialNumber = data.gItemMaster.startingSerialNumber;
                        this.itemMasterRecord.endingSerialNumber = data.gItemMaster.endingSerialNumber;
                        this.itemMasterRecord.lastSerialNumberUsed = data.gItemMaster.lastSerialNumberUsed;
                    }
                }
            });
        }
    }

    disableForPartFamily(): boolean {
        return (this.itemMasterRecord.partFamily && this.itemMasterRecord.serialNumberUniqueness == 'F' && (this.itemMasterRecord.partNumber != this.itemMasterRecord.partFamily));
    }

    autoAssignToggle(): void {
        if (this.itemMasterRecord.autoGenSnWorkOrder == 'T') {
            this.itemMasterRecord.patternNumber = '';
            this.itemMasterRecord.allowSnSpecialChars = 'T';
        }
    }

    cleanup(eventType, transitionInfo?): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.isDataModified || this.domain.modifiedItemMasterRecord) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    this.updateDomainItemMasterObjectOnTabChange();
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
