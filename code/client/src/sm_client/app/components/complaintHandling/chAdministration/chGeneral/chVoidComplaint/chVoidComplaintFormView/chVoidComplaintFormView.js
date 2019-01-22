// LINT_TAG 9D733E80CF3F9E64E8F7225627F5BC957B3850A7CEDD4F84314E73CE51320EBC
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
