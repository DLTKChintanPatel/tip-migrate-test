// LINT_TAG 20FC83E2313C897AD817A52F6902CC53ACA6013183E1B8157D80D69EB4B17C1B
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