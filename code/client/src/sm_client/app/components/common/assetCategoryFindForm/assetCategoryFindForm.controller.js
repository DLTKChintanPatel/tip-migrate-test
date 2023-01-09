// LINT_TAG A7C43C5C0479A4E91D9A136CAF0E0C94E572F61FC3CBDBCC0ACB84EB3A7506B6
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var controller = {};
var multiSelect = false;

class AssetCategoryFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.$state = $state;
        this.timeout = $timeout;
        this.name = 'assetCategoryFindForm';
        this.dataService = dataService;
        this.caCategoryListGridContainer = 'assetCategoryListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.initialize();
    }

    initialize() {
        $('#assetCategoryQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#assetCategoryQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#assetCategoryQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#assetCategoryQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.caCategoryListGridConfig = this.getCaCategoryListGridConfig();
        this.caCategoryListGridData = [];
        this.findForm = {};
        this.caCategoryMRUValues = this.dataService.getMRUList("caCategoryMRU");
    }

    findAssetCategory() {
        document.getElementById('findAssetCategoryQueryResultTab').click();
        if (this.findForm.caCategory) {
            this.dataService.addMRUEntry("caCategoryMRU", this.findForm.caCategory);
        }

        this.caCategoryListGridData = [];
        let params = {
            "caCategory":     this.findForm.caCategory || null,
            "caCategoryDesc": this.findForm.caCategoryDesc || null,
            "businessUnit":   this.userData.businessUnit,
            "RStatus":        'A'
        };

        this.dataService.getCaCategoryList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMessAssetCategoryFindForm').modal('show');
            } else {
                this.caCategoryListGridData = data.data.caCategoryList;
            }
        });
    }

    getCaCategoryListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCaCategoryListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            if ( multiSelect ) {
                getGridInstance( this.caCategoryListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.caCategoryListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.caCategoryListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.assetCategoryGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getCaCategoryListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'caCategory',
                "caption":   lang.CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'caCategoryDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];

        return this.columns;
    }

    assetCategoryGridClickOK() {
        let rows = getGridInstance(this.caCategoryListGridContainer).getSelectedRowsData();
        if (multiSelect) {
            parentScope.assetCategoryFindFormGridMutipleClickOK(rows);
        } else {
            parentScope.assetCategoryFindFormGridClickOK(rows[0]);
        }
        angular.element('#assetCategoryQuery').modal('hide');
    }

    assetCategoryGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.caCategoryListGridData = [];
    }
}

export function openAssetCategoryFindForm(pageScope, selectMultiple) {
    multiSelect = selectMultiple;
    angular.element('#assetCategoryQuery').modal('show');
    angular.element('#assetCategoryQueryTab').trigger('click');
    parentScope = pageScope;
}

export default AssetCategoryFindFormController;
