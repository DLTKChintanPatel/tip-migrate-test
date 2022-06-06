// LINT_TAG 4D60A00C86FB127687ADA5E29E2FD3A23C201DF8700CC20987A55982E0FBADD4
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
var parentScope = {};
var moduleType = "";

//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class CustomerFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService ) {
        this.name = 'customerFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.customerListGridContainer = 'customerListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize () {
        $('#customerQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#customerQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#customerQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#customerQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.customerListGridConfig = this.getCustomerListGridConfig();
        this.customerListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    findCustomers () {
        angular.element( '#customer_List' ).trigger( 'click' );
        if (this.findForm.customer) {
            this.dataService.addMRUEntry('customerNumberMRU', this.findForm.customer);
        }
        this.customerListGridData = [];
        let params = {
            "customer":      this.findForm.customer ? this.findForm.customer.toUpperCase() : this.findForm.customer,
            "customerName":  this.findForm.customerName,
            "customerName2": this.findForm.customerName2,
            "city":          this.findForm.city,
            "state":         this.findForm.state ? this.findForm.state.toUpperCase() : this.findForm.state,
            "country":       this.findForm.country,
            "hostAddressId": this.findForm.hostAddressId,
            "businessUnit":  this.userData.businessUnit,
        };
        this.dataService.getCustomerList( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( '#customerQuery' ).modal( 'hide' );
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.customerListGridData = data.data.customerList;
                if ( !this.customerListGridData || !( this.customerListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                } else if (this.customerListGridData.length > 0) {
                    this.isOKDisabled = false;
                }
            }
        } );
    }

    getCustomerListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getCustomerListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.customerListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.customerRowData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.customerRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickCustomerOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getCustomerListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'customer',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'customerName2',
                "caption":   lang.CUSTOMER_NAME2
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
                "dataField": 'country',
                "caption":   lang.COUNTRY
            },
            {
                "alignment": 'center',
                "dataField": 'hostAddressId',
                "caption":   lang.HOST_ADDRESS_ID
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }

        ];
        return columns;
    }

    clickCustomerOkFunction () {
        let dataGrid = getGridInstance( this.customerListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.customerFindFormGridClickOK( selectedRows );
    }

    customerGridClickCancel () {
        this.clearFields();
        if (parentScope.customerFindFormClickCancel) {
            parentScope.customerFindFormClickCancel();
        }
    }

    clearFields () {
        this.findForm = {};
        this.customerRowData = {};
    }
}

export function openCustomerFindForm ( pageScope, type ) {
    if (pageScope.userData.restrictCustomer) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        angular.element("#customerRestrictedQueryPrevent").modal('show');
    } else {
        angular.element( '#customer_Query' ).trigger( 'click' );
        parentScope = pageScope;
        moduleType = type;
    }
}

export default CustomerFindFormController;