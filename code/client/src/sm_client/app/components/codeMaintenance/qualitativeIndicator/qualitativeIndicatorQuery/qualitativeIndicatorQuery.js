'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import qualitativeIndicatorQueryComponent from './qualitativeIndicatorQuery.component';
import qualitativeIndicatorQueryService from './qualitativeIndicatorQuery.svc';

let qualitativeIndicatorQuery = angular.module('qualitativeIndicatorQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.qualitativeindicator.qualitativeindicatorquery', {
                "url":      '/qualitativeindicatorquery',
                "template": '<qualitativeindicatorquery></qualitativeindicatorquery>'
            });
    })
    .directive('qualitativeindicatorquery', qualitativeIndicatorQueryComponent)
    .factory('qualitativeIndicatorQueryService', qualitativeIndicatorQueryService.factory);

export default qualitativeIndicatorQuery;