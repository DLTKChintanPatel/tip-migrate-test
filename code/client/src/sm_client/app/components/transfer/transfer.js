// LINT_TAG 7160693B1F7EEBC337CF458FEFC2D775D52C9CFDBFC9EA450E87B89AC6783752
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import transferComponent from './transfer.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import TransferService from './transfer.svc';
import infoDrilldownForm from '../common/infoDrilldownForm/infoDrilldownForm';
import domain from './transfer.domain';

let transferModule = angular.module('transfer', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap', 'infodrilldownform', 'attachmentBar'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.transfer', {
                "url":      '/transfer',
                "template": '<transfer></transfer>',
                "params":   {
                    "ncsn": null,
                },
            });
    })
    .directive('transfer', transferComponent)
    .factory('TransferService', TransferService.factory)
    .factory('domain', domain.factory);

export default transferModule;