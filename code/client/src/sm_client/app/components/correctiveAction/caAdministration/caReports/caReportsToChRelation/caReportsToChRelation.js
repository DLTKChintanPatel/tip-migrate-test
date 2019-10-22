// LINT_TAG 96DE59046C23915D8975FAF55F14CC10EB75ACE6DD15F7B53E4EA92C0ADF035A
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