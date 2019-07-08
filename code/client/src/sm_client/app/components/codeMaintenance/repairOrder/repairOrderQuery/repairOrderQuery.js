// LINT_TAG 7FD9A2E384E2DC8103850645C131998B85E83B2644B2BE38A0C06D3508B36A7C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import repairOrderQueryComponent from './repairOrderQuery.component';
import repairOrderQueryService from './repairOrderQuery.svc';
import partNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';
import customerFindForm from '../../../common/customerFindForm/customerFindForm';

let repairOrderQuery = angular.module('repairOrderQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', partNumberFindForm.name, customerFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.repairorder.repairorderquery', {
                "url":      '/repairorderquery',
                "template": '<repairorderquery></repairorderquery>'
            });
    })
    .directive('repairorderquery', repairOrderQueryComponent)
    .factory('repairOrderQueryService', repairOrderQueryService.factory);

export default repairOrderQuery;