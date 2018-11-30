// LINT_TAG C38605BA8D567513461EF19CD8ED5CBF75672E78081D0B1D339B8D246F6EFC98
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
import codeUsage from './codeUsage/codeUsage';
import criteria from './criteria/criteria';
import skipLot from './skipLot/skipLot';
import validation from './validation/validation';
import sampling from './sampling/sampling';
import defaultTab from './default/default';
import comments from './comments/comments';
import reportSetup from './reportSetup/reportSetup';
import uiConfiguration from './uiConfiguration/uiConfiguration';

import 'angular-ui-sortable';
let riParameters = angular.module('app.riparameters', [
    'ui.router',
    'ui.bootstrap',
    revisionHistory.name,
    activation.name,
    integration.name,
    codeUsage.name,
    criteria.name,
    skipLot.name,
    validation.name,
    sampling.name,
    defaultTab.name,
    comments.name,
    reportSetup.name,
    uiConfiguration.name,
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