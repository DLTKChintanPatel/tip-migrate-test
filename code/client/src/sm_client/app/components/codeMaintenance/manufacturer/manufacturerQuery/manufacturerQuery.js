// LINT_TAG 8049771AD3FD32CFC81FB89A04A816A1CA7010EA8BAF707FC364D9D8C7C482E4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
