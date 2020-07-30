// LINT_TAG 266370B5C4F1B09A35159E9DA0839CBAAE222F92A0C069219A85E9CD8958DAC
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