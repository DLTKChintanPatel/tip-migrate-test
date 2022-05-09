// LINT_TAG 2632021BA2E93899DB1BF632937CE8A2E0ED64254666F08F8EC6E0B2C83AFB55
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import recordLockComponent from './recordLock.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import recordLockQuery from './recordLockQuery/recordLockQuery';
import recordLockList from './recordLockList/recordLockList';
import recordLockFormView from './recordLockFormView/recordLockFormView';
import recordLockService from './recordLock.svc';
import recordLockDomain from './recordLock.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox'
import 'angular-ui-sortable';

let recordLock = angular.module('recordLock', [
    'ui.router',
    'ui.bootstrap',
    recordLockQuery.name,
    recordLockList.name,
    recordLockFormView.name,
    messageDialogBox.name
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.recordlock', {
            abstract: true,
            url: '/recordlock',
            template: '<recordlock></recordlock>'
        });
})
.directive('recordlock', recordLockComponent)
.factory('recordLockDomain', recordLockDomain.factory)
.factory('recordLockService', recordLockService.factory)

export default recordLock;