// LINT_TAG 7FC721E10202B019988B3AF6E55E7FC103A8E4C45D2C7284CAE23FE575636288
'use strict';
import $log from 'hlog';
import AuditSchedulingController from '../auditScheduling.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class AuditSchedulingListController extends AuditSchedulingController {
    constructor(auditSchedulingListService, dataService, $state, auditschedulingdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('auditSchedulingList', dataService, auditschedulingdomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.name = 'auditSchedulingList';
        this.stateParams = $stateParams;
        this.location =  $location;
        this.dataService = dataService;
        this.domain = auditschedulingdomain;
        this.amTypeListGridContainer = 'amTypeListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.auditSchedulingListService = auditSchedulingListService;
        this.gridContainer = this.enums.AUDIT_SCHEDULE_LIST_GRID_CONTAINER;
        this.auditListGenericName = this.enums.AUDIT_SCHEDULE_LIST_GRID_GENERIC_NAME;
        this.gridInstance = null;
        this.gridConfig = null;
        var self = this;
        if (this.vari) {
            this.activate(self);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.activate(self);
            });
        }
    }

    activate(self) {
        super.activate();
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component

        this.gridConfig['columns'] = this.auditSchedulingListService.getAuditScheduleListGridColumns(self.vari[0]);
        this.gridConfig['columnResizingMode'] = 'widget';
        this.gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick');
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.navigateBasedOnStatus(e.data, this.fromState);
            }
        };

        let superOnContentReady = this.gridConfig['onContentReady'];
        this.gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.gridContainer);

            var lastSelectedRow = this.domain.getSelectedListRow();
            var keys = dataGrid.getSelectedRowKeys();
        };
        this.gridConfig['selectedRowKeys'] = [ 1 ];

        this.gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.auditScheduleListGenericName);
        this.gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.auditScheduleListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
    }

    scheduleAudit() {
        this.amTypeListGridConfig = this.getAmTypeListGridConfigs();
        this.auditSchedulingListService.getAuditSchedulingTypeSelect()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.amTypeListGridData = data;
                    angular.element('#AmTypeSelect').modal('show');
                }
            });
    }

    getAmTypeListGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.auditSchedulingListService.getAmTypeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['editing'] = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.amTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig['onRowClick'] = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.amTypeSelectOkClick();
            }
        };
        gridConfig['onKeyDown'] = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;
                    this.amTypeSelectOkClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element('#AmTypeSelect').modal('hide');
                    break;
            }
        };
        return gridConfig;
    }

    amTypeSelectOkClick() {
        $log.info('Submit AM type');
        let dataGrid = getGridInstance(this.amTypeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);

        if (selectedRows.length > 0) {
            let amType = selectedRows[0];
            this.domain.clear();
            this.domain.setAmType(amType);
            angular.element('#AmTypeSelect').modal('hide');
            this.navigateToDetail();
        }
    }
}

export default AuditSchedulingListController;
