'use strict';
import $log from 'hlog';
import AuditProcessingController from '../auditprocessing.controller';
import GridController from '../../grid/grid.controller';
import AuditListService from './auditList.svc';

const REST = new WeakMap();

class AuditListController extends AuditProcessingController {
    constructor(AuditListService, dataService, $state, $stateParams, $q, $scope) {
        super('auditList', dataService, $state, $stateParams, $q, true, $scope);

    }
}

export default AuditListController;