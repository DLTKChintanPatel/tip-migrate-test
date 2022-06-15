// LINT_TAG DB2DBA699BE933CDB32073231EE547FED2B62E9041490ADFEF97D126A1763E51
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import optionsComponent from './options.component';
let options = angular.module( 'businessunitlabordatasyncoptions', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.options', {
                //"abstract": true,
                "url":      '/options',
                "template": '<labordatasyncoptions></labordatasyncoptions>'
            } );
    } )
    .directive( 'labordatasyncoptions', optionsComponent );
export default options;