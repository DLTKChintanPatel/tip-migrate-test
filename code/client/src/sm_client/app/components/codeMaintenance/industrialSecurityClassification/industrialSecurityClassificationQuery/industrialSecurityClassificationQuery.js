// LINT_TAG 53698011A909DF8F4600A31D0B1AF95DAFD3306186F906B31DAF23A321F09100
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import industrialSecurityClassificationQueryComponent from './industrialSecurityClassificationQuery.component';
import industrialSecurityClassificationQueryService from './industrialSecurityClassificationQuery.svc';

let industrialSecurityClassificationQuery = angular.module('industrialSecurityClassificationQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.industrialsecurityclassification.industrialsecurityclassificationquery', {
                url: '/industrialsecurityclassificationquery',
                template: '<industrialsecurityclassificationquery></industrialsecurityclassificationquery>'
            });
    })
.directive('industrialsecurityclassificationquery', industrialSecurityClassificationQueryComponent)
.factory('industrialsecurityclassificationqueryService', industrialSecurityClassificationQueryService.factory);

export default industrialSecurityClassificationQuery;
