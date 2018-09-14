// LINT_TAG D7498290D5287E85A95BB5551858C39F5766ECD781CACAC8D935F39E042AD23A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import causeCodeComponent from './causeCode.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import causeCodeService from './causeCode.svc';
import causeCodeQuery from './causeCodeQuery/causeCodeQuery';
import causeCodeList from './causeCodeList/causeCodeList';
import causeCodeFormView from './causeCodeFormView/causeCodeFormView';
import causeCodeDomain from './causeCode.domain';

import 'angular-ui-sortable';

let causeCode = angular.module('causecode', [
    'ui.router',
    'ui.bootstrap',
    causeCodeQuery.name,
    causeCodeList.name,
    causeCodeFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.causecode', {
                abstract: false,
                url: '/causecode',
                params: {
                    accessType: null,
                },
                template: '<causecode></causecode>'
            });
    })
.directive('causecode', causeCodeComponent)
.factory('causecodedomain', causeCodeDomain.factory)
.factory('causecodeservice', causeCodeService.factory)
export default causeCode;