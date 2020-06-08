// LINT_TAG A023E0D5B90BFFDCDFA81EC46C9F3939A380B38D17D074FB9F9D01FC1EFE31DD
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
import Enums from '../enums';

var parentScope = {};
var childScope = {};

class UidFormController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'uidForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.serialNumberListGridContainer = 'serialNumberListGridContainer';
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        // this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        childScope = this;
        this.initialize();
    }

    initialize() {
        this.serialNumberListGridConfig = null;
        this.serialNumberListGridData = [];
        this.isOKDisabled = false;
    }

    getSerialNumberListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getSerialNumberListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady');
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.selectedRow = e.component.getSelectedRowsData()[0];
                this.isOKDisabled = this.selectedRow ? false : true;
            } else {
                e.component.selectRow(this.selectedRow, false);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedRow = e.component.getSelectedRowsData()[0];
            this.isOKDisabled = this.selectedRow ? false : true;
        };
        return gridConfig;
    }

    getSerialNumberListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'confirmed',
                "caption":   lang.CONFIRMED
            },
            {
                "alignment": 'center',
                "dataField": 'whoConfirmed',
                "caption":   lang.WHO_CONFIRMED
            },
            {
                "alignment": 'center',
                "dataField": 'dateConfirmed',
                "caption":   lang.DATE_CONFIRMED
            },
        ];
        return columns;
    }

    clickUidOkFunction() {
        angular.element('#uidForm').modal('hide');
        let dataGrid = getGridInstance(this.serialNumberListGridContainer);
        let selectedRow = dataGrid.getSelectedRowsData() ? dataGrid.getSelectedRowsData()[0] : null;
        parentScope.uidFormGridClickOK(selectedRow);
    }

    uidGridClickCancel() {
    }
}

export function openUidForm(pageScope, noSelect) {
    parentScope = pageScope;
    // childScope.loadUids(noSelect);
}

export default UidFormController;
