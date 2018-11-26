// LINT_TAG 56E37800793DE199EDF3F7FC64C0C783C42D534600602268266D199D8A8B2000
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