// LINT_TAG 566D942B1B21E4ECB83201EB1768888B46E28113EB7A99032C2F8C6AEA661277
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import viewDpmResultsComponent from './viewDpmResults.component.js';
import viewDpmResultsDomain from './viewDpmResults.domain.js';
import viewDpmResultsService from './viewDpmResults.svc.js';
import 'angular-ui-sortable';
import viewDpmResultsQuery from './viewDpmResultsQuery/viewDpmResultsQuery.js';
import viewDpmResultsList from './viewDpmResultsList/viewDpmResultsList.js';
import viewDpmResultsFormView from './viewDpmResultsFormView/viewDpmResultsFormView.js';
import viewDpmResultsIpRecord from './viewDpmResultsIpRecord/viewDpmResultsIpRecord.js';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let viewDpmResults = angular.module( 'app.viewdpmresults', [
    'ui.router',
    'ui.bootstrap',
    viewDpmResultsList.name,
    viewDpmResultsQuery.name,
    viewDpmResultsFormView.name,
    viewDpmResultsIpRecord.name,
    messageDialogBox.name

] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.viewdpmresults', {
                "abstract": true,
                "url":      '/viewdpmresults',
                "template": '<viewdpmresults></viewdpmresults>'
            } );
    } )
    .directive( 'viewdpmresults', viewDpmResultsComponent )
    .factory( 'viewdpmresultsdomain', viewDpmResultsDomain.factory )
    .factory( 'viewdpmresultsservice', viewDpmResultsService.factory );
export default viewDpmResults;
