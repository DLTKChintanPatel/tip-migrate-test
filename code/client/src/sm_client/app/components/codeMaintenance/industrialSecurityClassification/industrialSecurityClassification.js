// LINT_TAG CD5907E443B3924F4BB75A4EFD5CDAFCD4731B026D54EC34B7228E82A5C95BC7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import industrialSecurityClassificationComponent from './industrialSecurityClassification.component';
import 'angular-sanitize';
import industrialSecurityClassificationService from './industrialSecurityClassification.svc';
import industrialSecurityClassificationQuery from './industrialSecurityClassificationQuery/industrialSecurityClassificationQuery';
import industrialSecurityClassificationList from './industrialSecurityClassificationList/industrialSecurityClassificationList';
import industrialSecurityClassificationFormView from './industrialSecurityClassificationFormView/industrialSecurityClassificationFormView';
import industrialSecurityClassificationDomain from './industrialSecurityClassification.domain';
import 'angular-ui-sortable';

let industrialSecurityClassification = angular.module('industrialsecurityclassification', [
    'ui.router',
    'ui.bootstrap',
    industrialSecurityClassificationQuery.name,
    industrialSecurityClassificationList.name,
    industrialSecurityClassificationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.industrialsecurityclassification', {
                abstract: false,
                url: '/industrialsecurityclassification',
                params: {
                    accessType: null,
                },
                template: '<industrialsecurityclassification></industrialsecurityclassification>'
            });
    })
.directive('industrialsecurityclassification', industrialSecurityClassificationComponent)
.factory('industrialsecurityclassificationdomain', industrialSecurityClassificationDomain.factory)
.factory('industrialsecurityclassificationservice', industrialSecurityClassificationService.factory);
export default industrialSecurityClassification;