// LINT_TAG 3A6182CAFBBB239C5A48F13E67A301C440FB3621803D2D9C7544A265F3469C86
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