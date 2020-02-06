// LINT_TAG 935B76A282582C521C1EABE35344586858C257411480C3661028BF73BAD7823E
'use strict';
import $log from 'hlog';
import CustomerMasterController from '../customerMaster.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from './../../../grid/grid.controller';

class CustomerMasterListController extends CustomerMasterController {
    constructor(customerMasterListService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, customermasterservice, messageDialogBoxService) {
        super('customerMasterList', customerMasterListService, dataService, $state, customermasterdomain, $stateParams, $q, $scope, $location, $compile, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.customerMasterListService = customerMasterListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.customerMasterService = customermasterservice;
        this.domain = customermasterdomain;
        this.userData = this.dataService.getUser().getUserData();

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.customerListGridData = [];
        if (this.domain.customerListGridData) {
            this.customerListGridData = this.domain.customerListGridData;
        }

        $scope.$on('CUSTOMER_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("CustomerMasterList tip:logout");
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
        /*
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.updateGridRow();
        } ); */
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.customerListGridData.length > 0) {
                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.customerListGridData && self.domain.customerListGridData.length > 0) ? self.domain.customerListGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.customerListGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.customerListGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.customerListGridData[self.domain.customerListGridData.indexOf(self.domain.currentSelectedRecord)];
                }
                self.loadCustomerSiteData(false);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.domain.currentRecordIndex = self.domain.customerListGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.customerListGridData[self.domain.customerListGridData.indexOf(e.selectedRowsData[0])];
            self.loadCustomerSiteData(false);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (gridDoubleClick(e)) {
                if (e.data) {
                    self.loadCustomerSiteData(true);
                }
            } else {
                self.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.customerListGridData.indexOf(e.data);
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'enterpriseIdentifier',
                "caption":   lang.ENTERPRISE_IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'hostCustomerId',
                "caption":   lang.HOST_CUSTOMER_ID
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFracas',
                "caption":   lang.APPLIES_TO_FRACAS
            },
            {
                "alignment": 'center',
                "dataField": 'dateLastLogin',
                "caption":   lang.LAST_CUSTOMER_LOGIN_DATE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'issuingAgencyCode',
                "caption":   lang.ISSUING_AGENCY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default CustomerMasterListController;
