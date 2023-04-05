// LINT_TAG 2846544CC96C793E207120761B5C2F837706ADD218B202FE8D4BE5A566A2710D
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
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx', 'ui.bootstrap', infoDrilldownForm.name, 'attachmentBar'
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
