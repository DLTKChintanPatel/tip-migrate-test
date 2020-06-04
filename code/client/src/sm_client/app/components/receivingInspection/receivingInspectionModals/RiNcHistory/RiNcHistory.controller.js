// LINT_TAG F799A3BBC854518CDE370CA4AF16BAF8DF1BA495C183C83E9C1E12DD77C0F6BF
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../../receivingInspection.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance } from '../../../grid/grid.controller';
let childScope;
class RiNcHistoryController extends ReceivingInspectionController {
    constructor(RiNcHistoryService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("RiNcHistory", RiNcHistoryService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.RiNcHistoryService = RiNcHistoryService;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        childScope = this;
        this.riHistoryListGridContainer = this.enums.RI_HISTORY_LIST_GRID_CONTAINER;
        this.riNcHistoryListGridContainer = this.enums.RI_NC_HISTORY_LIST_GRID_CONTAINER;
    }

    loadRiNcHistory() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.domain.currentSelectedRI.partNumber
        };
        this.RiNcHistoryService.riGetRiNcHistory(params).then(data => {
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.riHistoryListGridData = data.riRecords;
                this.riNcHistoryListGridData = data.nonconform;
            }
        });
        if (this.domain.riSetup.dispRiNcBthHst == 'R' || this.domain.riSetup.dispRiNcBthHst == 'B') {
            this.riHistoryListGridConfig = this.getRiHistoryListGridConfig();
        }
        if (this.domain.riSetup.dispRiNcBthHst == 'C' || this.domain.riSetup.dispRiNcBthHst == 'B') {
            this.riNcHistoryListGridConfig = this.getNcHistoryListGridConfig();
        }
    }

    getRiHistoryListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.RiNcHistoryService.getRiHistoryGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 250;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
        };
        return gridConfig;
    }

    getNcHistoryListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.RiNcHistoryService.getNcHistoryGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 250;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
        };
        return gridConfig;
    }

    showWarningMessages(message) {
        message = this.vari[0][message] ? this.vari[0][message] : message;
        return this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}

export function openRiNcHistoryModal() {
    angular.element('#riNcHistoryModal').modal('show');
    if (childScope.domain.riSetup.dispRiNcBthHst != 'N') {
        childScope.loadRiNcHistory();
    }
}

export default RiNcHistoryController;
