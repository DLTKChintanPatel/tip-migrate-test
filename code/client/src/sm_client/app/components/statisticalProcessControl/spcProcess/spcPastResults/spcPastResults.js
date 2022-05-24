// LINT_TAG 78C2E21058A1C2D119FBCA6300FFDDE92DCC3D0492E4D3E278F1AE69CBD71685
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
    'dx',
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
