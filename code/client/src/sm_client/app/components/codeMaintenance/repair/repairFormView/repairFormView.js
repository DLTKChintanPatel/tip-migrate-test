// LINT_TAG DBFE1697BF40E3F7B59C009D47164019E9B19C43AD0D55C8B23998EEC037641E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import repairFormViewComponent from './repairFormView.component';
import repairFormViewService from './repairFormView.svc';

let repairFormView = angular.module('repairFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.repair.repairformview', {
                url: '/repairformview',
                template: '<repairformview></repairformview>'
            });
    })
.directive('repairformview', repairFormViewComponent)
.factory('repairFormViewService', repairFormViewService.factory);

export default repairFormView;
