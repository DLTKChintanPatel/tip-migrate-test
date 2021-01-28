// LINT_TAG AAC4B8ADE8DC1DA279EEA77F1FDF21126ADB39AD1A01150842D096631E475829
'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';

class AuditTypeListController extends AuditProcessController {
    constructor(auditTypeListService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('auditTypeList', dataService, auditprocessdomain, auditTypeListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
        this.auditTypeListService = auditTypeListService;
        this.fromState = $stateParams.fromState;
        var self = this;
        this.parentScope = $scope.$parent.$parent.vm;
        this.parent = AuditProcessController;

        if (this.vari) {
            this.activate(self);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.activate(self);
            });
        }
        $scope.$on('tip:logout', (event) => {
            $log.info("auditTypeList tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        
        this.loadAuditTypeList();
    }

    navigateToIdentificationTab(rowData, fromState) {
        var params = { auditDTO: rowData, fromState: fromState };
        $log.info('navigateToAuditIdentification', params);
        this.navigateToIdentification(params);
        this.domain.isFromUIConfiguration = true
    }


    activate(self) {
        super.activate();
        this.gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component

        this.gridConfig.columns = this.auditTypeListService.getAuditTypeListGridColumns(self.vari[0]);
        this.gridConfig.columnResizingMode = 'widget';
        this.gridConfig.onRowClick = (e) => {
            $log.info('onRowClick');
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                super.setHeaderInfo(e.data, this.parentScope);
                this.navigateToIdentificationTab(e.data, this.fromState);
            }
        };
        let superOnContentReady = this.gridConfig.onContentReady;
        this.gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.gridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                self.domain.setAuditIdentificationParams(e.component.getSelectedRowsData(0)[0]);
            }
        };
        this.gridConfig.selectedRowKeys = [ 1 ];
    }

    loadAuditTypeList() {
        this.auditTypeListGridData = this.auditTypeListService.getAuditTypeListData()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                }
                this.auditTypeListGridData = data.amTypes;
                $log.info('RESULTS: ', this.auditTypeListGridData);
            });
    }
}

export default AuditTypeListController;
