// LINT_TAG D52BAD31FC42B9C1753E958402928441BADF7714AAC72CCFC829C1D5799EE925
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import criteriaStatusComponent from './criteriaStatus.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import criteriaStatusQuery from './criteriaStatusQuery/criteriaStatusQuery';
import criteriaStatusList from './criteriaStatusList/criteriaStatusList';
import criteriaStatusFormView from './criteriaStatusFormView/criteriaStatusFormView';
import criteriaStatusService from './criteriaStatus.svc';
import criteriaStatusDomain from './criteriaStatus.domain';

import 'angular-ui-sortable';

let criteriaStatus = angular.module('criteriaStatus', [
    'ui.router',
    'ui.bootstrap',
    criteriaStatusQuery.name,
    criteriaStatusList.name,
    criteriaStatusFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.criteriastatus', {
                abstract: true,
                url: '/criteriastatus',
                template: '<criteriastatus></criteriastatus>'
            });
    })
.directive('criteriastatus', criteriaStatusComponent)
.factory('criteriaStatusDomain', criteriaStatusDomain.factory)
.factory('criteriaStatusService', criteriaStatusService.factory)
export default criteriaStatus;