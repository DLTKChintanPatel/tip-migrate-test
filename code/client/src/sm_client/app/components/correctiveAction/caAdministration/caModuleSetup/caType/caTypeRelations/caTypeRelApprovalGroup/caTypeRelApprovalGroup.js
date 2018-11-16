// LINT_TAG E0FA52AE5CE6CE656F0E8D2E23FA29BAF01CA2AFFC57C2B77A66279E9E48D718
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
import reassigneeFindFormModule from '../../../../../../common/reassigneeFindForm/reassigneeFindForm';

let caTypeRelApprovalGroup = angular.module('caTypeRelApprovalGroup', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        locationFindFormModule.name,
        reassigneeFindFormModule.name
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
