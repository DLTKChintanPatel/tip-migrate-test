// LINT_TAG E27D4C996169D580AF59EDE3E80E5E8FC67A59CED5731F35CCBF914B4773F3CC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../grid/grid';
import gageRRListComponent from './gageRRList.component';
import gageRRListService from './gageRRList.svc';

let gageRRList = angular.module('gageRRList', [
    'ui.router','dx','ngSanitize','app.common', 
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gagerr.gagerrlist', {
                url: '/gagerrlist',
                template: '<gagerrlist></gagerrlist>',
            });
    })
.directive('gagerrlist', gageRRListComponent)
.factory('gageRRListService', gageRRListService.factory);

export default gageRRList;