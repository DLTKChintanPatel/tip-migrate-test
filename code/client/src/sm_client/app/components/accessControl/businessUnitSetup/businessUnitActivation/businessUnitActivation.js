// LINT_TAG 910AF12E3F23EA4C53A07E51531105742DE086D06948DA7EF85E156B2987774F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitActivationComponent from './businessUnitActivation.component';
import businessUnitActivationService from './businessUnitActivation.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import TreeList from '../../../treeList/treeList';
import reassigneeFIndForm from '../../../common/reassigneeFindForm/reassigneeFindForm';

let businessUnitActivation = angular.module('businessUnitActivation', [
        'ui.router',
        'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable','treeList','reassigneefindform'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitactivation', {
                url: '/businessunitactivation',
                abstract: false,
                template: '<businessunitactivation></businessunitactivation>'
            });
    })
    .directive('businessunitactivation', businessUnitActivationComponent)
    .factory('businessUnitActivationService', businessUnitActivationService.factory);

export default businessUnitActivation;