// LINT_TAG 7B1FF06A1F175424C70215566EA28B6C6A7C6407DE16692C2F4F23E5297A1C4A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import defectLocationFormViewComponent from './defectLocationFormView.component';
import defectLocationFormViewService from './defectLocationFormView.svc';

let defectLocationFormView = angular.module('defectLocationFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.defectlocation.defectlocationformview', {
                url: '/defectlocationformview',
                template: '<defectlocationformview></binlocationformview>'
            });
    })
.directive('defectlocationformview', defectLocationFormViewComponent)
.factory('defectLocationFormViewService', defectLocationFormViewService.factory);

export default defectLocationFormView;