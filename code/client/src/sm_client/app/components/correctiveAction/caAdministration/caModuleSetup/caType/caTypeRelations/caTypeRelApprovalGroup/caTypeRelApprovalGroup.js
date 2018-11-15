// LINT_TAG 5C5B4D1EFEF085404F95089E99A12F45B207F5B755EC73F22BD567BB0D2685C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeRelApprovalGroupComponent from './caTypeRelApprovalGroup.component';
import caTypeRelApprovalGroupService from './caTypeRelApprovalGroup.svc';
import locationFindFormModule from '../../../../../../common/locationFindForm/locationFindForm';

let caTypeRelApprovalGroup = angular.module('caTypeRelApprovalGroup', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        locationFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catyperelations.catyperelapprovalgroup', {
                url: '/catyperelapprovalgroup',
                template: '<catyperelapprovalgroup></catyperelapprovalgroup>'
            });
    })
    .directive('catyperelapprovalgroup', caTypeRelApprovalGroupComponent)
    .factory('caTypeRelApprovalGroupService', caTypeRelApprovalGroupService.factory);

export default caTypeRelApprovalGroup;
