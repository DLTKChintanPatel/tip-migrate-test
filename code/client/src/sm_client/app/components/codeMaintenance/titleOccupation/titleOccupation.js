// LINT_TAG 216508D3DE8A6251EA0139AF74D860434183253715BF77A757B9A773409EC427
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import titleOccupationComponent from './titleOccupation.component';
import titleOccupationDomain from './titleOccupation.domain';
import titleOccupationService from './titleOccupation.svc';
import 'angular-sanitize';
import 'angular-ui-sortable';
import titleOccupationQuery from './titleOccupationQuery/titleOccupationQuery';
import titleOccupationList from './titleOccupationList/titleOccupationList';
import titleOccupationDetails from './titleOccupationDetails/titleOccupationDetails';

let titleOccupation = angular.module('app.codemaintenance.titleoccupation', [
    'ui.router',
    'ui.bootstrap',
    titleOccupationQuery.name,
    titleOccupationList.name,
    titleOccupationDetails.name
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.titleoccupation', {
            url: '/titleoccupation',
            abstract: true,
            template: '<titleoccupation></titleoccupation>'
        });
})
.directive('titleoccupation', titleOccupationComponent)
.factory('titleOccupationService', titleOccupationService.factory)
.factory('titleOccupationDomain', titleOccupationDomain.factory);

export default titleOccupation;
