// LINT_TAG C98DC744C9B49CD7B075B23ADCC4130DCCC9BF95698595B9D22DBD169AD70D4E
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