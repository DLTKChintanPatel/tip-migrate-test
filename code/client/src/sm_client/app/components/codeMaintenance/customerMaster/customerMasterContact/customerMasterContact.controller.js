// LINT_TAG 3DFCC21711A4F90D8C9118CDE7DC9025C7C88917D75F721C94F08E1F97C406AD
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance } from './../../../grid/grid.controller';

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
        this.screenViewOnly = (this.accessType != 'E');

        this.contactDataEdited = false;
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);
        this.setScreenData();
        let self = this;
        $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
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
            this.selectedContactListGridIndex = 0;
            this.selectedContactListGrid = this.domain.selectedCustomerSiteData[this.selectedContactListGridIndex];
            this.contactDataObj = this.domain.selectedCustomerSiteData;
        } else {
            this.contactDataObj = {};
        }
        this.contactDataEdited = false;
        this.contactNewRecord = false;
    }

    dataModified() {
        this.selectedContactCopy = angular.copy(this.selectedContact);
        this.contactDataEdited = true;
        this.contactNewRecord = false;
    }

    rowCancelChanges() {
        this.selectedContact = this.selectedContactCopy;
        this.contactDataEdited = false;
        this.contactNewRecord = false;
    }

    addContact() {
        this.selectedContactCopy = angular.copy(this.selectedContact);
        this.selectedContact = {};
        this.contactDataEdited = true;
        this.contactNewRecord = true;
    }

    deleteContact() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element('#yesNoContactWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteContactData();
    }

    deleteContactData() {
        let params = {
            "GCustomerSiteContactsPk": this.selectedAddress.GCustomerSiteContactsPk,
            "siteId":                  this.selectedContactListGrid.siteId,
            "customerNumber":          this.selectedContactListGrid.customerNumber,
            "RStatus":                 this.domain.currentSelectedRecord.RStatus,
            "businessUnit":            this.userData.businessUnit
        };
        this.dataService.deleteCustomerContact(params).then(data => {
            if (data.data.message) {
                this.scope.$emit("SET_WARNING_MESS", data.data.message);
                angular.element('#warningMess').modal('show');
            } else {
                this.contactRecordsObj = data.data.customerSiteContactsData;
                if (this.contactRecordsObj.length > 0) {
                    if (this.selectedContactIndex == 0) {
                        this.selectedContact = this.contactRecordsObj[this.selectedContactIndex];
                    } else {
                        this.selectedContactIndex--;
                        this.newRec = this.selectedContactIndex;
                        this.selectedContact = this.contactRecordsObj[this.selectedContactIndex];
                    }
                } else {
                    this.contactRecordsObj = {};
                }
            }
        });
    }

    saveContact() {
        if (this.selectedContact.lastName != null) {
            if (!this.selectedContact.gCustomerSiteContactsPk) {
                this.selectedContact.gCustomerSiteContactsPk = 0;
            }
            let params = {
                "gcustomerSiteContacts": this.selectedContact
            };

            this.dataService.saveUpdateCustomerContact(params)
                .then(data => {
                    $log.info('saveUpdateCustomerContact: ', data);
                    if (data.data.message) {
                        this.scope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.contactRecordsObj = data.data.customerSiteContactsData;
                        //this.domain.selectedCustomerSiteData = data.data.gCustomerSites;
                        if (this.contactNewRecord == true) {
                            //this.addressDataObj.push( data.data.gCustomerSites );
                            this.selectedContactIndex = (this.contactRecordsObj.length - 1);
                        }
                        this.selectedAddress = this.contactRecordsObj[this.selectedContactIndex];
                        this.contactNewRecord = false;
                        this.contactDataEdited = false;
                    }
                });
        } else {
            this.scope.$emit("SET_WARNING_MESS", this.vari[0].WARRING_ENTER_LAST_NAME);
            angular.element('#warningMess').modal('show');
        }
    }

    getCustomerSiteContactData() {
        $log.info('getCustomerSiteContactData');
        let params = {
            "siteId":         this.selectedContactListGrid.siteId,
            "customerNumber": this.selectedContactListGrid.customerNumber,
            "RStatus":        this.domain.currentSelectedRecord.RStatus,
            "businessUnit":   this.userData.businessUnit
        };
        this.dataService.getCustomerSiteContactData(params)
            .then(data => {
                $log.info('getCustomerSiteContactData: ', data);
                if (data.data.message) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.contactRecordsObj = data.data.customerSiteContactsData;
                    this.copyContactRecordsObj = {};
                    if (this.contactRecordsObj.length > 0) {
                        this.selectedContactIndex = 0;
                        this.selectedContact = this.contactRecordsObj[this.selectedContactIndex];
                        this.copyContactRecordsObj = angular.copy(this.contactRecordsObj);
                    } else {
                        this.contactRecordsObj = {};
                    }
                }
            });
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (self.contactDataObj.length > 0) {
                if (keys.length == 0 && self.selectedContactListGrid == null) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedContactListGridIndex = 0;
                    self.selectedContactListGrid = (self.contactDataObj && self.contactDataObj.length > 0) ? self.contactDataObj[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.contactDataObj.indexOf(self.selectedContactListGrid));
                    self.selectedContactListGridIndex = self.contactDataObj.indexOf(self.selectedContactListGrid);
                    self.selectedContactListGrid = self.contactDataObj[self.contactDataObj.indexOf(self.selectedContactListGrid)];
                }
                self.getCustomerSiteContactData();
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // self.selectedContactListGridIndex = self.contactDataObj.indexOf(e.selectedRowsData[0]);
            // self.selectedContactListGrid = self.contactDataObj[self.contactDataObj.indexOf(e.selectedRowsData[0])];
            // self.getCustomerSiteContactData();
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data) {
                self.selectedContactListGrid = e.data;
                self.getCustomerSiteContactData();
            }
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
        if (this.contactRecordsObj && this.contactRecordsObj.length > 1 && this.selectedContactIndex > 0) {
            this.selectedContactIndex--;
            this.selectedContact = this.contactRecordsObj[this.selectedContactIndex];
        }
    }

    nextRecord() {
        if (this.contactRecordsObj && this.contactRecordsObj.length > 1 && this.selectedContactIndex < this.contactRecordsObj.length - 1) {
            this.selectedContactIndex++;
            this.selectedContact = this.contactRecordsObj[this.selectedContactIndex];
        }
    }

    firstRecord() {
        if (this.contactRecordsObj && this.contactRecordsObj.length > 1) {
            this.selectedContactIndex = 0;
            this.selectedContact = this.contactRecordsObj[this.selectedContactIndex];
        }
    }

    lastRecord() {
        if (this.contactRecordsObj && this.contactRecordsObj.length > 1) {
            this.selectedContactIndex = this.contactRecordsObj.length - 1;
            this.selectedContact = this.contactRecordsObj[this.selectedContactIndex];
        }
    }

    allowFirst() {
        let result = (this.selectedContactIndex > 0 ? true : false);
        if (this.contactDataEdited == true) {
            result = false;
        }
        return result;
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
        if (this.contactRecordsObj) {
            result = (this.selectedContactIndex < (this.contactRecordsObj.length - 1) ? true : false);
            if (this.contactDataEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.contactRecordsObj) {
            result = (this.selectedContactIndex < (this.contactRecordsObj.length - 1) ? true : false);
            if (this.contactDataEdited == true) {
                result = false;
            }
        }
        return result;
    }
}

export default CustomerMasterContactController;
