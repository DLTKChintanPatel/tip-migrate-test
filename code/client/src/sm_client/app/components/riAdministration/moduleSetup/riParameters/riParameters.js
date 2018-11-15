// LINT_TAG 163ED8FAFDF25C2AEAAA939CBF591B9360710A0CDB3F8BD76351489D9D5BC694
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