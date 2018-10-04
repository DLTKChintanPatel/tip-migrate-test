// LINT_TAG B8373AADAA3FFED0EE3388B739DD509E27429C7578354DC4C0BC76150577C385
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import titleOccupationListComponent from './titleOccupationList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import titleOccupationListService from './titleOccupationlist.svc'

let titleOccupationList = angular.module('titleoccupationlist', [
    'ui.router','dx','ngSanitize','ui.sortable'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.codemaintenance.titleoccupation.titleoccupationlist', {
            url: '/titleoccupationlist',
            template: '<titleoccupationlist></titleoccupationlist>'
        });
})
.directive('titleoccupationlist', titleOccupationListComponent)
.factory('titleOccupationListService', titleOccupationListService.factory);

export default titleOccupationList;
