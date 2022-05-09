'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import tmPersonnelClassQueryComponent from './tmPersonnelClassQuery.component';
import tmPersonnelClassQueryService from './tmPersonnelClassQuery.svc';

let tmPersonnelClassQuery = angular.module('tmPersonnelClassQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmpersonnelclass.tmpersonnelclassquery', {
                url: '/tmpersonnelclassquery',
                template: '<tmpersonnelclassquery></tmpersonnelclassquery>'
            });
    })
.directive('tmpersonnelclassquery', tmPersonnelClassQueryComponent)
.factory('tmPersonnelClassQueryService', tmPersonnelClassQueryService.factory);

export default tmPersonnelClassQuery;