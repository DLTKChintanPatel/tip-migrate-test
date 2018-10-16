// LINT_TAG AA52FBF7F99BA0D0CDE125A3C6B1461A3A48874B2201992B2539DB23BBE285EA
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