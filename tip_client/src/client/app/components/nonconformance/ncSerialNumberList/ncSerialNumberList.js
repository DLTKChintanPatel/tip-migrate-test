'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncSerialNumberListComponent from './ncSerialNumberList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let ncSerialNumberListModule = angular.module('ncSerialNumberList', [
        'ui.router', 'ui.bootstrap'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncserialnumberlist', {
                url: '/ncserialnumberlist',
                template: '<ncserialnumberlist></ncserialnumberlist>',
                params: {
                    /*This parameter is used to pass the current state of the ncCreate controller.
                    The original intent was to save the current state of ncCreate screen across multiple screens within the create workflow. */
                    ncCreateObj: null,
                    serialNumbers: null,
                    ncStatus: null
                }
            });
    })
    .directive('ncserialnumberlist', ncSerialNumberListComponent);

export default ncSerialNumberListModule;
