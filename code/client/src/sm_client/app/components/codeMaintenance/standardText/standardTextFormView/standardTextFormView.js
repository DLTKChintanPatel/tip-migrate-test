// LINT_TAG C649C77C34B2EF087C1DF8D63DD0A1903CE29495F89EDBA279BA03B191A59B13
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import standardTextFormViewComponent from './standardTextFormView.component';
import standardTextFormViewService from './standardTextFormView.svc';

let standardTextFormView = angular.module('standardTextFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standardtext.standardtextformview', {
                url: '/standardtextformview',
                template: '<standardtextformview></standardtextformview>'
            });
    })
.directive('standardtextformview', standardTextFormViewComponent)
.factory('standardTextFormViewService', standardTextFormViewService.factory);

export default standardTextFormView;