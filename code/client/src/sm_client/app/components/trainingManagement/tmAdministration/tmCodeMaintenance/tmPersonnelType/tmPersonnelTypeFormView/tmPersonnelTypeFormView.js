// LINT_TAG 2CA705193CCD116025B53E03C639EB44AEACB1364A8CD5D7F6295FA0873AD6F3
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