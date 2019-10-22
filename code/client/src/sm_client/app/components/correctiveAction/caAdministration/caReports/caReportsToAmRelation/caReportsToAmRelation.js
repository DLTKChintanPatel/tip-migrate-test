// LINT_TAG AFF2F4CC0B0876A7D470DD93C597ACB530C25E7D1EC31F541D238CB757FE22FD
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