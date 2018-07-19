'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ncListService from './ncList.svc';
import ncListComponent from './ncList.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let ncList = angular.module('ncList', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'infodrilldownform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nclist', {
                url: '/nclist',
                template: '<nclist></nclist>'
            });
    })
.directive('nclist', ncListComponent)
.factory('ncListService', ['$compile', ncListService.factory]);

export default ncList;