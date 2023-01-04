// LINT_TAG 38CADE6D66FFE41CE42B481A5C95514C7D2CAAE310DC170C798AB9AB1CCE9D93
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dmTypeActivationComponent from './dmTypeActivation.component';
import dmTypeActivationService from './dmTypeActivation.svc';
import  openLoginIdFind from '../../../common/loginIdFindForm/loginIdFindForm';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let dmTypeActivationModule = angular.module('dmtypeactivation', [
	'ui.router', 'ui.bootstrap', openLoginIdFind.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmtype.dmtypeactivation', {
                "url": '/dmtypeactivation',
                "template": '<dmtypeactivation></dmtypeactivation>'
            });
    })
    .directive('dmtypeactivation', dmTypeActivationComponent)
    .factory('dmTypeActivationService', dmTypeActivationService.factory);

export default dmTypeActivationModule;
