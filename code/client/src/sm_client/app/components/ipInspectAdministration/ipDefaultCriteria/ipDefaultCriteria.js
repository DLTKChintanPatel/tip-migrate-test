// LINT_TAG A14D0FB054CC2712FFA5753FB0E2ADFF4B59C6ECB53AB692FDF0CB4980EA2EE
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ipDefaultCriteriaComponent from './ipDefaultCriteria.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import ipDefaultCriteriaService from './ipDefaultCriteria.svc';
import ipDefaultCriteriaDomain from './ipDefaultCriteria.domain';
import defectLocationFindFormModule from '../../common/defectLocationFindForm/defectLocationFindForm';

import 'angular-ui-sortable';

let ipDefaultCriteria = angular.module('app.ipdefaultcriteria', [
    'ui.router',
    'ui.bootstrap',
    defectLocationFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipdefaultcriteria', {
                //abstract: true,
                url: '/ipdefaultcriteria',
                params: {
                    accessType: null,
                },
                template: '<ipdefaultcriteria></ipdefaultcriteria>'
            });
    })
    .directive('ipdefaultcriteria', ipDefaultCriteriaComponent)
    .factory('ipdefaultcriteriadomain', ipDefaultCriteriaDomain.factory)
    .factory('ipdefaultcriteriaservice', ipDefaultCriteriaService.factory);
export default ipDefaultCriteria;