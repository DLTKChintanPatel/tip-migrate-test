// LINT_TAG 38B668F8EC708902FE55E02F3401C5C4AD6FB5B386101533BDB87E5E064E3281
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var controller = {};
var multiSelect = false;

class CaCategoryFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService) {
        this.$state = $state;
        this.timeout = $timeout;
        this.name = 'caCategoryFindForm';
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.caCategoryListGridContainer = 'caCategoryListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.initialize();
    }

    initialize() {
        $('#caCategoryQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#caCategoryQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#caCategoryQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        this.caCategoryListGridConfig = this.getCaCategoryListGridConfig();
        this.caCategoryListGridData = [];
        this.findForm = {};
        this.caCategoryMRUValues = this.dataService.getMRUList("caCategoryMRU");
    }

    findCaCategory() {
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

        this.dataService.getCaCategoryListByQuery(params).then(data =>{
            if (data.data.message) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                document.getElementById('findCaCategoryQueryResultTab').click();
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
            if (gridDoubleClick(e)) {
                this.timeout(() => {
                    this.caCategoryGridClickOK();
                }, 0);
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

    caCategoryGridClickOK() {
        let rows = getGridInstance(this.caCategoryListGridContainer).getSelectedRowsData();
        if (multiSelect) {
            parentScope.caCategoryFindFormGridMutipleClickOK(rows);
        } else {
            parentScope.caCategoryFindFormGridClickOK(rows[0]);
        }
        angular.element('#caCategoryQuery').modal('hide');
    }

    caCategoryGridClickCancel() {
        this.clearFields();
        if (parentScope.caCategoryFindFormGridClickCancel) {
            parentScope.caCategoryFindFormGridClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.caCategoryListGridData = [];
    }
}

export function openCaCategoryFindForm(pageScope, selectMultiple) {
    multiSelect = selectMultiple;
    angular.element('#caCategoryQuery').modal('show');
    angular.element('#caCategoryQueryTab').trigger('click');
    parentScope = pageScope;
}

export default CaCategoryFindFormController;
