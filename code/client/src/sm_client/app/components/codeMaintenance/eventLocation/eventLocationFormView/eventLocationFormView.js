// LINT_TAG 9722582742F7A1C8DB4CA307D71151E5F95D63788E7561325E53352859A65F76
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import eventLocationFormViewComponent from './eventLocationFormView.component';
import eventLocationFormViewService from './eventLocationFormView.svc';

let eventLocationFormView = angular.module('eventLocationFormView', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.eventlocation.eventlocationformview', {
                url: '/eventlocationformview',
                template: '<eventlocationformview></eventlocationformview>'
            });
    })
    .directive('eventlocationformview', eventLocationFormViewComponent)
    .factory('eventLocationFormViewService', eventLocationFormViewService.factory);

export default eventLocationFormView;
