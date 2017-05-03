
'use strict';
import $log from 'hlog';
import AuditProcessController from './auditProcess.controller';

class AuditProcessStateController extends AuditProcessController{
      constructor(dataService, $state, $stateParams, $q, $scope){
        super('auditprocess', dataService, $state, $stateParams, $q, $scope);
    }   
}

export default AuditProcessStateController;