// LINT_TAG EB49ED3891A1E7B1455FDE8960E0CC5224BE0408733041F151275FEE6A9EC36C
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig } from './../../../grid/grid.controller';

class CustomerMasterContactController extends CustomerMasterController {
    constructor(customerMasterContactService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, customermasterservice, messageDialogBoxService) {
        super('customerMasterContact', customerMasterContactService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.customerMasterContactService = customerMasterContactService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.customerMasterService = customermasterservice;
        this.domain = customermasterdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.accessType = this.userData.menuAccessMap.MDtsGCustContact964.accessType;

        this.contactDataEdited = false;
        this.gridListContainer = this.enums.CUSTOMER_MASTER_SITE_CODE_GRID_CONTAINER;
        this.gridListGenericName = this.enums.CUSTOMER_MASTER_SITE_CODE_GRID_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);
        this.setScreenData();
        let self = this;
        $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
            self.setScreenData();
        });

        $scope.$on('DELETE_DATA', function (event, arg) {
            self.setScreenData();
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.contactDataEdited) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("CustomerMasterContact tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    setScreenData() {
        if (this.domain.selectedCustomerSiteData) {
            this.siteDataList = this.domain.selectedCustomerSiteData;
            this.siteIndex = 0;
            this.siteData = this.siteDataList[this.siteIndex];
            this.getCustomerSiteContactData();
        } else {
            this.siteDataList = [];
            this.siteIndex = -1;
            this.siteData = {};
        }
        this.screenViewOnly = this.accessType != 'E' || this.domain.viewOnly || (this.domain.currentSelectedRecord && (this.domain.currentSelectedRecord.rstatus === 'I' || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit)));
        this.contactDataEdited = false;
        this.contactNewRecord = false;
    }

    dataModified() {
        this.contactDataEdited = true;
    }

    rowCancelChanges() {
        this.selectedContact = this.selectedContactOrig;
        this.contactDataEdited = false;
        this.contactNewRecord = false;
    }

    addContact() {
        this.selectedContact = {};
        this.contactDataEdited = true;
        this.contactNewRecord = true;
        this.selectedContact.businessUnit = this.siteData.businessUnit;
        this.selectedContact.customerNumber = this.siteData.customerNumber;
        this.selectedContact.siteId = this.siteData.siteId;
        this.selectedContact.contactId = 0;
        this.selectedContact.gCustomerSiteContactsPk = 0;
        this.selectedContact.RStatus = "A";
    }

    deleteContact() {
        this.messageDialogBoxService.show("DELETE_RECORD_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteContactData();
            }
        });
    }

    deleteContactData() {
        let params = {
            "gcustomerSiteContactsPk": this.selectedContact.gcustomerSiteContactsPk
        };
        this.dataService.deleteCustomerContact(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.contactList.splice(this.selectedContactIndex, 1);
                if (this.contactList.length > 0) {
                    if (this.selectedContactIndex > 0) {
                        this.selectedContactIndex--;
                    }
                    this.selectedContact = this.contactList[this.selectedContactIndex];
                    this.selectedContactOrig = angular.copy(this.selectedContact);
                } else {
                    this.contactList = [];
                    this.selectedContact = null;
                    this.selectedContactOrig = null;
                }
            }
        });
    }

    saveContact() {
        if (this.selectedContact.lastName != null) {
            let customerSites = this.domain.selectedCustomerSiteData ;
            if (customerSites && customerSites.length > 0) {
                let params = {
                    "gCustomerSiteContacts": this.selectedContact
                };
                this.dataService.saveUpdateCustomerContact(params)
                    .then(data => {
                        $log.info('saveUpdateCustomerContact: ', data);
                        if (data.data.message) {
                            this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            let tlist = data.data.customerSiteContactsData;
                            if (this.contactNewRecord == true) {
                                this.contactList.push( tlist[0] );
                                this.selectedContactIndex = (this.contactList.length - 1);
                                this.selectedContact = this.contactList[this.selectedContactIndex];
                            }
                            this.selectedContactOrig = angular.copy(this.selectedContact);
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

    getCustomerSiteContactData() {
        $log.info('getCustomerSiteContactData');
        if (this.siteDataList.length > 0) {
            let params = {
                "siteId":         this.siteData.siteId,
                "customerNumber": this.siteData.customerNumber,
                "RStatus":        "A",
                "businessUnit":   this.userData.businessUnit
            };
            this.dataService.getCustomerSiteContactData(params)
                .then(data => {
                    $log.info('getCustomerSiteContactData: ', data);
                    if (data.data.message) {
                        this.scope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.contactList = data.data.customerSiteContactsData;
                        if (this.contactList.length > 0) {
                            this.selectedContactIndex = 0;
                            this.selectedContact = this.contactList[this.selectedContactIndex];
                            this.selectedContactOrig = angular.copy(this.selectedContact);
                        } else {
                            this.contactList = [];
                            this.selectedContact = null;
                            this.selectedContactOrig = null;
                        }
                    }
                });
        } else {
            this.contactList = [];
            this.selectedContact = null;
            this.selectedContactOrig = null;
        }
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (self.siteDataList.length > 0) {
                if (keys.length == 0 && self.siteData == null) {
                    e.component.selectRowsByIndexes(0);
                    self.siteIndex = 0;
                    self.siteData = (self.siteDataList && self.siteDataList.length > 0) ? self.siteDataList[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.siteDataList.indexOf(self.siteData));
                    self.siteIndex = self.siteDataList.indexOf(self.siteData);
                    self.siteData = self.siteDataList[self.siteDataList.indexOf(self.siteData)];
                }
                self.getCustomerSiteContactData();
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // self.siteIndex = self.siteDataList.indexOf(e.selectedRowsData[0]);
            // self.siteData = self.siteDataList[self.siteDataList.indexOf(e.selectedRowsData[0])];
            // self.getCustomerSiteContactData();
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.siteData = e.data;
                self.getCustomerSiteContactData();
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridListConfig, self.vari[0]);
        };

        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'institution',
                "caption":   lang.INSTITUTION
            },
            {
                "alignment": 'center',
                "dataField": 'address1',
                "caption":   lang.ADDRESS_1
            },
            {
                "alignment": 'center',
                "dataField": 'address2',
                "caption":   lang.ADDRESS_2
            },
            {
                "alignment": 'center',
                "dataField": 'address3',
                "caption":   lang.ADDRESS_3
            },
            {
                "alignment": 'center',
                "dataField": 'address4',
                "caption":   lang.ADDRESS_4
            },
            {
                "alignment": 'center',
                "dataField": 'city',
                "caption":   lang.CITY
            },
            {
                "alignment": 'center',
                "dataField": 'state',
                "caption":   lang.STATE
            },
            {
                "alignment": 'center',
                "dataField": 'county',
                "caption":   lang.COUNTY
            },
            {
                "alignment": 'center',
                "dataField": 'province',
                "caption":   lang.PROVINCE
            },
            {
                "alignment": 'center',
                "dataField": 'country',
                "caption":   lang.COUNTRY
            },
            {
                "alignment": 'center',
                "dataField": 'postalCode',
                "caption":   lang.ZIP_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'hostAddressId',
                "caption":   lang.HOST_ADDRESS_ID
            }
        ];
        return columns;
    }

    //navigation
    prevRecord() {
        if (this.contactList && this.contactList.length > 1 && this.selectedContactIndex > 0) {
            this.selectedContactIndex--;
            this.selectedContact = this.contactList[this.selectedContactIndex];
        }
    }

    nextRecord() {
        if (this.contactList && this.contactList.length > 1 && this.selectedContactIndex < this.contactList.length - 1) {
            this.selectedContactIndex++;
            this.selectedContact = this.contactList[this.selectedContactIndex];
        }
    }

    firstRecord() {
        if (this.contactList && this.contactList.length > 1) {
            this.selectedContactIndex = 0;
            this.selectedContact = this.contactList[this.selectedContactIndex];
        }
    }

    lastRecord() {
        if (this.contactList && this.contactList.length > 1) {
            this.selectedContactIndex = this.contactList.length - 1;
            this.selectedContact = this.contactList[this.selectedContactIndex];
        }
    }

    allowPrev() {
        let result = (this.selectedContactIndex > 0 ? true : false);
        if (this.contactDataEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.contactList) {
            result = (this.selectedContactIndex < (this.contactList.length - 1) ? true : false);
            if (this.contactDataEdited == true) {
                result = false;
            }
        }
        return result;
    }
}

export default CustomerMasterContactController;
