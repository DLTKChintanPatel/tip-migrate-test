// LINT_TAG 1644DCC878F5EE114307E18B99F126D53D06C3B135F0D769B3C4CFEDC8EE0165
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitIntegrationComponent from './businessUnitIntegration.component';
import businessUnitIntegrationService from './businessUnitIntegration.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';
import businessUnitModuleIntegration from './businessUnitModuleIntegration/businessUnitModuleIntegration';
import businessUnitEmailIntegration from './businessUnitEmailIntegration/businessUnitEmailIntegration';

let businessUnitIntegration = angular.module('businessUnitIntegration', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable', 'loginidfindform', 'skilllevelfindform',
    businessUnitModuleIntegration.name,
    businessUnitEmailIntegration.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitintegration', {
                "url":      '/businessunitintegration',
                "abstract": false,
                "template": '<businessunitintegration></businessunitintegration>'
            });
    })
    .directive('businessunitintegration', businessUnitIntegrationComponent)
    .factory('businessUnitIntegrationService', businessUnitIntegrationService.factory);

export default businessUnitIntegration;
