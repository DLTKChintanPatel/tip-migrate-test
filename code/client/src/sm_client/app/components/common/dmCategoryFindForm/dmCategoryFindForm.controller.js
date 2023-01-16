// LINT_TAG B216D9ADCECEDFB07CF0B2E8E7363CE15D817B517FE2E385158FBD741EBDBC3
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var dmcff;
var multiSelect = false;

class DMCategoryFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'dmCategoryFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.dmCategoryListGridContainer = 'dmCategoryListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        dmcff = this;
        this.initialize();
    }

    initialize() {
        $('#dmCategoryQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#dmCategoryQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#dmCategoryQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#dmCategoryQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.dmCategoryListGridConfig = this.getdmCategoryListGridConfig();
        this.dmCategoryListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findDMCategoryCodes() {
        angular.element('#fndDMCategoryListTab').trigger('click');
        this.dmCategoryListGridData = [];
        let params = {
            "dmCategory":     this.findForm.dmCategory ? this.findForm.dmCategory : null,
            "businessUnit":   this.userData.businessUnit,
            "dmCategoryDesc": this.findForm.dmCategoryName ? this.findForm.dmCategoryName : null,
            "dmType":         this.type ? this.type : null,
            "rstatus":        "A"
        };

        this.dataService.getDmCategoryList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.data.message;
                angular.element('#dmCategoryQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.dmCategoryListGridData = data.data.dmCategoryList;
                this.isOKDisabled = (!this.dmCategoryListGridData || (this.dmCategoryListGridData.length == 0));
                angular.element( '#fndDMCategoryListTab' ).trigger( 'click' );
            }
        });
    }

    getdmCategoryListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDMCategoryListGridColumns(this.vari[0]);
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
                getGridInstance( this.dmCategoryListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.dmCategoryListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.dmCategoryListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.dmCategoryRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.dmCategoryRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickDMCategoryOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getDMCategoryListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'dmCategory',
                "caption":   lang.DM_CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dmCategoryDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }

        ];
        return columns;
    }

    clickDMCategoryOkFunction() {
        let dataGrid = getGridInstance(this.dmCategoryListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (!multiSelect) {
            parentScope.dmCategoryFindFormGridClickOK(selectedRows);
        } else {
            parentScope.dmCategoryFindFormGridMutipleClickOK(selectedRows);
        }
    }

    dmCategoryGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.dmCategoryRowData = {};
    }
}

export function openDMCategoryFindForm(pageScope, type, selectionModeMultiple) {
    parentScope = pageScope;
    dmcff.type = type;
    angular.element( '#fndDMCategoryQuery' ).trigger( 'click' );
    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
}

export default DMCategoryFindFormController;