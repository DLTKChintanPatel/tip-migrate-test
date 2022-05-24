'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import caTypeListComponent from './caTypeList.component';
import caTypeListService from './caTypeList.svc';

let caTypeList = angular.module('caTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.catypelist', {
                url: '/catypelist',
                template: '<catypelist></catypelist>'
            });
    })
.directive('catypelist', caTypeListComponent)
.factory('caTypeListService', caTypeListService.factory);

export default caTypeList;