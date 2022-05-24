// LINT_TAG BF11F375B96F188F0BD62EFE032D3C7AA797D0B478B27F500CF10AA053A47ADD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import actionFormViewComponent from './actionFormView.component';
import actionFormViewService from './actionFormView.svc';

let actionFormView = angular.module('actionFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.action.actionformview', {
                url: '/actionformview',
                template: '<actionformview></actionformview>'
            });
    })
.directive('actionformview', actionFormViewComponent)
.factory('actionFormViewService', actionFormViewService.factory);

export default actionFormView;
