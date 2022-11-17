// LINT_TAG 34331CB8A634E7B3883E3C277FC7FC17FD81537C9FB630CEE26D3C592A9A8C40
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import IpLotCertificationLetterComponent from './ipLotCertificationLetter.component';
import IpLotCertificationLetterService from './ipLotCertificationLetter.svc';
import IpLotCertificationLetterDomain from './ipLotCertificationLetter.domain';
import messageDialogBoxService from '../../../../components/messageDialogBox/messageDialogBox';

let ipLotCertificationLetter = angular.module('app.iplotcertificationletter', [
    'ui.router', 'ngSanitize', 'app.common', messageDialogBoxService.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.iplotcertificationletter', {
                "abstract": false,
                "url":      '/iplotcertificationletter',
                "template": '<iplotcertificationletter></iplotcertificationletter>'
            });
    })
    .directive('iplotcertificationletter', IpLotCertificationLetterComponent)
    .factory('ipLotCertificationLetterService', IpLotCertificationLetterService.factory)
    .factory('ipLotCertificationLetterDomain', IpLotCertificationLetterDomain.factory);

export default ipLotCertificationLetter;
