// LINT_TAG B6F1921E7369801B123094EAC6290AB11B9138ED3BC33248D46B2F4D38DCFBF8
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
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let intervalType = angular.module('intervaltype', [
    'ui.router',
    'ui.bootstrap',
    intervalTypeQuery.name,
    intervalTypeList.name,
    intervalTypeFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.intervaltype', {
                "abstract": false,
                "url":      '/intervaltype',
                "params":   {
                    "accessType": null,
                },
                "template": '<intervaltype></intervaltype>'
            });
    })
    .directive('intervaltype', intervalTypeComponent)
    .factory('intervaltypedomain', intervalTypeDomain.factory)
    .factory('intervaltypeservice', intervalTypeService.factory);
export default intervalType;