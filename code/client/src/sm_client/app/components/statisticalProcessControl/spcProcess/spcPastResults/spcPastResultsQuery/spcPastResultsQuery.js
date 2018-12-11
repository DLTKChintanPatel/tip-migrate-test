// LINT_TAG 3F3AE2112F1B254520B33620735BD663C5C5C85961D74E205BEF35EBE94FCD51
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcPastResultsQueryComponent from './spcPastResultsQuery.component';
import spcPastResultsQueryService from './spcPastResultsQuery.svc';

let spcPastResultsQuery = angular.module('app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery', {
                url: '/spcpastresultsquery',
                template: '<spcpastresultsquery></spcpastresultsquery>'
            });
    })
.directive('spcpastresultsquery', spcPastResultsQueryComponent)
.factory('spcPastResultsQueryService', spcPastResultsQueryService.factory);

export default spcPastResultsQuery;
