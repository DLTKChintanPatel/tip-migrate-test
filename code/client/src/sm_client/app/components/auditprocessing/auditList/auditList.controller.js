'use strict';
import $log from 'hlog';
import AuditModuleController from '../auditmodule.controller';
import GridController from '../../grid/grid.controller';
const REST = new WeakMap();

class AuditListController extends AuditModuleController {
    constructor(AuditListService, dataService, $state, $stateParams, $q, $scope) {
        super('auditList', dataService, $state, $stateParams, $q, true, $scope);

    }
}

export default AuditListController;