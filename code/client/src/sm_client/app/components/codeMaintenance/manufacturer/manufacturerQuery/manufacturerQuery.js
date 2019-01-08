// LINT_TAG B8BEF031131D622138FCC392C84532152A8F7FEFDB856FA04ADAAF1E81F7EF8D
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
