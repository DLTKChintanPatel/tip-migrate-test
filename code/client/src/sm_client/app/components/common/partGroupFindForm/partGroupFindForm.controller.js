// LINT_TAG 1B0B49C6080DF09323E75B763DE0780C46C876719CD6AA808E676CD7FD5D52F0
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var modalScope = {};

class PartGroupFindFormController {
    constructor($stateParams, $state, $q, $scope, $timeout, dataService) {
        this.name = 'partGroupFindForm';
        modalScope = this;
        this.timeout = $timeout;
        this.dataService = dataService;
        this.partGroupListGridContainer = 'partGroupListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize() {
        $('#partGroupQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#partGroupQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#partGroupQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#partGroupQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.partGroupListGridConfig = this.getPartGroupListGridConfig();
        this.partGroupListGridData = [];
        this.findForm = {};
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findPartGroup() {
        angular.element('#fpgroupResult').trigger('click');
        this.partGroupListGridData = [];
        let params = {
            "partGroup":    this.findForm.partGroup,
            "description":  this.findForm.description,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.findPartGroupList(params).then(data =>{
            if (data.data.message) {
                parentScope.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.partGroupListGridData = data.data.partGroupList;
            }
        });
    }

    getPartGroupListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getPartGroupListGridColumns(this.vari[0]);
        gridConfig['selection'] = { "mode": "multiple" };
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
            var dataGrid = getGridInstance(this.partGroupListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (this.multi) {
                e.component.option( 'selection.mode', 'multiple' );
            } else {
                e.component.option( 'selection.mode', 'single' );
            }
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.partGroupRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.partGroupRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.partGroupGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getPartGroupListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP,
            },
            {
                "alignment": 'center',
                "dataField": 'partGroupDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
        ];

        return columns;
    }

    partGroupGridClickOK() {
        let dataGrid = getGridInstance(this.partGroupListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.partGroupFindFormGridClickOK(selectedRows);
    }

    partGroupGridClickCancel() {
        this.clearFields();
        if (parentScope.partGroupFindFormClickCancel) {
            parentScope.partGroupFindFormClickCancel();
        }
    }

    clearFields() {
        this.findForm = {};
        this.partGroupRowData = {};
    }
}

export function openPartGroupFindForm(pageScope, multi = true) {
    angular.element('#fpgroupQuery').trigger('click');
    modalScope.multi = multi;
    parentScope = pageScope;
}

export default PartGroupFindFormController;