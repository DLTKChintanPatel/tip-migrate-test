// LINT_TAG E73EEFF0FD4501E13702BCB67CEABF3E52AAD06BCCB8E2AE09C498A6BF38D76F
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey, gridDoubleClick } from '../../grid/grid.controller';
import FindFormSaveQueryController from '../findFormSaveQuery/findFormSaveQuery.controller';
var parentScope = {};
var findForm = {};

class CommodityFindFormController {
    constructor ( $stateParams, $state, $q, $scope, $timeout, dataService ) {
        this.name = 'commodityFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.timeout = $timeout;
        this.commodityListGridContainer = 'commodityListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.mode = 'multiple';
        findForm = this;
        this.initialize();
    }

    initialize () {
        $('#commodityQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#commodityQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#commodityQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#commodityQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.commodityListGridConfig = this.getCommodityListGridConfig();
        this.commodityListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    findCommodities () {
        angular.element( '#findCmdtyResult' ).trigger( 'click' );
        if (this.findForm.commodity) {
            this.dataService.addMRUEntry('commodityCodeMRU', this.findForm.commodity);
        }
        this.commodityListGridData = [];
        let params = {
            "description":   this.findForm.description,
            "commodityCode": this.findForm.commodity ? this.findForm.commodity.toUpperCase() : this.findForm.commodity,
        };
        this.dataService.getCommodityList( params ).then( data =>{
            if ( data.data.message ) {
                parentScope.warningMessage = data.data.message;
                angular.element( '#commodityQuery' ).modal( 'hide' );
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.commodityListGridData = data.data.commodityCodeList;
                if ( !this.commodityListGridData || !( this.commodityListGridData.length > 0 ) ) {
                    this.isOKDisabled = true;
                }
            }
        } );
    }

    getCommodityListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getCommodityListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = {
            "mode": this.mode
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.commodityListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.commodityRowData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.commodityRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickCommodityOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getCommodityListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   'Commodity Code'
            },
            {
                "alignment": 'center',
                "dataField": 'commDesc',
                "caption":   'Description'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   'Business Unit'
            }

        ];
        return columns;
    }

    clickCommodityOkFunction () {
        let dataGrid = getGridInstance( this.commodityListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        $log.info("clickCommodityOkFundion parentScope: ", parentScope);
        parentScope.commodityFindFormGridClickOK( selectedRows );
        angular.element('#commodityQuery').modal('hide');
    }

    commodityGridClickCancel () {
        this.clearFields();
        if ( parentScope.commodityFindFormClickCancel ) {
            parentScope.commodityFindFormClickCancel();
        }
    }

    clearFields () {
        this.findForm = {};
        this.commodityRowData = {};
    }
}

export function openCommodityFindForm ( pageScope, multiple = true ) {
    angular.element( '#findCmdtyQuery' ).trigger( 'click' );
    findForm.mode = multiple ? 'multiple' : 'single';
    parentScope = pageScope;
    $log.info('openCommodityFindForm parentScope: ', parentScope);
    getGridInstance('commodityListGridContainer').refresh();
    // console.log(parentScope.getMultiPartObjectFromThis(fieldName));
}

export default CommodityFindFormController;
