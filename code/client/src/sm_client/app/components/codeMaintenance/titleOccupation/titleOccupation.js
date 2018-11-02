// LINT_TAG CBB2873307D632C5622B0C535754F960798593C7A73C3191066CA7CEB74427BF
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
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let titleOccupation = angular.module('app.codemaintenance.titleoccupation', [
    'ui.router',
    'ui.bootstrap',
    titleOccupationQuery.name,
    titleOccupationList.name,
    titleOccupationDetails.name,
    messageDialogBox.name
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
