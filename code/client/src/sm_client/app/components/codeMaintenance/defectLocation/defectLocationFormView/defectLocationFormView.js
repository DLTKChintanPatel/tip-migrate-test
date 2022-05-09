// LINT_TAG 399DA0C194D6E4149F3F395C08A0A469E3DE402E88F56C178642448F6DBC8971
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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