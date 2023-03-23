// LINT_TAG 55F7811CAFBF087435A170D8AAC955D05C1CB2A2689176979BE79D98922018A7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import maintainenceComponent from './maintainence.component';
import maintainenceService from './maintainence.svc';
import LoginIdFindForm  from '../../common/loginIdFindForm/loginIdFindForm';
let maintainence = angular.module( 'maintainence', [
    'ui.router',
    'ui.bootstrap',
    LoginIdFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.configurationinterface.maintainence', {
                //"abstract": true,
                "url":      '/maintainence',
                "template": '<maintainence></maintainence>'
            } );
    } )
    .directive( 'maintainence', maintainenceComponent )
    .factory( 'maintainenceService', maintainenceService.factory );
export default maintainence;