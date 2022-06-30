// LINT_TAG 59167E160D5E31399B19A2A5381A97B60317F8FCCBF5939AD0348D110B1C85B7
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var blffc;

//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class BinLocationFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService ) {
        this.name = 'binLocationFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.binLocListGridContainer = 'binLocListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.location = "";
        blffc = this;
        this.initialize();
    }

    initialize () {
        $('#binLocationQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#binLocationQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#binLocationQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#binLocationQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.binLocListGridConfig = this.getBinLocListGridConfig();
        this.binLocListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    findBinLocs () {
        this.binLocListGridData = [];
        let params = {
            "binLocationCode":     this.findForm.binLocationCode,
            "binLocationCodeDesc": this.findForm.binLocationCodeDesc,
            "locationCode":        this.location
        };
        this.dataService.findBinLocList( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element( '#binLocationQuery' ).modal( 'hide' );
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.binLocListGridData = data.data.list;
                if ( !this.binLocListGridData || !( this.binLocListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                } else if (this.binLocListGridData.length > 0) {
                    this.isOKDisabled = false;
                }
            }
        } );
        angular.element('#bLocationListTab').trigger( 'click' );
    }

    getBinLocListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getBinLocListGridColumns( this.vari[0] );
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
            if (blffc.multi) {
                e.component.option("selection.mode", 'multiple');
                e.component.option("selection.allowSelectAll", true);
                e.component.option("selection.selectAllMode", 'allPages');
            } else {
                e.component.option("selection.mode", 'single');
            }
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.binLocRowData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.binLocRowData = e.data;
                if (!blffc.multi) {
                    if (gridDoubleClick(e)) {
                        this.timeout(() => {
                            this.clickBinLocOkFunction();
                        }, 0);
                    }
                }
            }
        };
        return gridConfig;
    }

    getBinLocListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'binLocationCode',
                "caption":   lang.BIN_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'binLocationCodeDesc',
                "caption":   lang.DESCRIPTION
            }

        ];
        return columns;
    }

    clickBinLocOkFunction () {
        let dataGrid = getGridInstance( this.binLocListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.binLocFindFormGridClickOK( selectedRows );
        angular.element('#binLocationQuery').modal('hide');
    }

    customerGridClickCancel () {
        this.clearFields();
        if (parentScope.binLocFindFormClickCancel) {
            parentScope.binLocFindFormClickCancel();
        }
    }

    clearFields () {
        this.findForm = {};
        this.binLocRowData = {};
    }
}

export function openBinLocationFindForm ( pageScope, locationCode, multiSelect ) {
    angular.element( '#bLocationQueryTab' ).trigger( 'click' );
    parentScope = pageScope;
    blffc.location = locationCode;
    blffc.multi = multiSelect;
}

export default BinLocationFindFormController;