// LINT_TAG 5ECA2B74B9B56B614E726F5F525A7C1B100E7934EBC714B899AC7F0EEACBFDC7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import mdTaskCodeListComponent from './mdTaskCodeList.component';
import mdTaskCodeListService from './mdTaskCodeList.svc';

let mdTaskCodeList = angular.module('mdTaskCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.mdtaskcode.mdtaskcodelist', {
                url: '/mdtaskcodelist',
                template: '<mdtaskcodelist></mdtaskcodelist>'
            });
    })
.directive('mdtaskcodelist', mdTaskCodeListComponent)
.factory('mdTaskCodeListService', mdTaskCodeListService.factory);

export default mdTaskCodeList;