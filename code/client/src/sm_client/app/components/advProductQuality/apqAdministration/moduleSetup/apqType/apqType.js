// LINT_TAG FBD24F80BC2DF5B9EB5BCD7EE3EC717F12DE334BE7B9E2EFFA3BA2B5F97A53B9
'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-ui-sortable';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import apqTypeService from './apqType.svc';
import apqTypeDomain from './apqType.domain';
import apqTypeComponent from './apqType.component';
import apqTypeList from './apqTypeList/apqTypeList';
// import apqTypeActivation from './apqTypeActivation/apqTypeActivation';
// import apqTypeComments from './apqTypeComments/apqTypeComments';
// import apqTypeVoidRevisionReassignment from './apqTypeVoidRevisionReassignment/apqTypeVoidRevisionReassignment';
// import apqTypeRelations from './apqTypeRelations/apqTypeRelations';
import apqTypeRelApprovalGroup from './apqTypeRelations/apqTypeRelApprovalGroup/apqTypeRelApprovalGroup';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let apqType = angular.module('app.apqType', [
    'ui.router',
    'ui.bootstrap',
    apqTypeList.name,
    // apqTypeActivation.name,
    // apqTypeComments.name,
    // apqTypeVoidRevisionReassignment.name,
    // apqTypeRelations.name,
    // apqTypeRelApprovalGroup.name,
    messageDialogBox.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype', {
                "abstract": true,
                "url":      '/apqtype',
                "template": '<apqtype></apqtype>'
            });
    })
    .directive('apqtype', apqTypeComponent)
    .factory('apqTypeDomain', apqTypeDomain.factory)
    .factory('apqTypeService', apqTypeService.factory);

export default apqType;
