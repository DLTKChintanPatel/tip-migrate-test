// LINT_TAG 4723368B3059714203A0146D40D381E65E5805CD591DD07FEEBE154B9F6CEADE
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
