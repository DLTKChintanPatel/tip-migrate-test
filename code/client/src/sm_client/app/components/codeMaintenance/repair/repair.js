// LINT_TAG A940B7C01B480026410C5034683C12172428141B343A6ED41CBE9234FB337A0D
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