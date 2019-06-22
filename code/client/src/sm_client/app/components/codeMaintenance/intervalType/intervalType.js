// LINT_TAG EA0F07962382B0AECA35EF388D2EAB3830F4C6EE955AC4B4F313AE802040D03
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