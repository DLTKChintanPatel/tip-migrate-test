// LINT_TAG CBA59F038FF71459DB0D29836867C22CC0594384DDB2160873C67434FF27E9C5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
