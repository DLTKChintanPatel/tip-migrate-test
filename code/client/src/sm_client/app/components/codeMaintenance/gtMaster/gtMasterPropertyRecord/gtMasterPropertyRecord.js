// LINT_TAG 2D126DB4262100F00F171B1675D3D0CCE6FD2E88343AA418CFBD6E32BE568F9C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterPropertyRecordComponent from './gtMasterPropertyRecord.component';
import gtMasterPropertyRecordService from './gtMasterPropertyRecord.svc';
import CustomerFindForm from './../../../common/customerFindForm/customerFindForm';
import ContractFindForm from './../../../common/contractFindForm/contractFindForm';
import DepartmentFindForm from './../../../common/contractFindForm/contractFindForm';
let gtMasterPropertyRecord = angular.module('gtMasterPropertyRecord', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', CustomerFindForm.name, ContractFindForm.name, DepartmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmasterpropertyrecord', {
                "url":      '/gtmasterpropertyrecord',
                "template": '<gtmasterpropertyrecord></gtmasterpropertyrecord>'
            });
    })
    .directive('gtmasterpropertyrecord', gtMasterPropertyRecordComponent)
    .factory('gtMasterPropertyRecordService', gtMasterPropertyRecordService.factory);

export default gtMasterPropertyRecord;
