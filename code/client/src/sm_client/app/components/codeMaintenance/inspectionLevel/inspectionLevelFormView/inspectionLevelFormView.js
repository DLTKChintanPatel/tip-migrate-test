// LINT_TAG 6F9C8A53B83802A33FF73CB970CA2432D9A47B4E8666116B6A0381988F75367D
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