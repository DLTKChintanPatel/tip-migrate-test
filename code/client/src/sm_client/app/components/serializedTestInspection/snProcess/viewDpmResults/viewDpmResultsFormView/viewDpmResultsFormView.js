// LINT_TAG 10122AAB19ADF4BB1827602D77F7032B1055277EA4B9DA719A4BA1D900184A08
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import viewDpmResultsFormViewComponent from './viewDpmResultsFormView.component';
import viewDpmResultsFormViewService from './viewDpmResultsFormView.svc';


let viewDpmResultsFormView = angular.module('viewDpmResultsFormView', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.viewdpmresults.viewdpmresultsformview', {
                url: '/viewdpmresultsformview',
                template: '<viewdpmresultsformview></viewdpmresultsformview>'
            });
    })
.directive('viewdpmresultsformview', viewDpmResultsFormViewComponent)
.factory('viewDpmResultsFormViewService', viewDpmResultsFormViewService.factory);

export default viewDpmResultsFormView;