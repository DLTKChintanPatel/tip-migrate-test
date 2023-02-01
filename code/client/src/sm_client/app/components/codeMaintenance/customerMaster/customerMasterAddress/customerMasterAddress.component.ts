import {Component, OnDestroy, OnInit} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {CustomerMasterDomain} from '../customerMaster.domain';
import {CustomerMasterCommonController} from "../customerMasterCommon.controller";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {CustomerMasterAddressService} from "./customerMasterAddress.service";
import {DOMAIN_EVENT_TYPES} from "../../../common/enums-angular";
import lodash from "lodash";
import {GCustomerSites} from "../../../../common/dataservice/domain/gCustomerSites.model";
import {CustomerMasterDeleteAddressRequestDTO} from "../../../../common/dataservice/dto/customerMasterDeleteAddressRequestDTO.model";
import {CustomerMasterSaveAddressRequestDTO} from "../../../../common/dataservice/dto/customerMasterSaveAddressRequestDTO.model";
import $log from "hlog";

@Component({
    selector: 'customer-master-address',
    templateUrl: './customerMasterAddress.html'
})
export class CustomerMasterAddress extends CustomerMasterCommonController implements OnInit, OnDestroy {
    domain: CustomerMasterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    customerMasterAddressService: CustomerMasterAddressService;

    addressDataEdited: boolean;
    accessType: string;
    selectedAddressIndex: number;
    addressDataObj: GCustomerSites[];
    selectedAddress: GCustomerSites;
    selectedAddressCopy: GCustomerSites;
    addressNewRecord: boolean;
    currentScreenViewOnly: boolean;
    constructor(customerMasterAddressService: CustomerMasterAddressService, customerMasterDomain: CustomerMasterDomain, tipSharedService: TipSharedService) {
        super("customerMasterAddress", customerMasterDomain, tipSharedService);
        this.customerMasterAddressService = customerMasterAddressService;
        this.domain = customerMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.addressDataEdited = false;
        this.selectedAddress = {};
        this.accessType = this.userData.menuAccessMap.MDtsGCustAddress964.accessType;

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadCustomerSiteData(false);
            this.setScreenData();
        });
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.rowCancelChanges();
        });
        this.setScreenData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setScreenData() {
        if (this.domain.selectedCustomerSiteData) {
            this.selectedAddressIndex = 0;
            this.addressDataObj = this.domain.selectedCustomerSiteData;
            this.setSelectedAdress(this.domain.selectedCustomerSiteData[this.selectedAddressIndex]);
        } else {
            this.addressDataObj = [];
            this.setSelectedAdress({});
        }
        this.currentScreenViewOnly = this.isCurrentScreenViewOnly(this.accessType, "MDtsGCustAddress964");
    }

    dataModified() {
        this.addressDataEdited = true;
    }

    rowCancelChanges() {
        this.selectedAddress = lodash.cloneDeep(this.selectedAddressCopy);
        this.addressDataEdited = false;
        this.addressNewRecord = false;
    }

    addAddress() {
        this.selectedAddressCopy = lodash.cloneDeep(this.selectedAddress);
        this.selectedAddress = {
            "customerNumber":        this.domain.currentSelectedRecord.customerNumber,
            "RStatus":               "A",
            "businessUnit":          this.userData.businessUnit,
            "useForComplaintReport": "F"
        };
        this.addressDataEdited = true;
        this.addressNewRecord = true;
    }

    saveAddress() {
        if (this.selectedAddress.country && this.selectedAddress.address1 != null) {
            if (!this.selectedAddress.gcustomerSitesPk) {
                this.selectedAddress.gcustomerSitesPk = 0;
            }
            let params : CustomerMasterSaveAddressRequestDTO = {
                "gCustomerSites": this.selectedAddress
            };

            this.customerMasterAddressService.saveUpdateCustomerAddress(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.addressDataObj = data.gCustomerSites;
                        this.domain.selectedCustomerSiteData = lodash.cloneDeep(this.addressDataObj);
                        //this.domain.selectedCustomerSiteData = data.data.gCustomerSites;
                        if (this.addressNewRecord == true) {
                            //this.addressDataObj.push( data.data.gCustomerSites );
                            this.selectedAddressIndex = (this.addressDataObj.length - 1);
                        }
                        this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
                        this.addressNewRecord = false;
                        this.addressDataEdited = false;
                    }
                });
        } else {
            this.showWarningMessage(this.vari[0].WARRING_ENTER_CUSTOMER_ADDRESS);
        }
    }

    deleteAddress() {
        this.messageDialogBoxService.show("DELETE_RECORD_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteAddressData();
            }
        });
    }

    deleteAddressData() {
        let params : CustomerMasterDeleteAddressRequestDTO = {
            "gcustomerSitesPk": this.selectedAddress.gcustomerSitesPk,
            "customerNumber":   this.selectedAddress.customerNumber,
            "rstatus":          this.selectedAddress.RStatus,
            "businessUnit":     this.selectedAddress.businessUnit
        };
        this.customerMasterAddressService.deleteCustomerAddress(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.addressDataObj = data.gCustomerSites;
                this.domain.selectedCustomerSiteData = data.gCustomerSites;
                if (this.addressDataObj.length > 0) {
                    if (this.selectedAddressIndex == 0) {
                        this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
                    } else {
                        this.selectedAddressIndex--;
                        this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
                    }
                } else {
                    this.setSelectedAdress({});
                }
            }
        });
    }

    //navigation
    prevRecord() {
        if (this.addressDataObj && this.addressDataObj.length > 1 && this.selectedAddressIndex > 0) {
            this.selectedAddressIndex--;
            this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
        }
    }

    nextRecord() {
        if (this.addressDataObj && this.addressDataObj.length > 1 && this.selectedAddressIndex < this.addressDataObj.length - 1) {
            this.selectedAddressIndex++;
            this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
        }
    }

    firstRecord() {
        if (this.addressDataObj && this.addressDataObj.length > 1) {
            this.selectedAddressIndex = 0;
            this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
        }
    }

    lastRecord() {
        if (this.addressDataObj && this.addressDataObj.length > 1) {
            this.selectedAddressIndex = this.addressDataObj.length - 1;
            this.setSelectedAdress(this.addressDataObj[this.selectedAddressIndex]);
        }
    }

    allowFirst() {
        let result = (this.selectedAddressIndex > 0);
        if (this.addressDataEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.selectedAddressIndex > 0);
        if (this.addressDataEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.addressDataObj) {
            result = (this.selectedAddressIndex < (this.addressDataObj.length - 1));
            if (this.addressDataEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.addressDataObj) {
            result = (this.selectedAddressIndex < (this.addressDataObj.length - 1));
            if (this.addressDataEdited == true) {
                result = false;
            }
        }
        return result;
    }

    setSelectedAdress(address) {
        if (address) {
            this.selectedAddress = lodash.cloneDeep(address);
            this.selectedAddressCopy = lodash.cloneDeep(address);
        }
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.addressDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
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