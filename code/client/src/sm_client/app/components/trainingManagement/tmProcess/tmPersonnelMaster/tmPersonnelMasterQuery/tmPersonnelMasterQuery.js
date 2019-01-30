// LINT_TAG 772154F8BC3B3F9C99C19B78F0194C62ADC0AE4A8818EC8DD98EDE39758F04A1
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmPersonnelMasterQueryComponent from './tmPersonnelMasterQuery.component';
import tmPersonnelMasterQueryService from './tmPersonnelMasterQuery.svc';

let tmPersonnelMasterQuery = angular.module('tmPersonnelMasterQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterquery', {
                url: '/tmpersonnelmasterquery',
                template: '<tmpersonnelmasterquery></tmpersonnelmasterquery>'
            });
    })
.directive('tmpersonnelmasterquery', tmPersonnelMasterQueryComponent)
.factory('tmPersonnelMasterQueryService', tmPersonnelMasterQueryService.factory);

export default tmPersonnelMasterQuery;
