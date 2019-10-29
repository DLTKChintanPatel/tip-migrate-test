// LINT_TAG 1D1E93D6FD3EA3F49D5C02EFEC25EEAE2019B0590A26AFBDC99F1B187F0D6D2A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';

import caReportsToAmRelationComponent from './caReportsToAmRelation.component';
import CaReportsToAmRelationService from './caReportsToAmRelation.svc';
import LocationFindForm from '../../../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';

let caReportsToAmRelation = angular.module('careportstoamrelation', [
    'ui.router',
    'ui.bootstrap',
    LocationFindForm.name, partNumberFindForm.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.careports.careportstoamrelation', {
        "url":      '/careportstoamrelation',
        "template": '<careportstoamrelation></careportstoamrelation>'
    });
})
    .directive('careportstoamrelation', caReportsToAmRelationComponent)
    .factory('CaReportsToAmRelationService', CaReportsToAmRelationService.factory);

export default caReportsToAmRelation;