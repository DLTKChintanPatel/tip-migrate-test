// LINT_TAG 53698011A909DF8F4600A31D0B1AF95DAFD3306186F906B31DAF23A321F09100
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import gtMasterToolStatusComponent from './gtMasterToolStatus.component';
import gtMasterToolStatusService from './gtMasterToolStatus.svc';

let gtMasterToolStatus = angular.module('gtMasterToolStatus', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtmaster.gtmastertoolstatus', {
                url: '/gtmastertoolstatus',
                template: '<gtmastertoolstatus></gtmastertoolstatus>'
            });
    })
.directive('gtmastertoolstatus', gtMasterToolStatusComponent)
.factory('gtmastertoolstatusService', gtMasterToolStatusService.factory);

export default gtMasterToolStatus;
