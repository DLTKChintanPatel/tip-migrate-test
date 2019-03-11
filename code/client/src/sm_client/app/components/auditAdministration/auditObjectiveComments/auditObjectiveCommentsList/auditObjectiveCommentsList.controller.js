// LINT_TAG 8D812A07EF065376140E2E18F5AC59E8B4EF01866CEC0FD2C8BAF2C1B37467EC
'use strict';
import $log from 'hlog';
import AuditObjectiveCommentsController from '../auditObjectiveComments.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class AuditObjectiveCommentsListController extends AuditObjectiveCommentsController {
    constructor(auditObjectiveCommentsListService, dataService, $state, auditobjectivecommentsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('auditObjectiveCommentsList', dataService, auditobjectivecommentsdomain, auditObjectiveCommentsListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.aocListGridContainer = 'aocListGridContainer';
        this.dataService = dataService;
        this.auditObjectiveCommentsListService = auditObjectiveCommentsListService;

        this.aocListGridConfig = this.getGridConfig();

        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.aocListGridData,
            paginate: false
        });
        this.gridcanedit = false;

        var self = this

        $scope.$on('AOC_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
    }

    getGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.auditObjectiveCommentsListService.getAOCListGridColumns(this.vari[0]);
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        }
        
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.aocListGridContainer);
            let filter = dataGrid.getCombinedFilter();
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if (filter) {
                this.domain.currentAOCRecord = {}
            }
            if (!this.isEmpty(this.domain.currentAOCRecord)) {
                this.changeSelectedRow();
            } else {
                e.component.selectRowsByIndexes(0);
                this.domain.setCurrentAOC(e.component.getSelectedRowsData()[0])
            }
            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);
            this.domain.aocMapList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);

                        self_.domain.aocMapList = items;
                    });
            }

        }
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.setCurrentAOC(e.selectedRowsData[0]);
            this.changeSelectedRow();
        }
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                this.changeState();
            }
        }
        return gridConfig;
    }

    changeState() {
        this.$state.go('app.auditobjectivecomments.auditobjectivecommentsform');
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.aocListGridContainer);
        dataGrid.selectRows(this.domain.currentAOCRecord, false);
    }

    isEmpty(obj) {
        for (var key in obj) {
            if (obj.hasOwnProperty(key)) {
                return false;
            }
        }
        return true;
    }

    runQuery() {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.descQuery = this.domain.descQuery;
        params.rStatus = this.domain.activeQuery ? 'A' : 'I';
        $log.info("TODO: runQuery");
    }

}

export default AuditObjectiveCommentsListController;
