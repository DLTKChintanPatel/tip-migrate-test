// LINT_TAG DC6F641B87825C4811F110C159DEB1DBEF3E5705B628952ACEB876571EA0A94F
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