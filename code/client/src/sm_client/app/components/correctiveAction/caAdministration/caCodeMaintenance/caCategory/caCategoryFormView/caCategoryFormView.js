// LINT_TAG 5DC01205D47453354B9764B93256DCE99926BE0E717BB6ABB1A09B7039E0FA8E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caCategoryFormViewComponent from './caCategoryFormView.component';
import caCategoryFormViewService from './caCategoryFormView.svc';

let caCategoryFormView = angular.module('caCategoryFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cacategory.cacategoryformview', {
                url: '/cacategoryformview',
                params: {
                    redirectToState: null
                },
                template: '<cacategoryformview></cacategoryformview>'
            });
    })
.directive('cacategoryformview', caCategoryFormViewComponent)
.factory('caCategoryFormViewService', caCategoryFormViewService.factory);

export default caCategoryFormView;