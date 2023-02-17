import { Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ItemMasterDomain} from '../itemMaster.domain';
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import $log from "hlog";
import {ItemMasterSnControlService} from "./itemMasterSnControl.service";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {PartNumberFindFormComponent} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import lodash from "lodash";
import {ValidatePartNumberRequestDTO} from "../../../../common/dataservice/dto/validatePartNumberRequestDTO.model";
import {GetItemMasterQueryResponseObject} from "../../../../common/dataservice/dto/getItemMasterQueryResponseObject.model";

@Component({
    selector: 'item-master-sn-control',
    templateUrl: './itemMasterSnControl.html'
})
export class ItemMasterSnControl extends ItemMasterCommonController implements OnInit, OnDestroy{
    domain: ItemMasterDomain;
    itemMasterSnControlService: ItemMasterSnControlService;

    isDataModified: boolean;
    dataLoading: boolean;
    isScreenReadOnly: boolean;
    itemMasterRecord: GetItemMasterQueryResponseObject;
    
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    constructor(itemMasterSnControlService: ItemMasterSnControlService, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService) {
        super("itemMasterSnControl", itemMasterDomain, tipSharedService);
        this.itemMasterSnControlService = itemMasterSnControlService;
        this.domain = itemMasterDomain;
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
    makeValidFloatingPointData(a, b,c) {

    }

    loadDataOnScreen () {
        this.dataLoading = true;
        this.itemMasterRecord = this.domain.modifiedItemMasterRecord ? lodash.cloneDeep( this.domain.modifiedItemMasterRecord ) : lodash.cloneDeep( this.domain.currentSelectedRecord );
        this.manageScreenAccess();
        setTimeout( function () {
            this.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = !this.domain.modifiedItemMasterRecord;
        if ( this.domain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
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

    convertStringToBoolean ( property ) {
        return property == "T";
    }

    convertBooleanPropertiesToString ( property ) {
        return property == true ? "T" : "F";
    }

    updateDomainItemMasterObjectOnTabChange () {
        if ( this.itemMasterRecord) {
            if ( this.isDataModified && !this.isScreenReadOnly ) {
                this.domain.modifiedItemMasterRecord = this.itemMasterRecord;
            } else {
                this.domain.modifiedItemMasterRecord = this.domain.modifiedItemMasterRecord ? this.domain.modifiedItemMasterRecord : null;
            }
        }
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    snUniquenessControlChanged() {
        if (this.itemMasterRecord.serialNumberUniqueness != "F") {
            this.itemMasterRecord.partFamily = "";
        }
    }

    promptCustSnInforChanged() {
        if (this.itemMasterRecord.promptCustSnInfo == "F") {
            this.itemMasterRecord.allowQtyGreaterThanOne = 'F';
        }
    }

    lowerLevelConfigChanged() {
        if (this.itemMasterRecord.allowDupLlForAQty == "F") {
            this.itemMasterRecord.allowDupLlForQty = null;
        }
    }

    openPartFind () {
        if (this.isScreenReadOnly || this.itemMasterRecord.serialNumberUniqueness != 'F') {
            return;
        }
        setTimeout(() => {
            this.partNumberFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
            
        }, 0);
    }

    partNumberFindFormGridClickOK ( rowData ) {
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
                this.warningMessage = this.vari[0].ENTER_VALID_PART_FAMILY;
                this.showWarningMessage(this.warningMessage);
            }
        }
    }

    handleSavingErrors(arg) {
        if (arg) {
            if (arg.includes("PART_FAMILY")) {
                setTimeout( function () {
                    $("#partFamily").focus();
                }, 300 );
            } else if (arg.includes("SERIAL_NUMBER_PATTERN")) {
                setTimeout( function () {
                    $("#snPattern").focus();
                }, 300 );
            } else if (arg.includes("PATTERN_FIRST_SN") || arg.includes("START_SN") || arg == "ENTER_VALID_SERIAL_NUMBER" || arg == "ENTER_VALID_STARTING_SERIAL_NUMBER") {
                setTimeout( function () {
                    $("#startSn").focus();
                }, 300 );
            } else if (arg.includes("PATTERN_LAST_SN") || arg.includes("LAST_SN")) {
                setTimeout( function () {
                    $("#lastSn").focus();
                }, 300 );
            } else if (arg.includes("PATTERN_END_SN") || arg.includes("END_SN")) {
                setTimeout( function () {
                    $("#endSn").focus();
                }, 300 );
            }
        }
    }

    validatePnFamily() : void {
        if (this.itemMasterRecord.partFamily && this.itemMasterRecord.serialNumberUniqueness == "F") {
            let params : ValidatePartNumberRequestDTO = {
                "businessUnit": this.itemMasterRecord.businessUnit,
                "partNumber":   this.itemMasterRecord.partFamily
            };
            this.itemMasterSnControlService.validatePartNum(params).subscribe(data =>{
                if (!data.isValidPartNumber) {
                    this.showWarningMessage(this.vari[0].ENTER_VALID_PART_FAMILY);
                } else {
                    if (this.itemMasterRecord.serialNumberUniqueness == "F" && this.itemMasterRecord.partFamily && (this.itemMasterRecord.partNumber != this.itemMasterRecord.partFamily)) {
                        if (data.gItemMaster.startingSerialNumber != "") {
                            this.itemMasterRecord.startingSerialNumber = "";
                            this.itemMasterRecord.lastSerialNumberUsed = "";
                            this.itemMasterRecord.endingSerialNumber = "";
                            this.itemMasterRecord.patternNumber = data.gItemMaster.patternNumber;
                        } else {
                            this.showWarningMessage(this.vari[0].ENTER_VALID_PART_FAMILY);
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

    disableForPartFamily() : boolean {
        return (this.itemMasterRecord.partFamily && this.itemMasterRecord.serialNumberUniqueness == 'F' && (this.itemMasterRecord.partNumber != this.itemMasterRecord.partFamily));
    }

    autoAssignToggle() : void {
        if (this.itemMasterRecord.autoGenSnWorkOrder == 'T') {
            this.itemMasterRecord.patternNumber = '';
            this.itemMasterRecord.allowSnSpecialChars = 'T';
        }
    }

    cleanup(eventType, transitionInfo?) : boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (( this.isDataModified || this.domain.modifiedItemMasterRecord ) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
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
