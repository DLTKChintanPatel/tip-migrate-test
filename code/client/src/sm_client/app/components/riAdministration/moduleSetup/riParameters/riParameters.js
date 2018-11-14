// LINT_TAG 9053108C25C18BEB3B03B62A89BE95176429687E8BABFDD8605ED158FE912016
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riParametersComponent from './riParameters.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riParametersService from './riParameters.svc';
import riParametersDomain from './riParameters.domain';
import revisionHistory from './revisionHistory/revisionHistory';
import activation from './activation/activation';

import 'angular-ui-sortable';
let riParameters = angular.module('app.riparameters', [
    'ui.router',
    'ui.bootstrap',
    revisionHistory.name,
    activation.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters', {
                abstract: true,
                url: '/riparameters',
                template: '<riparameters></riparameters>'
            });
    })
.directive('riparameters', riParametersComponent)
.factory('riParametersDomain', riParametersDomain.factory)
.factory('riParametersService', riParametersService.factory)
export default riParameters;