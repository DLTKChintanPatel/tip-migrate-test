// LINT_TAG 1E9E478DA74ACB5DE3827FAF1AE85E830910A2FA50EB5F3D416111834C7B285E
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