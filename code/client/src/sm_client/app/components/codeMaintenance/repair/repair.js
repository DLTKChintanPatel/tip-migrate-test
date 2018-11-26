// LINT_TAG 5F6FCA06E8F74EF463FEA049CB9DEF19D8FCB1697404B660C0B673353E5C0D6B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import repairComponent from './repair.component';
import 'angular-sanitize';
import repairService from './repair.svc';
import repairQuery from './repairQuery/repairQuery';
import repairList from './repairList/repairList';
import repairFormView from './repairFormView/repairFormView';
import repairDomain from './repair.domain';
import 'angular-ui-sortable';

let repair = angular.module('repair', [
    'ui.router',
    'ui.bootstrap',
    repairQuery.name,
    repairList.name,
    repairFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.repair', {
                abstract: false,
                url: '/repair',
                params: {
                    accessType: null,
                },
                template: '<repair></repair>'
            });
    })
.directive('repair', repairComponent)
.factory('repairdomain', repairDomain.factory)
.factory('repairservice', repairService.factory);
export default repair;