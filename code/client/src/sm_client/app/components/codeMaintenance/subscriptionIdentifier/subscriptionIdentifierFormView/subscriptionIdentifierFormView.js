// LINT_TAG 980B504DE85263E5D8F39B91CC667041E75597FC1272888A21C723D86FB14B43
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import subscriptionIdentifierFormViewComponent from './subscriptionIdentifierFormView.component';
import subscriptionIdentifierFormViewService from './subscriptionIdentifierFormView.svc';

let subscriptionIdentifierFormView = angular.module('subscriptionIdentifierFormView', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.subscriptionidentifier.subscriptionidentifierformview', {
                url: '/subscriptionidentifierformview',
                template: '<subscriptionidentifierformview></subscriptionidentifierformview>'
            });
    })
    .directive('subscriptionidentifierformview', subscriptionIdentifierFormViewComponent)
    .factory('subscriptionIdentifierFormViewService', subscriptionIdentifierFormViewService.factory);

export default subscriptionIdentifierFormView;
