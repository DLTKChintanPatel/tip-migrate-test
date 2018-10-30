// LINT_TAG 7C310FABDC26A83EA1DC27F9E8EC5EBE25372ADEA298E5223537D49D2464FBB6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import recordLockComponent from './recordLock.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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