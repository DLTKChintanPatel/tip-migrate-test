// LINT_TAG 2156675D57AE2F47E3C8D7F6405FFA40B26560403C09209E6B59F785AE9A8963
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chLetterComponent from './chLetter.component';
import chLetterService from './chLetter.svc';

import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

let chletter = angular.module( 'chletter', [
    'ui.router',
    'ui.bootstrap',
    loginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chreports.chletter', {
                //"abstract": true,
                "url":      '/chletter',
                "template": '<chletter></chletter>'
            } );
    } )
    .directive( 'chletter', chLetterComponent )
    .factory( 'chLetterService', chLetterService.factory );

export default chletter;