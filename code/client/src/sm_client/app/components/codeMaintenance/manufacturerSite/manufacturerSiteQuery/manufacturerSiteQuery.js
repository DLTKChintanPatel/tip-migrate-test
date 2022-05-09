// LINT_TAG CA4ADDF3EFF64DDCDD5EDE26ACABAE55204F260C0A29364A66374BB7138ED6AB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
