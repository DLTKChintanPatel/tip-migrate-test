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
        this.domain.showSfeHeader = false;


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
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this, null, null);
    }

    openRouteCodeFindForm() {
        angular.element("#routeCodeQuery").modal("show");
        openRouteCodeFindForm(this);
    }

    openPartNumberFindForm() {
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this, true);
    }

    selectWorkOrderFind(row) {
        angular.element('#WorkOrderFind').modal('hide');
        if(row) {
            this.header.workOrder = row.workOrder;
        }
    }

    routeCodeFindFormGridClickOK(row) {
        angular.element("#routeCodeQuery").modal("hide");
        if(row) {
            this.header.routeCode = row.routeCode;
        }
    }

    partNumberFindFormGridClickOK(rows) {
        angular.element('#partNumberQuery').modal('hide');
        if(rows && rows.length > 0) {
            this.header.partNumber = rows[0].partNumber;
        }
    }
}

export default SfeWorkInstructionController;