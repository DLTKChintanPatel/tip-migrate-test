// LINT_TAG FE08C6ED6E42BB8FA680767598359A0D6EDB6663876949A818E7BBDA2B2F5685
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
