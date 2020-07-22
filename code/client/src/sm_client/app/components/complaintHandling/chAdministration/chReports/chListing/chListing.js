// LINT_TAG 197E57E97664EEDB1E74D4262CECC1721C084D1425ABAE6F7F84031BFB6B8079
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chListingComponent from './chListing.component';
import chListingService from './chListing.svc';

import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import customerFindForm from '../../../../common/customerFindForm/customerFindForm';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import departmentFindForm from '../../../../common/departmentFindForm/departmentFindForm';

let chlisting = angular.module( 'chlisting', [
    'ui.router',
    'ui.bootstrap',
    partNumberFindForm.name,
    customerFindForm.name,
    loginIdFindForm.name,
    departmentFindForm.name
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