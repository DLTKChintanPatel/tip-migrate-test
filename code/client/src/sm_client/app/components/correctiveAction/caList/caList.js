// LINT_TAG C5620C899E582C8700EF32C99EE34CF64499BCDD52D44D3A50CB841212F62750
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import caListComponent from './caList.component';
import caListService from './caList.svc';
import massReassCommForNcCa from '../../common/massReassCommForNcCa/massReassCommForNcCa';

let caList = angular.module('caList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    'massreasscommforncca'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.calist', {
                "url":      '/calist',
                "template": '<calist></calist>',
                "params":   { "data": null }
            });
    })
    .directive('calist', caListComponent)
    .factory('caListService', caListService.factory);

export default caList;