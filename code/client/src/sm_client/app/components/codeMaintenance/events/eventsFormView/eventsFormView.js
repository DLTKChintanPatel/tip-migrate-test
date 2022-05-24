// LINT_TAG 67916553150249A272F75FF605029008DD98A9FFAB68BE0705E46969B5059F2B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import eventsFormViewComponent from './eventsFormView.component';
import eventsFormViewService from './eventsFormView.svc';

let eventsFormView = angular.module('eventsFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.events.eventsformview', {
                "url":      '/eventsformview',
                "template": '<eventsformview></eventsformview>'
            });
    })
    .directive('eventsformview', eventsFormViewComponent)
    .factory('eventsFormViewService', eventsFormViewService.factory);

export default eventsFormView;