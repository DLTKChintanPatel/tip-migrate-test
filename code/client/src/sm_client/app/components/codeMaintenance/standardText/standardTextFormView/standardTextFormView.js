// LINT_TAG 41CE3C0106DF33D9719DCB3C8C7D8FC9F3B63134650DE3B31D05331233613001
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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