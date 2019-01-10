// LINT_TAG 489E493587635E055F6DB8AB11BB410D225A20180F69B9F76D1697439331B7DB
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