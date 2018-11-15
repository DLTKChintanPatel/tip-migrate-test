// LINT_TAG DD2B461824626A4E0A928EA291A52A3882D0E11EE617E982C223C306C74D09EB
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
import integration from './integration/integration';

import 'angular-ui-sortable';
let riParameters = angular.module('app.riparameters', [
    'ui.router',
    'ui.bootstrap',
    revisionHistory.name,
    activation.name,
    integration.name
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