// LINT_TAG 13476CE2708F99307809AAF0AAAFD221A59052AB2D962BFAFAF028682262CD45
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTaskCodeQueryComponent from './dmTaskCodeQuery.component';
import dmTaskCodeQueryService from './dmTaskCodeQuery.svc';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';

let dmTaskCodeQuery = angular.module('dmTaskCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid', skillLevelFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmtaskcode.dmtaskcodequery', {
                url: '/dmtaskcodequery',
                template: '<dmtaskcodequery></dmtaskcodequery>'
            });
    })
.directive('dmtaskcodequery', dmTaskCodeQueryComponent)
.factory('dmTaskCodeQueryService', dmTaskCodeQueryService.factory);

export default dmTaskCodeQuery;