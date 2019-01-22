// LINT_TAG 6AEDFF65EA3675A6B643EB4959B582765B6E5FD59656B7A5FC666EDDE7DB0DC2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chVoidComplaintQueryComponent from './chVoidComplaintQuery.component';
import chVoidComplaintQueryService from './chVoidComplaintQuery.svc';
import partNumberFindForm from '../../../../../common/partNumberFindForm/partNumberFindForm';
import customerFindForm from '../../../../../common/customerFindForm/customerFindForm';

let chVoidComplaintQuery = angular.module('chVoidComplaintQuery', [
        'ui.router', 'dx', 'ngSanitize', 'app.common',
        partNumberFindForm.name,
        customerFindForm.name,
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chvoidcomplaint.chvoidcomplaintquery', {
                url: '/chvoidcomplaintquery',
                template: '<chvoidcomplaintquery></chvoidcomplaintquery>'
            });
    })
    .directive('chvoidcomplaintquery', chVoidComplaintQueryComponent)
    .factory('chVoidComplaintQueryService', chVoidComplaintQueryService.factory);

export default chVoidComplaintQuery;
