// LINT_TAG 82E7CE9CD1D83B393A5220DCB3C78616DE140724F6B321A98B4EC20623F669F4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import offlineIpInspectComponent from './offlineIpInspect.component';
import offlineIpInspectService from './offlineIpInspect.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';

let offlineIpInspect = angular.module('offlineIpInspect', [
    'ui.router', 'ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider, )=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspect.offlineipinspect', {
                "url":   '/offlineipinspect',
                "views": {
                    '@app': {

                        "template": '<offlineipinspect></offlineipinspect>'

                    },
                }
            });
    })

    .directive('offlineipinspect', offlineIpInspectComponent)
    .factory('offlineIpInspectService', offlineIpInspectService.factory);

export default offlineIpInspect;