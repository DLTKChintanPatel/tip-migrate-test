// LINT_TAG E16C5A864F56FBFF490A0A7ED3E248EF35DF0F26064CEEE7A0C994211DABD582
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import inspectionLevelFormViewComponent from './inspectionLevelFormView.component';
import inspectionLevelFormViewService from './inspectionLevelFormView.svc';

let inspectionLevelFormView = angular.module('inspectionLevelFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.inspectionlevel.inspectionlevelformview', {
                url: '/inspectionlevelformview',
                template: '<inspectionlevelformview></inspectionlevelformview>'
            });
    })
.directive('inspectionlevelformview', inspectionLevelFormViewComponent)
.factory('inspectionLevelFormViewService', inspectionLevelFormViewService.factory);

export default inspectionLevelFormView;