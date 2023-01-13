// LINT_TAG B576FCB667E4E803CDE2B8019EFDF4D8CE6361773E3B99DF0A1479934B0841D4
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var controller = {};
var multiSelect = false;
var self = null;

class CategoryCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService, messageDialogBoxService) {
        this.$state = $state;
        this.timeout = $timeout;
        this.name = 'categoryCodeFindForm';
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.categoryCodeListGridContainer = 'categoryCodeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        self = this;
        this.initialize();
    }

    initialize() {
        $('#categoryCodeQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#categoryCodeQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#categoryCodeQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#categoryCodeQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.categoryCodeListGridConfig = this.getCategoryCodeListGridConfig();
        this.categoryCodeListGridData = [];
        this.findForm = {};
        this.categoryCodeMRUValues = this.dataService.getMRUList("categoryCodeMRU");
    }

    findCategoryCode() {
        if (this.findForm.categoryCode) {
            this.dataService.addMRUEntry("categoryCodeMRU", this.findForm.categoryCode);
        }

        this.categoryCodeListGridData = [];
        let params = {
            "categoryCode":     this.findForm.categoryCode || null,
            "categoryCodeDesc": this.findForm.categoryCodeDesc || null,
            "businessUnit":     this.userData.businessUnit,
            "RStatus":          'A',
            "appliesToCa":      this.findForm.appliesToCa != null ? (this.findForm.appliesToCa ? "T" : "F") : this.findForm.appliesToCa,
            "appliesToApq":     this.findForm.appliesToApq != null ? (this.findForm.appliesToApq ? "T" : "F") : this.findForm.appliesToApq
        };

        this.dataService.getGCategoryList(params).then(data =>{
            if (data.data.message) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                document.getElementById('findCategoryCodeQueryResultTab').click();
                this.categoryCodeListGridData = data.data.gCategoryList;
            }
        });
    }

    getCategoryCodeListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCategoryCodeListGridColumns(this.vari[0]);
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
                getGridInstance( this.categoryCodeListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.categoryCodeListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.categoryCodeListGridContainer);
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
                        this.categoryCodeGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getCategoryCodeListGridColumns(lang) {
        this.columns = [
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CATEGORY
            },
            {
                "alignment": 'center',
                "dataField": 'categoryDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCa',
                "caption":   lang.APPLIES_TO_CA
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToApq',
                "caption":   lang.APPLIES_TO_APQ
            }
        ];

        return this.columns;
    }

    categoryCodeGridClickOK() {
        let rows = getGridInstance(this.categoryCodeListGridContainer).getSelectedRowsData();
        if (multiSelect) {
            parentScope.categoryCodeFindFormGridMutipleClickOK(rows);
        } else {
            parentScope.categoryCodeFindFormGridClickOK(rows[0]);
        }
        angular.element('#categoryCodeQuery').modal('hide');
    }

    categoryCodeGridClickCancel() {
        this.clearFields();
        if (parentScope.categoryCodeFindFormGridClickCancel) {
            parentScope.categoryCodeFindFormGridClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.categoryCodeListGridData = [];
    }

    setupAppliesToCheckBoxes() {
        self.findForm.appliesToCa = undefined;
        self.findForm.appliesToApq = undefined;
        switch (self.appliesTo) {
            case "CA":
                self.findForm.appliesToCa = true;
                self.disableAppliesToCa = true;
                break;
            case "APQ":
                self.findForm.appliesToApq = true;
                self.disableAppliesToApq = true;
                break;
        }
    }
}

export function openCategoryCodeFindForm(pageScope, selectMultiple, appliesTo) {
    multiSelect = selectMultiple;
    angular.element('#categoryCodeQuery').modal('show');
    angular.element('#categoryCodeQueryTab').trigger('click');
    parentScope = pageScope;
    self.appliesTo = appliesTo;
    self.setupAppliesToCheckBoxes();
}

export default CategoryCodeFindFormController;
