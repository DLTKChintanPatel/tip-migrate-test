'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import qualitativeIndicatorListComponent from './qualitativeIndicatorList.component';
import qualitativeIndicatorListService from './qualitativeIndicatorList.svc';

let qualitativeIndicatorList = angular.module('qualitativeIndicatorList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.qualitativeindicator.qualitativeindicatorlist', {
                "url":      '/qualitativeindicatorlist',
                "template": '<qualitativeindicatorlist></qualitativeindicatorlist>'
            });
    })
    .directive('qualitativeindicatorlist', qualitativeIndicatorListComponent)
    .factory('qualitativeIndicatorListService', qualitativeIndicatorListService.factory);

export default qualitativeIndicatorList;