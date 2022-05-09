// LINT_TAG 9F4B4C380CEF4BC6B26A58393A3089624FC1E223EF7224EEC627545418B3D491
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskTypeRelApprovalGroupComponent from './rskTypeRelApprovalGroup.component';
import rskTypeRelApprovalGroupService from './rskTypeRelApprovalGroup.svc';
import locationFindFormModule from '../../../../../../common/locationFindForm/locationFindForm';
import reassigneeFindFormModule from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let rskTypeRelApprovalGroup = angular.module('rskTypeRelApprovalGroup', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        locationFindFormModule.name,
        reassigneeFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktyperelapprovalgroup', {
                url: '/rsktyperelapprovalgroup',
                template: '<rsktyperelapprovalgroup></rsktyperelapprovalgroup>'
            });
    })
    .directive('rsktyperelapprovalgroup', rskTypeRelApprovalGroupComponent)
    .factory('rskTypeRelApprovalGroupService', rskTypeRelApprovalGroupService.factory);

export default rskTypeRelApprovalGroup;
