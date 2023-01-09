// LINT_TAG 70518BC5D6B3282FEDCFA957393935C17719F955A07C9F37A51DD4C962C94847
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;

class AssetCriticalityFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'assetCriticalityFindForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.assetCriticalityListGridContainer = 'assetCriticalityListGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.timeout = $timeout;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#assetCriticalityFindFormQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#assetCriticalityFindFormQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#assetCriticalityFindFormQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#assetCriticalityFindFormQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.assetCriticalityListGridConfig = this.getassetCriticalityListGridConfig();
        this.assetCriticalityListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findassetCriticalityCodes() {
        angular.element('#findassetCriticalityList').trigger('click');
        this.assetCriticalityListGridData = [];

        let params = {
            "toolCriticalityCode": this.findForm.toolCriticalityCode,
            "toolCriticalityDesc": this.findForm.toolCriticalityDesc,
            "status":              "A",
            "businessUnit":        this.userData.businessUnit,
        };
        this.listAssetCriticality( params )
            .then( data => {
                $log.info( 'listAssetCriticality: ', data );
                if ( data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element('#assetCriticalityFindFormQuery').modal('hide');
                    angular.element('#warningMess').modal('show');
                } else {
                    this.assetCriticalityListGridData = data.toolCriticalities;
                }
            } );
    }

    listAssetCriticality( params ) {
        return this.dataService.listAssetCriticality(params).then(result => result.data);
    }

    getassetCriticalityListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getassetCriticalityListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if (multiSelect) {
                getGridInstance(this.assetCriticalityListGridContainer).option('selection.mode', 'multiple');
            } else {
                getGridInstance(this.assetCriticalityListGridContainer).option('selection.mode', 'single');
            }

            var dataGrid = getGridInstance(this.assetCriticalityListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.assetCriticalityRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.assetCriticalityRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickassetCriticalityOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getassetCriticalityListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolCriticalityCode',
                "caption":   lang.ASSET_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'toolCriticalityDesc',
                "caption":   lang.DESCRIPTION

            },
            {
                "alignment":          'center',
                "dataField":          'isDefault',
                "caption":            lang.DEFAULT,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.isDefault == 'T' || data.isDefault == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang.PRIORITY,
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY

            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED

            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT

            }

        ];
        return columns;
    }

    clickassetCriticalityOkFunction() {
        let dataGrid = getGridInstance(this.assetCriticalityListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.assetCriticalityFindFormGridClickOK(selectedRows);
    }

    assetCriticalityGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.assetCriticalityRowData = {};
    }
}

export function openAssetCriticalityFindForm(pageScope, selectionModeMultiple) {
    angular.element('#assetCriticalityQuery').trigger('click');
    parentScope = pageScope;

    if (selectionModeMultiple) {
        if (selectionModeMultiple == true) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
    // openTab(event, 'findassetCriticalityQuery');
}

export default AssetCriticalityFindFormController;