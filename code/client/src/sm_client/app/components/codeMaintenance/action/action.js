// LINT_TAG EF50FFF22834EFE5CADCE22A55883111D4128B15239CEB0C474D98CC4445F9DF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import actionComponent from './action.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import actionQuery from './actionQuery/actionQuery';
import actionList from './actionList/actionList';
import actionFormView from './actionFormView/actionFormView';
import actionService from './action.svc';
import actionDomain from './action.domain';

import 'angular-ui-sortable';

let action = angular.module('action', [
    'ui.router',
    'ui.bootstrap',
    actionQuery.name,
    actionList.name,
    actionFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.action', {
                abstract: true,
                url: '/action',
                template: '<action></action>'
            });
    })
.directive('action', actionComponent)
.factory('actionDomain', actionDomain.factory)
.factory('actionService', actionService.factory)
export default action;
