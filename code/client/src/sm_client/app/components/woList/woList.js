'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import woListComponent from './woList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import WoListService from './woList.svc';
import Grid from '../grid/grid';
import WoListDomain from './woList.domain';

let woListModule = angular.module('woList', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid','dx','ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.wolist', {
                url: '/wolist',
                template: '<wolist></wolist>'
            });
    })
    .directive('wolist', woListComponent)
    .factory('WoListService', WoListService.factory)
    .factory('WoListDomain', WoListDomain.factory);

export default woListModule;
