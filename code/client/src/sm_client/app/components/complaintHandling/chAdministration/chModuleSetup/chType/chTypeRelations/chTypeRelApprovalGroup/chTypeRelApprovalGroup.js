// LINT_TAG 9902219B8A62C85E63C00AC48FA2EFE34152B1A8A88369D653CD6901E284AFE8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chTypeRelApprovalGroupComponent from './chTypeRelApprovalGroup.component';
import chTypeRelApprovalGroupService from './chTypeRelApprovalGroup.svc';
import reassigneeFindForm from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let chTypeRelApprovalGroup = angular.module('chTypeRelApprovalGroup', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        reassigneeFindForm.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chtyperelations.chtyperelapprovalgroup', {
                url: '/chtyperelapprovalgroup',
                template: '<chtyperelapprovalgroup></chtyperelapprovalgroup>'
            });
    })
    .directive('chtyperelapprovalgroup', chTypeRelApprovalGroupComponent)
    .factory('chTypeRelApprovalGroupService', chTypeRelApprovalGroupService.factory);

export default chTypeRelApprovalGroup;
