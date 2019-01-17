// LINT_TAG 676E617D934D12BCDC38FC6048E0DAC981C86B765EC9FF3FC3A3EA59E7D49A99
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