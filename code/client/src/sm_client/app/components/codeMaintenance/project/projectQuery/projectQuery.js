// LINT_TAG 4FDC178EDCDFBB3A93BF8C58139B8EFAC29E53D9E7A40FB7C3F4F2D8C4AB4E03
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import projectQueryComponent from './projectQuery.component';
import projectQueryService from './projectQuery.svc';

let projectQuery = angular.module('projectQuery', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.project.projectquery', {
                url: '/projectquery',
                template: '<projectquery></projectquery>'
            });
    })
    .directive('projectquery', projectQueryComponent)
    .factory('projectQueryService', projectQueryService.factory);

export default projectQuery;
