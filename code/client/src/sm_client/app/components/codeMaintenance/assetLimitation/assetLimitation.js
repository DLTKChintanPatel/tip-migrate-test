// LINT_TAG 12E89B73F11B86D8092A80C93BEC4A4A42C98F94E52B82DC2FAC8C838790B3C8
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