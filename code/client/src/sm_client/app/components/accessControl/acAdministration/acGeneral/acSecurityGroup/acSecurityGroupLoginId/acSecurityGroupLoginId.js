// LINT_TAG 6D2E1B281AA327637D5FF2FD880F49F4DE84B49149EB59C70C2E315D912B9870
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