// LINT_TAG 6AA45106BC58BA0D45941921270CAE57279728D0F8C101784F85ED9D7FB0D4DF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import dataSegmentQueryComponent from './dataSegmentQuery.component';
import dataSegmentQueryService from './dataSegmentQuery.svc';

let dataSegmentQuery = angular.module('dataSegmentQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.datasegment.datasegmentquery', {
                "url":      '/datasegmentquery',
                "template": '<datasegmentquery></datasegmentquery>',
                "params":   {
                    "accessType": null,
                },
            });
    })
    .directive('datasegmentquery', dataSegmentQueryComponent)
    .factory('dataSegmentQueryService', dataSegmentQueryService.factory);

export default dataSegmentQuery;