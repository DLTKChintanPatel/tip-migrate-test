// LINT_TAG 8026EB88F7D84A1B21E8EEBD36FFE9398554C8BEB9229660B4C92A41B6AD289B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
            .state('app.documentmanagement.dmprocess.dmevaluation.dmassociatedcustomers', {
                url: '/dmassociatedcustomers',
                template: '<dmassociatedcustomers></dmassociatedcustomers>'
            });
    })
    .directive('dmassociatedcustomers', dmAssociatedCustomersComponent)
    .factory('dmAssociatedCustomersService', dmAssociatedCustomersService.factory);

export default dmAssociatedCustomers;
