// LINT_TAG 89DEFB67E4900FB53C050057A73F538810691C0D02307FF2067F6C00534FC841
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';

import caReportsToNcRelationComponent from './caReportsToNcRelation.component';
import CaReportsToNcRelationService from './caReportsToNcRelation.svc';
import LocationFindForm from '../../../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';

let caReportsToNcRelation = angular.module('careportstoncrelation', [
    'ui.router',
    'ui.bootstrap',
    LocationFindForm.name, partNumberFindForm.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.careports.careportstoncrelation', {
        "url":      '/careportstoncrelation',
        "template": '<careportstoncrelation></careportstoncrelation>'
    });
})
    .directive('careportstoncrelation', caReportsToNcRelationComponent)
    .factory('CaReportsToNcRelationService', CaReportsToNcRelationService.factory);

export default caReportsToNcRelation;