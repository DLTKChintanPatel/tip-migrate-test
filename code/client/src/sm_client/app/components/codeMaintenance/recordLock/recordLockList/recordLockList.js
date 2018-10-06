// LINT_TAG C9EC1B015B7830F805F083DBDD63429670DEEF10DACDB33B586AC687C1E65864
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import recordLockListComponent from './recordLockList.component';
import recordLockListService from './recordLockList.svc';

let recordLockList = angular.module('recordLockList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.recordlock.recordlocklist', {
            url: '/recordlocklist',
            template: '<recordlocklist></recordlocklist>'
        });
})
.directive('recordlocklist', recordLockListComponent)
.factory('recordLockListService', recordLockListService.factory);

export default recordLockList;