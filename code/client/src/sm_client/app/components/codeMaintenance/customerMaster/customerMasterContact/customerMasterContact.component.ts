import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {CustomerMasterDomain} from '../customerMaster.domain';
import {CustomerMasterCommonController} from "../customerMasterCommon.controller";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {CustomerMasterContactService} from "./customerMasterContact.service";
import * as lodash from 'lodash';
import {CustomerMasterDeleteContactRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterDeleteContactRequestDTO.model";
import {CustomerMasterSaveContactRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterSaveContactRequestDTO.model";
import {CustomerSiteContactRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerSiteContactRequestDTO.model";
import {GCustomerSiteContacts} from "src/sm_client/app/common/dataservice/domain/gCustomerSiteContacts.model";
import {GCustomerSites} from "src/sm_client/app/common/dataservice/domain/gCustomerSites.model";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { Router } from '@angular/router';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'customer-master-contact',
    templateUrl: './customerMasterContact.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipTrimSpaceModule
    ]
})
export class CustomerMasterContact extends CustomerMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: CustomerMasterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    customerMasterContactService: CustomerMasterContactService;

    contactList: GCustomerSiteContacts[];
    selectedContactOrig: GCustomerSiteContacts;
    selectedContactIndex: number;
    selectedContact: GCustomerSiteContacts;
    contactDataEdited: boolean;
    siteDataList: GCustomerSites[];
    contactNewRecord: boolean;
    siteIndex: number;
    siteData: GCustomerSites;
    accessType: string;
    currentScreenViewOnly: boolean;

    gridListContainer: string;
    gridListGenericName: string;
    gridHelper: GridHelper;
    gridListConfig: TipGridConfig<GCustomerSites>
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(customerMasterContactService: CustomerMasterContactService, customerMasterDomain: CustomerMasterDomain, tipSharedService: TipSharedService, router: Router) {
        super("customerMasterContact", customerMasterDomain, tipSharedService, router);
        this.customerMasterContactService = customerMasterContactService;
        this.domain = customerMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.contactDataEdited = false;
        this.selectedContact = {};
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.CUSTOMER_MASTER_SITE_CODE_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.CUSTOMER_MASTER_SITE_CODE_GRID_GENERIC_NAME;
        this.accessType = this.userData.menuAccessMap.MDtsGCustContact964.accessType;

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadCustomerSiteData(false);
        });
        this.subscribeToEventQueueService(this.domain, "SET_CURRENT_SCREEN", () => {
            this.setScreenData();
        });
        this.setScreenData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        this.setupGrid();
    }

    setupGrid() : void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.loadData();
    }

    loadData() : void {
        if (!this.siteDataList) {
            this.siteDataList = [];
        }
        this.gridListConfig = this.getListGridConfigs();
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig<GCustomerSites>(this.gridListContainer);
        gridConfig.columns = this.customerMasterContactService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (this.siteDataList.length > 0) {
                if (keys.length == 0 && this.siteData == null) {
                    e.component.selectRowsByIndexes([0]);
                    this.siteIndex = 0;
                    this.siteData = (this.siteDataList && this.siteDataList.length > 0) ? this.siteDataList[0] : {};
                } else {
                    let index = this.siteDataList.findIndex(siteData => siteData.gcustomerSitesPk == this.siteData.gcustomerSitesPk);
                    e.component.selectRowsByIndexes([index]);
                    this.siteIndex = index;
                    this.siteData = this.siteDataList[index];
                }
                this.getCustomerSiteContactData();
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.siteData = e.data;
                this.getCustomerSiteContactData();
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    setScreenData() : void {
        if (!listNullOrEmpty(this.domain.selectedCustomerSiteData)) {
            this.siteDataList = lodash.cloneDeep(this.domain.selectedCustomerSiteData);
            this.siteIndex = 0;
            this.siteData = this.siteDataList[this.siteIndex];
            this.getCustomerSiteContactData();
        } else {
            this.siteDataList = [];
            this.siteIndex = -1;
            this.siteData = {};
            this.selectedContact = {};
            this.contactList = [];
            this.selectedContactIndex = -1;
            this.selectedContactOrig = {};
        }
        this.currentScreenViewOnly = this.isCurrentScreenViewOnly(this.accessType, "MDtsGCustContact964");
        this.contactDataEdited = false;
        this.contactNewRecord = false;
    }

    dataModified() : void {
        this.contactDataEdited = true;
    }

    rowCancelChanges() : void {
        this.selectedContact = this.selectedContactOrig;
        this.contactDataEdited = false;
        this.contactNewRecord = false;
    }

    addContact() : void {
        this.selectedContact = {};
        this.contactDataEdited = true;
        this.contactNewRecord = true;
        this.selectedContact.businessUnit = this.siteData.businessUnit;
        this.selectedContact.customerNumber = this.siteData.customerNumber;
        this.selectedContact.siteId = this.siteData.siteId;
        this.selectedContact.contactId = 0;
        this.selectedContact.gcustomerSiteContactsPk = 0;
        this.selectedContact.RStatus = "A";
    }

    deleteContact() : void {
        this.messageDialogBoxService.show("DELETE_RECORD_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteContactData();
            }
        });
    }

    deleteContactData() : void {
        let params : CustomerMasterDeleteContactRequestDTO = {
            "gcustomerSiteContactsPk": this.selectedContact.gcustomerSiteContactsPk
        };
        this.customerMasterContactService.deleteCustomerContact(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.contactList.splice(this.selectedContactIndex, 1);
                if (this.contactList.length > 0) {
                    if (this.selectedContactIndex > 0) {
                        this.selectedContactIndex--;
                    }
                    this.selectedContact = this.contactList[this.selectedContactIndex];
                    this.selectedContactOrig = lodash.cloneDeep(this.selectedContact);
                } else {
                    this.contactList = [];
                    this.selectedContact = {};
                    this.selectedContactOrig = {};
                }
            }
        });
    }

    saveContact() : void {
        if (this.selectedContact.lastName != null) {
            let customerSites = this.domain.selectedCustomerSiteData ;
            if (customerSites && customerSites.length > 0) {
                let params : CustomerMasterSaveContactRequestDTO = {
                    "gCustomerSiteContacts": this.selectedContact
                };
                this.customerMasterContactService.saveUpdateCustomerContact(params)
                    .subscribe(data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            let tlist = data.customerSiteContactsData;
                            if (this.contactNewRecord == true) {
                                this.contactList.push( tlist[0] );
                                this.selectedContactIndex = (this.contactList.length - 1);
                                this.selectedContact = this.contactList[this.selectedContactIndex];
                            }
                            this.selectedContactOrig = lodash.cloneDeep(this.selectedContact);
                            this.contactNewRecord = false;
                            this.contactDataEdited = false;
                        }
                    });
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("FIRST_CREATE_ADDRESS_BFR_CNT"), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.messageDialogBoxService.show("WARRING_ENTER_LAST_NAME", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    getCustomerSiteContactData() : void {
        if (this.siteDataList.length > 0) {
            let params : CustomerSiteContactRequestDTO = {
                "siteId":         this.siteData.siteId,
                "customerNumber": this.siteData.customerNumber,
                "RStatus":        "A",
                "businessUnit":   this.userData.businessUnit
            };
            this.customerMasterContactService.getCustomerSiteContactData(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.contactList = data.customerSiteContactsData;
                        if (this.contactList.length > 0) {
                            this.selectedContactIndex = 0;
                            this.selectedContact = this.contactList[this.selectedContactIndex];
                            this.selectedContactOrig = lodash.cloneDeep(this.selectedContact);
                        } else {
                            this.contactList = [];
                            this.selectedContact = {};
                            this.selectedContactIndex = -1;
                            this.selectedContactOrig = {};
                        }
                    }
                });
        } else {
            this.contactList = [];
            this.selectedContact = {};
            this.selectedContactOrig = {};
        }
    }

    //navigation
    prevRecord() : void {
        if (this.contactList && this.contactList.length > 1 && this.selectedContactIndex > 0) {
            this.selectedContactIndex--;
            this.selectedContact = this.contactList[this.selectedContactIndex];
        }
    }

    nextRecord() : void {
        if (this.contactList && this.contactList.length > 1 && this.selectedContactIndex < this.contactList.length - 1) {
            this.selectedContactIndex++;
            this.selectedContact = this.contactList[this.selectedContactIndex];
        }
    }

    firstRecord() : void {
        if (this.contactList && this.contactList.length > 1) {
            this.selectedContactIndex = 0;
            this.selectedContact = this.contactList[this.selectedContactIndex];
        }
    }

    lastRecord() : void {
        if (this.contactList && this.contactList.length > 1) {
            this.selectedContactIndex = this.contactList.length - 1;
            this.selectedContact = this.contactList[this.selectedContactIndex];
        }
    }

    allowPrev() :boolean {
        let result = (this.selectedContactIndex > 0);
        if (this.contactDataEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() : boolean {
        let result = false;
        if (this.contactList) {
            result = (this.selectedContactIndex < (this.contactList.length - 1));
            if (this.contactDataEdited == true) {
                result = false;
            }
        }
        return result;
    }

    isContactFieldDisabled() : boolean {
        return this.currentScreenViewOnly || isObjectNullOrEmpty(this.selectedContact);
    }

    cleanup(eventType, transitionInfo?) : boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.contactDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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
