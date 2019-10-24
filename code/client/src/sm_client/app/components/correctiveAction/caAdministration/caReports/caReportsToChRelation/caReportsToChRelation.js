// LINT_TAG 31639C651C2020B6F322049725EEFBBE964327B7A108BAF0BB2609B2078712AD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';

import caReportsToChRelationComponent from './caReportsToChRelation.component';
import CaReportsToChRelationService from './caReportsToChRelation.svc';
import LocationFindForm from '../../../../common/locationFindForm/locationFindForm';

let caReportsToChRelation = angular.module('careportstochrelation', [
    'ui.router',
    'ui.bootstrap',
    LocationFindForm.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.careports.careportstochrelation', {
        "url":      '/careportstochrelation',
        "template": '<careportstochrelation></careportstochrelation>'
    });
})
    .directive('careportstochrelation', caReportsToChRelationComponent)
    .factory('CaReportsToChRelationService', CaReportsToChRelationService.factory);

export default caReportsToChRelation;