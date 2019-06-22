// LINT_TAG DB9C55E5A1F44A2FF73C2A544548BABDA4201D354BA69D37E8C9492F6B3E2BBF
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
