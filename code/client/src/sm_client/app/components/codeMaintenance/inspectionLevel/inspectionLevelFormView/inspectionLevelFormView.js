// LINT_TAG 4A10EEB9AD2E35215F634ADE7F72A05E6F6B4864BA320884FCD52AC1A5DD186D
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