// LINT_TAG E0F89D51E6387889625321F1DEAAC1FC90DDD7B8764709CFC6F01E4074D0DA9A
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';
import Enums from '../enums';

var parentScope = {};
var multiSelect = false;
var childScope = null;

class MachineCodeFindFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'machineCodeFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.enums = new Enums();
        this.findMachineListGridContainer = this.enums.FIND_MACHINE_LIST_GRID_CONTAINER;
        this.findMachineListGenericName = this.enums.FIND_MACHINE_LIST_GENERIC_NAME;
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        childScope = this;
        $('#machineQuery').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#machineQuery').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#machineQuery').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#machineQuery').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    initialize() {
        this.findMachineListGridConfig = this.getMachineListGridConfig();
        this.findMachineListGridData = [];
        this.findForm = {};
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    findMachineCodes() {
        angular.element('#fmResultTab').trigger('click');
        this.findMachineListGridData = [];
        let params = {
            "machine":       this.findForm.machine,
            "machineDesc":   this.findForm.machineDesc,
            "RStatus":       'A',
            "businessUnit":  this.userData.businessUnit,
            "allowQueryLbu": false
        };
        this.dataService.listSpcMachines(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = this.vari[data.data.message] ? this.vari[data.data.message] : null;
                angular.element('#machineQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            } else {
                this.findMachineListGridData = data.data.spcMachineList;
                if (!this.findMachineListGridData || !(this.findMachineListGridData.length > 0) ) {
                    this.isOKDisabled = true;
                }
            }
        });
    }

    getMachineListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getMachineListGridColumns(this.vari[0]);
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
                getGridInstance( this.findMachineListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.findMachineListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.findMachineListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.machineRowData = e.component.getSelectedRowsData(0)[0];
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.machineRowData = e.data;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickMachineOkFunction();
                    }, 0);
                }
            }
        };
        // gridConfig.stateStoring = initGridStateStoring(self, self.findMachineListGridContainer, self.findMachineListGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, self, self.findMachineListGridContainer, self.findMachineListGenericName, self.gridConfigList, self.vari[0]);
        // }
        return gridConfig;
    }

    getMachineListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'machine',
                "caption":   lang.MACHINE
            },
            {
                "alignment": 'center',
                "dataField": 'machineDesc',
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

    clickMachineOkFunction() {
        let dataGrid = getGridInstance(this.findMachineListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.machineCodeFindFormGridClickOK(selectedRows);
    }

    machineGridClickCancel() {
        this.clearFields();
    }

    clearFields() {
        this.findForm = {};
        this.machineRowData = {};
    }
}

export function openMachineCodeFindForm(pageScope, selectionModeMultiple) {
    angular.element('#fmQueryTab').trigger('click');
    parentScope = pageScope;
    childScope.initialize();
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

export default MachineCodeFindFormController;