// LINT_TAG 13476CE2708F99307809AAF0AAAFD221A59052AB2D962BFAFAF028682262CD45
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import mdTaskCodeQueryComponent from './mdTaskCodeQuery.component';
import mdTaskCodeQueryService from './mdTaskCodeQuery.svc';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';

let mdTaskCodeQuery = angular.module('mdTaskCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid', skillLevelFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.mdtaskcode.mdtaskcodequery', {
                url: '/mdtaskcodequery',
                template: '<mdtaskcodequery></mdtaskcodequery>',
                params: {
                    accessType: null,
                    module: null
                },
            });
    })
.directive('mdtaskcodequery', mdTaskCodeQueryComponent)
.factory('mdTaskCodeQueryService', mdTaskCodeQueryService.factory);

export default mdTaskCodeQuery;