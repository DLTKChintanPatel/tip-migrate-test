// LINT_TAG FF32F4E4AF830C0E97E8013DC5E9ABF493125B9BD8B1A54C36FAB686E37B0DD2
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