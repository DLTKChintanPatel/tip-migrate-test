// LINT_TAG 8D3C5EB2BA11D1E3E24B5EC5286841416C504608BD57A3AD5E9943B60B7B5FED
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
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let assetLimitation = angular.module('assetlimitation', [
    'ui.router',
    'ui.bootstrap',
    assetLimitationQuery.name,
    assetLimitationList.name,
    assetLimitationFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.assetlimitation', {
                "abstract": false,
                "url":      '/assetlimitation',
                "params":   {
                    "accessType": null,
                },
                "template": '<assetlimitation></assetlimitation>'
            });
    })
    .directive('assetlimitation', assetLimitationComponent)
    .factory('assetlimitationdomain', assetLimitationDomain.factory)
    .factory('assetlimitationservice', assetLimitationService.factory);
export default assetLimitation;