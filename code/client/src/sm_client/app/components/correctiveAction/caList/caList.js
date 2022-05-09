// LINT_TAG BD021F45D3FD335FD81D4874EF7D7FCDF69D9ED80EAB0421812FE2BD847334F5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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