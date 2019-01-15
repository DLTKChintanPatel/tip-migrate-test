// LINT_TAG 89C6A37AE2C6E8BC77959D02411D66A1E1C8B21074708C743C2D0340E557AC18
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dmAssociatedCustomersComponent from './dmAssociatedCustomers.component';
import dmAssociatedCustomersService from './dmAssociatedCustomers.svc';
import caTaskPlanTemplateFindFormModule from '../../../../common/caTaskPlanTemplateFindForm/caTaskPlanTemplateFindForm';
import customerFindFormModule from '../../../../common/customerFindForm/customerFindForm';
let dmAssociatedCustomers = angular.module('dmAssociatedCustomers', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        caTaskPlanTemplateFindFormModule.name,customerFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmevaluation.dmassociatedcustomers', {
                url: '/dmassociatedcustomers',
                template: '<dmassociatedcustomers></dmassociatedcustomers>'
            });
    })
    .directive('dmassociatedcustomers', dmAssociatedCustomersComponent)
    .factory('dmAssociatedCustomersService', dmAssociatedCustomersService.factory);

export default dmAssociatedCustomers;
