// LINT_TAG 79B52EF24142E61B5A0937788253D16BE1C88B4730ADAD1B9B6707BDD4AF2DAD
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
