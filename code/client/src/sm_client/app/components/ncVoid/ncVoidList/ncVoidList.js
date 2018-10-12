'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncVoidListComponent from './ncVoidList.component';
import ncVoidListService from './ncVoidList.svc';

let ncVoidList = angular.module('ncVoidList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ncvoid.ncvoidlist', {
                url: '/ncvoidlist',
                template: '<ncvoidlist></ncvoidlist>'
            });
    })
.directive('ncvoidlist', ncVoidListComponent)
.factory('ncVoidListService', ncVoidListService.factory);

export default ncVoidList;