// LINT_TAG D2D9BE42FE0969BDEA5D83FE81716F945B7F88C9337121C052475D1BE69342D7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import acSecurityGroupLoginIdComponent from './acSecurityGroupLoginId.component';
import acSecurityGroupLoginIdService from './acSecurityGroupLoginId.svc';
import reassigneeFIndForm from '../../../../../common/reassigneeFindForm/reassigneeFindForm';

let acSecurityGroupLoginId = angular.module( 'acsecuritygrouploginid', [
    'ui.router',
    'ui.bootstrap',
    'reassigneefindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.acsecuritygroup.acsecuritygrouploginid', {
                //"abstract": true,
                "url":      '/acsecuritygrouploginid',
                "template": '<acsecuritygrouploginid></acsecuritygrouploginid>'
            } );
    } )
    .directive( 'acsecuritygrouploginid', acSecurityGroupLoginIdComponent )
    .factory( 'acSecurityGroupLoginIdService', acSecurityGroupLoginIdService.factory );
export default acSecurityGroupLoginId;