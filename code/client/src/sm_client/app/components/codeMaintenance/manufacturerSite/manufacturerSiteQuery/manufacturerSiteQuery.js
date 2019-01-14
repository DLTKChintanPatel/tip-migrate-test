// LINT_TAG BEEED2B9B5009F471C87FE87FCDB1C267F3D2BF93059B69257D3B4C04BF1614A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import manufacturerSiteQueryComponent from './manufacturerSiteQuery.component';
import manufacturerSiteQueryService from './manufacturerSiteQuery.svc';

let manufacturerSiteQuery = angular.module('manufacturerSiteQuery', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.manufacturersite.manufacturersitequery', {
                url: '/manufacturersitequery',
                template: '<manufacturersitequery></manufacturersitequery>'
            });
    })
    .directive('manufacturersitequery', manufacturerSiteQueryComponent)
    .factory('manufacturerSiteQueryService', manufacturerSiteQueryService.factory);

export default manufacturerSiteQuery;
