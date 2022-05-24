// LINT_TAG B72A5807432BF3FF0BFDB47F08FE78921A39EA8FF73F96C4C4024F07840B9E20
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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