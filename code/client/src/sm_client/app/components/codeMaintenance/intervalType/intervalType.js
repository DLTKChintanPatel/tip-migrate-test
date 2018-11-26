// LINT_TAG 1D73E4F99D32C0839D8C8B2F3417CE7A84BB35857DF8F2A4321B68962F8F83F0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import intervalTypeComponent from './intervalType.component';
import 'angular-sanitize';
import intervalTypeService from './intervalType.svc';
import intervalTypeQuery from './intervalTypeQuery/intervalTypeQuery';
import intervalTypeList from './intervalTypeList/intervalTypeList';
import intervalTypeFormView from './intervalTypeFormView/intervalTypeFormView';
import intervalTypeDomain from './intervalType.domain';
import 'angular-ui-sortable';

let intervalType = angular.module('intervaltype', [
    'ui.router',
    'ui.bootstrap',
    intervalTypeQuery.name,
    intervalTypeList.name,
    intervalTypeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.intervaltype', {
                abstract: false,
                url: '/intervaltype',
                params: {
                    accessType: null,
                },
                template: '<intervaltype></intervaltype>'
            });
    })
.directive('intervaltype', intervalTypeComponent)
.factory('intervaltypedomain', intervalTypeDomain.factory)
.factory('intervaltypeservice', intervalTypeService.factory);
export default intervalType;