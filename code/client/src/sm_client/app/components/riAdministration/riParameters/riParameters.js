// LINT_TAG 352574D7746BF13037488DB6641EBE0B11F06B3A7176654C224F132ED495C55C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riParametersComponent from './riParameters.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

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
    messageDialogBox.name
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