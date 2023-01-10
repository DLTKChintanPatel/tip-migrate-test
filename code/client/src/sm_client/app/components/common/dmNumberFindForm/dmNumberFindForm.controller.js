// LINT_TAG 4590EA358ABA523AED88C6DD3598588C9792AB28D4E2730569FCD46B63309222
'use strict';
import $log from 'hlog';
import GridController, { gridDoubleClick, getGridInstance } from '../../grid/grid.controller';
var parentScope = {};
var customQueryParams = {};
class openDmNumberFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'dmNumberFindForm';
        this.timeout = $timeout;
        this.dataService = dataService;
        this.dmNumberListGridContainer = 'dataManagementNumberFindFormListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.dmNumberRowData = {};
        this.initialize();
    }

    initialize() {
        $('#dmNumberQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#dmNumberQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#dmNumberQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#dmNumberQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.dmNumberListGridConfig = this.getDmNumberListGridConfig();
        this.dmNumberListGridData = [];
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.dmNumberMRUValues = this.dataService.getMRUList("dmNumberMRU");
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findDmNumber() {
        if (this.findForm.dmsn) {
            this.dataService.addMRUEntry('dmNumberMRU', this.findForm.dmsn);
        }
        this.dmNumberListGridData = [];
        let params = {
            "dmsn":           this.findForm.dmsn ? this.findForm.dmsn : null,
            "docTitle":       this.findForm.docTitle ? this.findForm.docTitle : null,
            "dmTypeCode":     this.findForm.dmTypeCode ? this.findForm.dmTypeCode : null,
            "dmCategory":     this.findForm.dmCategory ? this.findForm.dmCategory : null,
            "dmReferenceDoc": this.findForm.dmReferenceDoc ? this.findForm.dmReferenceDoc : null,
            "factoryCode":    this.findForm.factoryCode ? this.findForm.factoryCode : null,
            "location":       this.findForm.location ? this.findForm.location : null,
            "keyword":        this.findForm.keyword ? this.findForm.keyword : null,
            "businessUnit":   this.userData.businessUnit,
            ...customQueryParams
        };

        this.dataService.findDmNumberList(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.dmNumberListGridData = data.data.dmDocumentList ? data.data.dmDocumentList : [];
                if (this.dmNumberListGridData.length) {
                    this.dmNumberRowData = this.dmNumberListGridData[0];
                } else {
                    this.dmNumberRowData = {};
                }
                angular.element('#dmNumberListTab').trigger('click');
            }
        });
    }

    getDmNumberListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDmNumberListGridColumns(this.vari[0]);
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
            var dataGrid = getGridInstance(this.dmNumberListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && this.dmNumberRowData == null) {
                e.component.selectRowsByIndexes(0);
                this.dmNumberRowData = e.component.getSelectedRowsData(0)[0];
            } else {
                e.component.selectRows(this.dmNumberRowData, false);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.dmNumberRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.dmNumberGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getDmNumberListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'dmsn',
                "caption":   lang.DM_NUMBER,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'docTitle',
                "caption":   lang.TITLE,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'docRev',
                "caption":   lang.DOCUMENT_REVISION,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dmCategory',
                "caption":   lang.DM_CATEGORY_CODE,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dmTypeCode',
                "caption":   lang.DM_TYPE_CODE,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dmReferenceDoc',
                "caption":   lang.REFERENCE_DOCUMENT,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.LOCATION,
                "cssClass":  'readonly'
            },

        ];
        return columns;
    }

    dmNumberGridClickOK() {
        parentScope.dmNumberFindFormGridClickOK(this.dmNumberRowData);
        angular.element('#dmNumberQuery').modal('hide');
    }

    dmNumberGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.findForm.routingReleased = true;
        this.dmNumberRowData = {};
    }
}

export function openDmNumberFindForm(pageScope, queryParams) {
    angular.element('#dmNumberQuery').modal('show');
    parentScope = pageScope;
    customQueryParams = queryParams ? queryParams : {};
    angular.element('#dmNumberQueryTab').trigger('click');
}

export default openDmNumberFindFormController;