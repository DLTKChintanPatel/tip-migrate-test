// LINT_TAG 39DD8FDA634EA6FD31C103148CA35D97D663C5FA18A0F7B4A9D20FF12F29D0B8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riCriteriaStatusComponent from './riCriteriaStatus.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riCriteriaStatusQuery from './riCriteriaStatusQuery/riCriteriaStatusQuery';
import riCriteriaStatusList from './riCriteriaStatusList/riCriteriaStatusList';
import riCriteriaStatusFormView from './riCriteriaStatusFormView/riCriteriaStatusFormView';
import riCriteriaStatusService from './riCriteriaStatus.svc';
import riCriteriaStatusDomain from './riCriteriaStatus.domain';

import 'angular-ui-sortable';

let riCriteriaStatus = angular.module('riCriteriaStatus', [
    'ui.router',
    'ui.bootstrap',
    riCriteriaStatusQuery.name,
    riCriteriaStatusList.name,
    riCriteriaStatusFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.ricriteriastatus', {
                abstract: true,
                url: '/ricriteriastatus',
                template: '<ricriteriastatus></ricriteriastatus>'
            });
    })
.directive('ricriteriastatus', riCriteriaStatusComponent)
.factory('riCriteriaStatusDomain', riCriteriaStatusDomain.factory)
.factory('riCriteriaStatusService', riCriteriaStatusService.factory)
export default riCriteriaStatus;