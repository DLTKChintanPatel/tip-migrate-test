// LINT_TAG 46736005B48D72E31CB3F7359665A1AACAD7548A6249F7FB8FC65D91020C7EFC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import tmPersonnelTypeFormViewComponent from './tmPersonnelTypeFormView.component';
import tmPersonnelTypeFormViewService from './tmPersonnelTypeFormView.svc';

let tmPersonnelTypeFormView = angular.module('tmPersonnelTypeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonneltype.tmpersonneltypeformview', {
                url: '/tmpersonneltypeformview',
                template: '<tmpersonneltypeformview></tmpersonneltypeformview>'
            });
    })
.directive('tmpersonneltypeformview', tmPersonnelTypeFormViewComponent)
.factory('tmPersonnelTypeFormViewService', tmPersonnelTypeFormViewService.factory);

export default tmPersonnelTypeFormView;