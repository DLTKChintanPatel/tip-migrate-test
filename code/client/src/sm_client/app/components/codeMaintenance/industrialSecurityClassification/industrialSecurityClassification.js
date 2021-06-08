// LINT_TAG 96648E1333910E8FE880242B20330E583DB54601BC3474112119370C22023846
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
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let industrialSecurityClassification = angular.module('industrialsecurityclassification', [
    'ui.router',
    'ui.bootstrap',
    industrialSecurityClassificationQuery.name,
    industrialSecurityClassificationList.name,
    industrialSecurityClassificationFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.industrialsecurityclassification', {
                "abstract": false,
                "url":      '/industrialsecurityclassification',
                "params":   {
                    "accessType": null,
                },
                "template": '<industrialsecurityclassification></industrialsecurityclassification>'
            });
    })
    .directive('industrialsecurityclassification', industrialSecurityClassificationComponent)
    .factory('industrialsecurityclassificationdomain', industrialSecurityClassificationDomain.factory)
    .factory('industrialsecurityclassificationservice', industrialSecurityClassificationService.factory);
export default industrialSecurityClassification;