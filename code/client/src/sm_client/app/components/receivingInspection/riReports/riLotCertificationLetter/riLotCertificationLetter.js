// LINT_TAG C1D5F8C94E0E81030BCA2BE9F552B66B3182A10055D3BC5296F458ACFD7ABD5A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';

import RiLotCertificationLetterComponent from './riLotCertificationLetter.component';
import RiLotCertificationLetterService from './riLotCertificationLetter.svc';
import RiLotCertificationLetterDomain from './riLotCertificationLetter.domain';

import messageDialogboxService from '../../../../components/messageDialogBox/messageDialogBox';

let riLotCertificationLetter = angular.module('app.rilotcertificationletter', [
    'ui.router', 'ngSanitize', 'app.common', messageDialogboxService.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rilotcertificationletter', {
                "abstract": false,
                "url":      '/rilotcertificationletter',
                "template": '<rilotcertificationletter></rilotcertificationletter>'
            });
    })
    .directive('rilotcertificationletter', RiLotCertificationLetterComponent)
    .factory('riLotCertificationLetterService', RiLotCertificationLetterService.factory)
    .factory('riLotCertificationLetterDomain', RiLotCertificationLetterDomain.factory);

export default riLotCertificationLetter;