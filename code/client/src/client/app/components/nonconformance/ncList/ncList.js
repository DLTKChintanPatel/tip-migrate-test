'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncListComponent from './ncList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';
import ncListService from './ncList.service';

let ncListModule = angular.module('ncList', [
        'ui.router', 'ui.bootstrap'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nclist', {
                url: '/nclist',
                template: '<nclist></nclist>'
            });
    })
    .directive('nclist', ncListComponent)
    //.service('service', ncListComponent.service);
    .factory('ncListService', ncListService.factory);

export default ncListModule;

