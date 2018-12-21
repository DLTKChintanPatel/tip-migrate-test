// LINT_TAG 595E7D36CC83A32F0DB955AC5D2DF5BA98223B5B66AC1E46767B50DC4320005F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import spcPastResultsDetailsComponent from './spcPastResultsDetails.component';
import spcPastResultsDetailsService from './spcPastResultsDetails.svc';

let spcPastResultsDetails = angular.module('app.statisticalprocesscontrol.spcpastresults.spcpastresultsdetails', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol.spcpastresults.spcpastresultsdetails', {
                url: '/spcpastresultsdetails',
                template: '<spcpastresultsdetails></spcpastresultsdetails>'
            });
    })
.directive('spcpastresultsdetails', spcPastResultsDetailsComponent)
.factory('spcPastResultsDetailsService', spcPastResultsDetailsService.factory);

export default spcPastResultsDetails;
