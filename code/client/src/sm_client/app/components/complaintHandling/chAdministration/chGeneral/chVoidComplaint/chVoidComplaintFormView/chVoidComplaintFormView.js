// LINT_TAG 6282F3C1DAE6F948743DD9543128915FE02127D6F33F1791592B714B69788654
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chVoidComplaintFormViewComponent from './chVoidComplaintFormView.component';
import chVoidComplaintFormViewService from './chVoidComplaintFormView.svc';

let chVoidComplaintFormView = angular.module('chVoidComplaintFormView', [
        'ui.router', 'dx', 'ngSanitize', 'app.common'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chvoidcomplaint.chvoidcomplaintformview', {
                url: '/chvoidcomplaintformview',
                template: '<chvoidcomplaintformview></chvoidcomplaintformview>'
            });
    })
    .directive('chvoidcomplaintformview', chVoidComplaintFormViewComponent)
    .factory('chVoidComplaintFormViewService', chVoidComplaintFormViewService.factory);

export default chVoidComplaintFormView;
