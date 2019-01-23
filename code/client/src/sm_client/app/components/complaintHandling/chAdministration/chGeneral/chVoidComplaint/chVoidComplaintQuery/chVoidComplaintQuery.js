// LINT_TAG 52CCD66C1B5DA6372CBB4E9A15466E4AA681537DDDA000D69494F40406ED9A38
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
import sourceCodeFindForm from '../../../../../common/sourceCodeFindForm/sourceCodeFindForm';
import complaintFindForm from '../../../../../common/complaintFindForm/complaintFindForm';

let chVoidComplaintQuery = angular.module('chVoidComplaintQuery', [
        'ui.router', 'dx', 'ngSanitize', 'app.common',
        partNumberFindForm.name,
        customerFindForm.name,
        sourceCodeFindForm.name,
        complaintFindForm.name,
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
