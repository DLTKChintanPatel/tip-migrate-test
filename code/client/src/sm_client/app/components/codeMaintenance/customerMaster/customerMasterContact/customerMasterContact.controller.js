// LINT_TAG 97D33D3FEF85D931A9E065638428CEAEF70D28270F6E0041422A2A26508EAC40
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance } from './../../../grid/grid.controller';

class CustomerMasterFormViewController extends CustomerMasterController {
    constructor(customerMasterContactService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $timeout, customermasterservice) {
        super(customerMasterContactService, dataService, $state, customermasterdomain, $stateParams, $q, $scope)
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
        this.contactDataEdited = false;
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);
        //this.setScreenData();

        this.contactListGridData = []
        // if(this.domain.contactListGridData){
        //     this.contactListGridData = this.domain.contactListGridData;
        // }

        let self = this;
        // $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
        //     self.setScreenData();
        // });

        /*   $scope.$on( 'SAVE_DATA', function ( event, arg ) {
              if(self.contactDataObj.customerNumber && self.contactDataObj.customerName != ""){
                  self.saveData(self.contactDataObj);
              }else{
                  self.scope.$emit("SET_WARNING_MESS",self.vari[0].PLEASE_ENTER_CUSTOMER_NAME_BEFORE_CONTINUING);
                  angular.element('#warningMess').modal('show');
              }
          } );
  
          $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
              self.contactDataObj = angular.copy(self.copyContactData);
          } );
  
          $scope.$on( 'CREATE_DATA', function ( event, arg ) {
              self.copyContactData  = angular.copy(self.contactDataObj);
              self.contactDataObj = {};
              self.contactDataObj = {
                  businessUnit: self.userData.businessUnit,
              }
          } );
  
          $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
              self.contactDataObj = self.currentSelectedContactRecord;
              self.domain.contactDataEdited = false;
          }); */
        //     $scope.$on( 'DELETE_DATA', function ( event, arg ) {
        //         self.record = angular.copy(self.currentSelectedContactRecord);
        //     } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.contactDataEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
        } );

         $scope.$on('tip:logout', (event) => {
            $log.info("CustomerMasterContact tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    // setScreenData() {
    //     if (this.domain.selectedCustomerSiteData) {
    //         this.selectedContactIndex = 0;
    //         this.selectedContact = this.domain.selectedCustomerSiteData[this.selectedContactIndex];
    //         this.contactDataObj = this.domain.selectedCustomerSiteData;
    //     } else {
    //         this.contactDataObj = {};
    //     }
    // }


    // dataModified(){
    //     this.selectedContactCopy = angular.copy(this.selectedContact);
    //     this.contactDataEdited = true;
    //     this.contactNewRecord = false;
    // }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e ); 
            var keys = e.component.getSelectedRowKeys();
            if(self.domain.contactListGridData.length > 0){
                if ( keys.length == 0 &&  self.currentSelectedContactRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.currentContactRecordIndex = 0;
                    self.currentSelectedContactRecord = (self.domain.contactListGridData && self.domain.contactListGridData.length > 0) ? self.domain.contactListGridData[0]: {};
                }else{
                    e.component.selectRowsByIndexes(self.domain.contactListGridData.indexOf(self.currentSelectedContactRecord));
                    self.currentContactRecordIndex = self.domain.contactListGridData.indexOf(self.currentSelectedContactRecord);
                    self.currentSelectedContactRecord = self.domain.contactListGridData[self.domain.contactListGridData.indexOf(self.currentSelectedContactRecord)];
                }
                self.loadCustomerSiteData(false);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );  
            self.currentContactRecordIndex = self.domain.contactListGridData.indexOf(e.selectedRowsData[0]);
            self.currentSelectedContactRecord = self.domain.contactListGridData[self.domain.contactListGridData.indexOf(e.selectedRowsData[0])];
            self.loadCustomerSiteData(false);           
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if(e.data){
                self.currentSelectedContactRecord = e.data;
                self.loadCustomerSiteData(true);
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'institution',
               caption: lang.INSTITUTION
           }, 
           {            
                alignment: 'center',
                dataField: 'address1',
                caption: lang.ADDRESS_1
            },
            {            
                alignment: 'center',
                dataField: 'address2',
                caption: lang.ADDRESS_2
            },
            {            
                alignment: 'center',
                dataField: 'address3',
                caption: lang.ADDRESS_3
            },
            {            
                alignment: 'center',
                dataField: 'address4',
                caption: lang.ADDRESS_4
            },
            {            
                alignment: 'center',
                dataField: 'city',
                caption: lang.CITY
            },
            {            
                alignment: 'center',
                dataField: 'state',
                caption: lang.STATE
            },
            {            
                alignment: 'center',
                dataField: 'county',
                caption: lang.COUNTY
            },
            {            
                alignment: 'center',
                dataField: 'province',
                caption: lang.PROVINCE
            },
            {            
                alignment: 'center',
                dataField: 'country',
                caption: lang.COUNTRY
            },
            {            
                alignment: 'center',
                dataField: 'postalCode',
                caption: lang.ZIP_CODE
            },
            {            
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION
            },
            {            
                alignment: 'center',
                dataField: 'hostAddressId',
                caption: lang.HOST_ADDRESS_ID
            }
        ]
        return columns;
    }
    
    //navigation
    prevRecord() {
        if (this.contactDataObj && this.contactDataObj.length > 1 && this.selectedContactIndex > 0) {
            this.selectedContactIndex--;
            this.selectedContact = this.contactDataObj[this.selectedContactIndex];
        }
    }

    nextRecord() {
        if (this.contactDataObj && this.contactDataObj.length > 1 && this.selectedContactIndex < this.contactDataObj.length - 1) {
            this.selectedContactIndex++;
            this.selectedContact = this.contactDataObj[this.selectedContactIndex];
        }

    }

    firstRecord() {
        if (this.contactDataObj && this.contactDataObj.length > 1) {
            this.selectedContactIndex = 0;
            this.selectedContact = this.contactDataObj[this.selectedContactIndex];
        }

    }

    lastRecord() {
        if (this.contactDataObj && this.contactDataObj.length > 1) {
            this.selectedContactIndex = this.contactDataObj.length - 1;
            this.selectedContact = this.contactDataObj[this.selectedContactIndex];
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
        if (this.contactDataObj) {
            result = (this.selectedContactIndex < (this.contactDataObj.length - 1) ? true : false);
            if (this.contactDataEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.contactDataObj) {
            result = (this.selectedContactIndex < (this.contactDataObj.length - 1) ? true : false);
            if (this.contactDataEdited == true) {
                result = false;
            }
        }
        return result;
    }

}

export default CustomerMasterFormViewController;
