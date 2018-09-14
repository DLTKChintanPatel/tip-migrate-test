// LINT_TAG 9D42D003A77EF45BED8DF0C7B70B9C06B0BB6A7E391BFB92D5A093EB663DE78B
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