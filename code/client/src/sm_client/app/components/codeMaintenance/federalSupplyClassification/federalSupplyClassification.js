// LINT_TAG 194C985A99A701B2EC5AC4E169BFC7F080BBB430FA965542F5838E8C71790366
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import federalSupplyClassificationComponent from './federalSupplyClassification.component';
import 'angular-sanitize';
import federalSupplyClassificationService from './federalSupplyClassification.svc';
import federalSupplyClassificationQuery from './federalSupplyClassificationQuery/federalSupplyClassificationQuery';
import federalSupplyClassificationList from './federalSupplyClassificationList/federalSupplyClassificationList';
import federalSupplyClassificationFormView from './federalSupplyClassificationFormView/federalSupplyClassificationFormView';
import federalSupplyClassificationDomain from './federalSupplyClassification.domain';
import 'angular-ui-sortable';

let federalSupplyClassification = angular.module('federalsupplyclassification', [
    'ui.router',
    'ui.bootstrap',
    federalSupplyClassificationQuery.name,
    federalSupplyClassificationList.name,
    federalSupplyClassificationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.federalsupplyclassification', {
                abstract: false,
                url: '/federalsupplyclassification',
                params: {
                    accessType: null,
                },
                template: '<federalsupplyclassification></federalsupplyclassification>'
            });
    })
.directive('federalsupplyclassification', federalSupplyClassificationComponent)
.factory('federalsupplyclassificationdomain', federalSupplyClassificationDomain.factory)
.factory('federalsupplyclassificationservice', federalSupplyClassificationService.factory);
export default federalSupplyClassification;