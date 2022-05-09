// LINT_TAG 25D8F59C242B816650C86B16EBB45E63CC6024760C59C23D9E9248D1FDF55E99
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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