// LINT_TAG 2509A282768D6FDCF37053A6615020D2AA2D6B3679AD5632820428EAD0A56198
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmPersonnelTypeListComponent from './tmPersonnelTypeList.component';
import tmPersonnelTypeListService from './tmPersonnelTypeList.svc';

let tmPersonnelTypeList = angular.module('tmPersonnelTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonneltype.tmpersonneltypelist', {
                url: '/tmpersonneltypelist',
                template: '<tmpersonneltypelist></tmpersonneltypelist>'
            });
    })
.directive('tmpersonneltypelist', tmPersonnelTypeListComponent)
.factory('tmPersonnelTypeListService', tmPersonnelTypeListService.factory);

export default tmPersonnelTypeList;