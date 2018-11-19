// LINT_TAG BDD88E62FF6E0C6805582516FB987DC20B9BDEAC8DBC681606C1F88B6A6071B8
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
.factory('assetLimitationservice', assetLimitationService.factory);
export default assetLimitation;