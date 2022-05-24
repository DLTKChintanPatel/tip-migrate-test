// LINT_TAG 38CADE6D66FFE41CE42B481A5C95514C7D2CAAE310DC170C798AB9AB1CCE9D93
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import gtTypeActivationComponent from './gtTypeActivation.component';
import gtTypeActivationService from './gtTypeActivation.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let gtTypeActivationModule = angular.module('gttypeactivation', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gttype.gttypeactivation', {
                "url": '/gttypeactivation',
                "template": '<gttypeactivation></gttypeactivation>'
            });
    })
    .directive('gttypeactivation', gtTypeActivationComponent)
    .factory('gtTypeActivationService', gtTypeActivationService.factory);

export default gtTypeActivationModule;
