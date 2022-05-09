// LINT_TAG 1993FC9E38DBD990D5835D8F3DC60A829A4A223424E8E1B141C54EC5F530F670
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import eventsQueryComponent from './eventsQuery.component';
import eventsQueryService from './eventsQuery.svc';

let eventsQuery = angular.module('eventsQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.events.eventsquery', {
                "url":      '/eventsquery',
                "template": '<eventsquery></eventsquery>'
            });
    })
    .directive('eventsquery', eventsQueryComponent)
    .factory('eventsQueryService', eventsQueryService.factory);

export default eventsQuery;