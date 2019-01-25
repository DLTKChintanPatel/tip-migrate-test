// LINT_TAG 3A909D41B7D3A79837BD673377C9FA00161B8D7AB7D256321C4F4AEF34D729A1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import chLetterTypeComponent from './chLetterType.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chLetterTypeList from './chLetterTypeList/chLetterTypeList';
import chLetterTypeGeneral from './chLetterTypeGeneral/chLetterTypeGeneral';
import chLetterTypeClosing from './chLetterTypeClosing/chLetterTypeClosing';
import chLetterTypeIntroduction from './chLetterTypeIntroduction/chLetterTypeIntroduction';
import chLetterTypeService from './chLetterType.svc';
import chLetterTypeDomain from './chLetterType.domain';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox'

import 'angular-ui-sortable';
let chLetterType = angular.module('app.chlettertype', [
    'ui.router',
    'ui.bootstrap',
    chLetterTypeList.name,
    chLetterTypeGeneral.name,
    chLetterTypeClosing.name,
    chLetterTypeIntroduction.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chlettertype', {
                abstract: true,
                url: '/chlettertype',
                template: '<chlettertype></chlettertype>'
            });
    })
.directive('chlettertype', chLetterTypeComponent)
.factory('chLetterTypeDomain', chLetterTypeDomain.factory)
.factory('chLetterTypeService', chLetterTypeService.factory)
export default chLetterType;