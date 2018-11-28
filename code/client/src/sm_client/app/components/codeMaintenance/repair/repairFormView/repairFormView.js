// LINT_TAG BC84B537131B8499C220C7637B5F6D47D7CD87FEE6BF1C3FAA2224B0F002FB50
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
