// LINT_TAG C558C424A97AF5751B3902C18F77E8A09410DDB49B43744B629C1EC9FBA590AC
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
