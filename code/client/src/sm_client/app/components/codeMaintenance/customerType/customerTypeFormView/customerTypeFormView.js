// LINT_TAG AD27DAC76B24BE483F2E9CB8E2BF2B7D2A9426C3DC8FC2DA0ADAAEBC77B4A2FE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import customerTypeFormViewComponent from './customerTypeFormView.component';
import customerTypeFormViewService from './customerTypeFormView.svc';

let customerTypeFormView = angular.module('customerTypeFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.customertype.customertypeformview', {
                url: '/customertypeformview',
                template: '<customertypeformview></customertypeformview>'
            });
    })
.directive('customertypeformview', customerTypeFormViewComponent)
.factory('customerTypeFormViewService', customerTypeFormViewService.factory);

export default customerTypeFormView;