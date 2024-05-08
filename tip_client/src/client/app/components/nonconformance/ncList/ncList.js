'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';

import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

import ncListComponent from './ncList.component';
import ncListService from './ncList.service';
import Grid from '../../grid/grid';

import domain from '../nonconformance.domain';

let ncListModule = angular.module('ncList', [
        'ui.router', 'ui.bootstrap', 'grid'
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
    .factory('ncListService', ncListService.factory)
    .factory('domain', domain.factory);

export default ncListModule;

