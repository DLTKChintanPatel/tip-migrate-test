// LINT_TAG F26D4B5A8AC21EA2CB159FFE29BCCE09B7A1CB1C28F283D6AD5B614874B03F52
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcPastResultsListComponent from './spcPastResultsList.component';
import spcPastResultsListService from './spcPastResultsList.svc';

let spcPastResultsList = angular.module('app.statisticalprocesscontrol.spcpastresults.spcpastresultslist', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol.spcpastresults.spcpastresultslist', {
                url: '/spcpastresultslist',
                template: '<spcpastresultslist></spcpastresultslist>'
            });
    })
.directive('spcpastresultslist', spcPastResultsListComponent)
.factory('spcPastResultsListService', spcPastResultsListService.factory);

export default spcPastResultsList;
