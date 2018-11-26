// LINT_TAG A0BE14C5BC291B0E1DB5D0128F8176D5F54B8D1DEB3B436D83FA867AD1E01C8A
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