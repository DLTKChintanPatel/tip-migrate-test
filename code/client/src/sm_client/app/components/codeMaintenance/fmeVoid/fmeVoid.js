// LINT_TAG 137823237A8EEF1B074C4D1DD2348EDC098103985F92DF221AE22BDA5CD59FCF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import FMEVoidComponent from './fmeVoid.component.js';
import FMEVoidDomain from './fmeVoid.domain';
import FMEVoidService from './fmeVoid.svc.js';
import fmeVoidQuery from './fmeVoidQuery/fmeVoidQuery';
import fmeVoidList from './fmeVoidList/fmeVoidList';
import fmeVoidForm from './fmeVoidForm/fmeVoidForm';

let fmeVoid = angular.module( 'app.fmevoid', [
    'ui.router',
    'ui.bootstrap',
    fmeVoidQuery.name,
    fmeVoidList.name,
    fmeVoidForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.fmevoid', {
                "abstract": true,
                "url":      '/fmevoid',
                "template": '<fmevoid></fmevoid>'
            } );
    } )
    .directive( 'fmevoid', FMEVoidComponent )
    .factory( 'fmevoiddomain', FMEVoidDomain.factory )
    .factory( 'fmevoidservice', FMEVoidService.factory );
export default fmeVoid;