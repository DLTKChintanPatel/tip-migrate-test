// LINT_TAG 4C3E605B5C6B84B2D46E899E65855090795B77F2E9E4EEE5FC7B151FBFA868A6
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