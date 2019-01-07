// LINT_TAG 3E066A7D55BBAA39508DDA3D8038C7E219F2F68B601D697F4F580878F8CBBD08
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import manufacturerQueryComponent from './manufacturerQuery.component';
import manufacturerQueryService from './manufacturerQuery.svc';

let manufacturerQuery = angular.module('manufacturerQuery', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.manufacturer.manufacturerquery', {
                url: '/manufacturerquery',
                template: '<manufacturerquery></manufacturerquery>'
            });
    })
    .directive('manufacturerquery', manufacturerQueryComponent)
    .factory('manufacturerQueryService', manufacturerQueryService.factory);

export default manufacturerQuery;
