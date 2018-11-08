// LINT_TAG A5400AC3066DF7A914E27B8581716C05ED7BA61925F2E466377486B76F5FD475
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeRelApprovalGroupComponent from './caTypeRelApprovalGroup.component';
import caTypeRelApprovalGroupService from './caTypeRelApprovalGroup.svc';

let caTypeRelApprovalGroup = angular.module('caTypeRelApprovalGroup', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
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