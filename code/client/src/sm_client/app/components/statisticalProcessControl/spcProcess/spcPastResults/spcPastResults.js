// LINT_TAG B8699C3F962C4F8CE3C86E26E23E6E06CA38B8835F8FF9E999D60438BFE35165
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import spcPastResultsComponent from './spcPastResults.component';
import spcPastResultsDomain from './spcPastResults.domain';
import spcPastResultsService from './spcPastResults.svc';
import spcPastResultsQuery from './spcPastResultsQuery/spcPastResultsQuery';
import spcPastResultsDetails from './spcPastResultsDetails/spcPastResultsDetails';
import spcPastResultsList from './spcPastResultsList/spcPastResultsList';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let spcPastResults = angular.module('app.statisticalprocesscontrol.spcpastresults', [
    'ui.router',
    'ui.bootstrap',
    spcPastResultsDetails.name,
    spcPastResultsQuery.name,
    spcPastResultsList.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol.spcpastresults', {
                abstract: true,
                url: '/spcpastresults',
                template: '<spcpastresults></spcpastresults>'
            });
    })
.directive('spcpastresults', spcPastResultsComponent)
.factory('spcPastResultsDomain', spcPastResultsDomain.factory)
.factory('spcPastResultsService', spcPastResultsService.factory);
export default spcPastResults;
