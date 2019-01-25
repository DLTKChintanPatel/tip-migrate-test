// LINT_TAG A2DCEBB033F6849570E7D4063937B449DA138AE3C15AD638713C89A049E9BA7D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
