// LINT_TAG 582A6175BC09AA7CA771925AE8732BEC4C709FCF71CBB2C7F815E76361CD7B20
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import IpLotCertificationLetterComponent from './ipLotCertificationLetter.component';
import IpLotCertificationLetterService from './ipLotCertificationLetter.svc';
import IpLotCertificationLetterDomain from './ipLotCertificationLetter.domain';
import messageDialogboxService from '../../../../components/messageDialogBox/messageDialogBox';

let ipLotCertificationLetter = angular.module('app.iplotcertificationletter', [
    'ui.router', 'ngSanitize', 'app.common', messageDialogboxService.name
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