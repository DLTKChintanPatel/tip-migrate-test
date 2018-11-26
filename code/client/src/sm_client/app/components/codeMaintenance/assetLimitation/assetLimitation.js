// LINT_TAG 89C13D73F7F4B43A3C5E596C7B8B5078C0A6F42003659513D7EDDEA014E12C13
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetLimitationComponent from './assetLimitation.component';
import 'angular-sanitize';
import assetLimitationService from './assetLimitation.svc';
import assetLimitationQuery from './assetLimitationQuery/assetLimitationQuery';
import assetLimitationList from './assetLimitationList/assetLimitationList';
import assetLimitationFormView from './assetLimitationFormView/assetLimitationFormView';
import assetLimitationDomain from './assetLimitation.domain';
import 'angular-ui-sortable';

let assetLimitation = angular.module('assetlimitation', [
    'ui.router',
    'ui.bootstrap',
    assetLimitationQuery.name,
    assetLimitationList.name,
    assetLimitationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.assetlimitation', {
                abstract: false,
                url: '/assetlimitation',
                params: {
                    accessType: null,
                },
                template: '<assetlimitation></assetlimitation>'
            });
    })
.directive('assetlimitation', assetLimitationComponent)
.factory('assetlimitationdomain', assetLimitationDomain.factory)
.factory('assetlimitationservice', assetLimitationService.factory);
export default assetLimitation;