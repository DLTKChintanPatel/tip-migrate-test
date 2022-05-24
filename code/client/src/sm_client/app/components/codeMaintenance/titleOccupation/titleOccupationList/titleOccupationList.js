// LINT_TAG BE6268A676DCCD57D4E83B7D02607115AEB3B7C9C55D9EFEA9A8C99D8DD6521F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import titleOccupationListComponent from './titleOccupationList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
