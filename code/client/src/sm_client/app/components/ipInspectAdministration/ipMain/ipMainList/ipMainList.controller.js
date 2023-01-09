// LINT_TAG 906939FB4926BE8C5C86A64B44AEABFAEEA541EB7D785BCACF827E49666195B8
'use strict';

import $log from 'hlog';
import IpMainController from '../ipMain.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class IpMainListController extends IpMainController {
    constructor (ipMainListService, dataService, $state, ipMainDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ipMainList', dataService, ipMainDomain, ipMainListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.gridContainer = this.enums.IP_MAIN_LIST_GRID_CONTAINER;
        this.ipListGenericName = this.enums.IP_MAIN_LIST_GRID_GENERIC_NAME;
        this.ipListService = ipMainListService;
        this.results = null;
        var self = this;
        this.ipMaintenanceListGridConfig = this.getListGridConfig();
        if (this.$stateParams.data) {
            this.passedQuery = this.$stateParams.data.params;
        }
        this.addCol = {};
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     true
        };
        this.queryArg = {
            "queryType":    'IP',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadIpListGrid,
            "autoLoad":     (this.domain.ipMaintenanceListGridData.length > 0) ? false : true,
            "ctx":          this,
            "addCol":       this.addCol
        };
        this.domain.createMapSource();
        this.activate();
        $scope.$on('IP_RECORD_CHANGED', function() {
            self.changeSelectedRow();
        });
        $scope.$on('SEND_QB_PREP', function(event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });
        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "ipMainList tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }

    activate() {
        super.activate();
    }

    loadIpListGrid(params, qsource) {
        if (!params) {
            return;
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        // // 871 is the inspection status field
        if (params.conditions && params.conditions.includes(':871,')) {
            this.domain.queryCheckBoxData.waitingInspection = false;
            this.domain.queryCheckBoxData.startedInspection = false;
            this.domain.queryCheckBoxData.completedInspection = false;
        } else {
            params.waitingInspection = this.domain.queryCheckBoxData.waitingInspection;
            params.startedInspection = this.domain.queryCheckBoxData.startedInspection;
            params.completedInspection = this.domain.queryCheckBoxData.completedInspection;
        }
        this.domain.clear();
        if (params.rStatus) {
            this.domain.inactiveList = params.rStatus === 'I' ? true : false;
        }
        this.ipListService.queryIpList(params).then(data => {
            if (data.message && data.messageType != "INFO") {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.domain.ipMaintenanceListGridData = data.records;
                this.domain.createMapSource();
                if (this.domain.ipMaintenanceListGridData.length > 0) {
                    this.domain.ipSelectRow = angular.copy(this.domain.ipMaintenanceListGridData[0]);
                    this.domain.currentIpRecordIndex = 0;
                    this.changeSelectedRow();
                }
            }
        });
    }

    getListGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.ipListService.getIpMaintenanceListColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };

        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e, true);

            if (this.domain.ipMaintenanceListGridData.length > 0) {
                let dataGrid = e.component;
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                if (this.domain.ipSelectRow) {
                    dataGrid.selectRowsByIndexes(dataGrid.getRowIndexByKey(this.domain.ipSelectRow));
                }

                this.domain.ipMapSource.filter(filter ? filter : null);
                this.domain.ipMapSource.sort(sortOptions ? sortOptions : null);
                this.domain.currentIpGridResults = this.domain.ipMapSource.store()._array;

                if (filter || sortOptions) {
                    this.domain.ipMapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentIpGridResults = items;
                            self.domain.currentIpRecordIndex = self.domain.currentIpGridResults.findIndex(x => x.ipsn == self.domain.ipSelectRow.ipsn && x.businessUnit == self.domain.ipSelectRow.businessUnit);
                        });
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.ipSelectRow = e.key;
                    this.domain.currentIpRecordIndex = this.domain.currentIpGridResults.indexOf(e.key);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(this, this.gridContainer, this.ipListGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.gridContainer, this.ipListGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        if (this.domain.ipSelectRow) {
            dataGrid.selectRows(this.domain.ipSelectRow, false);
        }
        if (!(this.domain.inspectDetails.ipRec.ipsn && this.domain.inspectDetails.ipRec.ipsn == this.domain.ipSelectRow.ipsn)) {
            this.getInspectionData();
        }
    }
}

export default IpMainListController;
