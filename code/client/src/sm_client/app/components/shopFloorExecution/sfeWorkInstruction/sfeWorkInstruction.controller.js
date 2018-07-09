'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, initGridStateStoring } from '../../grid/grid.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openRouteCodeFindForm } from '../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';

class SfeWorkInstructionController extends ShopFloorExecutionController {
    constructor ( sfeWorkInstructionService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'sfeWorkInstruction', dataService, shopfloorexecutiondomain, sfeWorkInstructionService, $state, $stateParams, $q, $scope, $timeout, $location );

        this.sfeWorkInstructionService = sfeWorkInstructionService;
        this.dataService = dataService;
        this.domain = shopfloorexecutiondomain;
        this.service = sfeWorkInstructionService;
        this.workOrderMRUValues = [];
        this.routeCodeMRUValues = [];
        this.partNumberMRUValues = [];
        this.header = {
            workOrder: "",
            routeCode: "",
            partNumber: ""
        };

        this.activate();

        var self = this;
        $scope.$on( 'OPERATION_CHANGED', function () {
            self.activate();
        } );
    }

    activate () {
        this.workOrderMRUValues = this.dataService.getMRUList('workOrderMRU');
        this.routeCodeMRUValues = this.dataService.getMRUList('routeCodeMRU');
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
    }

    openWorkOrderFindForm() {
        openWorkOrderFindForm(this, null, null);
    }

    openRouteCodeFindForm() {
        openRouteCodeFindForm(this);
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this, true);
    }

    selectWorkOrderFind(row) {
        if(row) {
            this.header.workOrder = workOrder;
        }
    }

    routeCodeFindFormGridClickOK(row) {
        if(row) {
            this.header.routeCode = row.routeCode;
        }
    }

    partNumberFindFormGridClickOK(rows) {
        if(rows && rows.length > 0) {
            this.header.partNumber = rows[0].partNumber;
        }
    }
}

export default SfeWorkInstructionController;