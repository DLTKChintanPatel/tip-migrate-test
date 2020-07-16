// LINT_TAG B07B2F9100F36F749A87CFBCA4B807975B3FD08D0DDC3B7AAFB328CACAEFEE41
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chListingComponent from './chListing.component';
import chListingService from './chListing.svc';

import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

let chlisting = angular.module( 'chlisting', [
    'ui.router',
    'ui.bootstrap',
    loginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chreports.chlisting', {
                //"abstract": true,
                "url":      '/chlisting',
                "template": '<chlisting></chlisting>'
            } );
    } )
    .directive( 'chlisting', chListingComponent )
    .factory( 'chListingService', chListingService.factory );

export default chlisting;