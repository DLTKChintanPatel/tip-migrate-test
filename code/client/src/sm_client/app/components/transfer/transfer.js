// LINT_TAG 460DEAA68067248D7F0BB4616E20895FC21123615AC9FAF068E157FA219AFA90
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