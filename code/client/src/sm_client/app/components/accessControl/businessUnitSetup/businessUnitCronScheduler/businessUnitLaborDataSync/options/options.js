// LINT_TAG A8CBE2AAE9EE813A8F7F0C4FFA4869AC5FAF62B4F7544ED1FE913108E4554EB8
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