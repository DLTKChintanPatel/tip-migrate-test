// LINT_TAG 54976727C3D24125537568FDE2BB9EDEA6FBB18AB5F229E315B3B489E1752548
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmPersonnelTypeFormViewComponent from './tmPersonnelTypeFormView.component';
import tmPersonnelTypeFormViewService from './tmPersonnelTypeFormView.svc';

let tmPersonnelTypeFormView = angular.module('tmPersonnelTypeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonneltype.tmpersonneltypeformview', {
                url: '/tmpersonneltypeformview',
                template: '<tmpersonneltypeformview></tmpersonneltypeformview>'
            });
    })
.directive('tmpersonneltypeformview', tmPersonnelTypeFormViewComponent)
.factory('tmPersonnelTypeFormViewService', tmPersonnelTypeFormViewService.factory);

export default tmPersonnelTypeFormView;