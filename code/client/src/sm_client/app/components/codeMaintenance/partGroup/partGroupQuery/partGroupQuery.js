// LINT_TAG 7D0D87D9FE336ED448641E9F395C3CD4AE2DDCD17FFDCA7F078EDC6210971460
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import partGroupQueryComponent from './partGroupQuery.component';
import partGroupQueryService from './partGroupQuery.svc';
import clauseCodeFindForm from '../../../common/clauseCodeFindForm/clauseCodeFindForm';

let partGroupQuery = angular.module('partGroupQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid',
    clauseCodeFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.partgroup.partgroupquery', {
                url: '/partgroupquery',
                template: '<partgroupquery></partgroupquery>'
            });
    })
.directive('partgroupquery', partGroupQueryComponent)
.factory('partGroupQueryService', partGroupQueryService.factory);

export default partGroupQuery;
