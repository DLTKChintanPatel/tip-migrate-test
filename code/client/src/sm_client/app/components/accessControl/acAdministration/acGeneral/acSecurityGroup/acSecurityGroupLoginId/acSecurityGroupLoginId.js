// LINT_TAG 7348B41F067B39AE57F5AE80F4C79230E9BEE70451187EA3E9A8429F8A803D6B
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