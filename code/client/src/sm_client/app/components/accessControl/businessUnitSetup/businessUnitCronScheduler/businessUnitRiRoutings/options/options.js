// LINT_TAG 549383D710C580F7CD578C3B2916C8B3B239DF6465048F28012F3E5DE1459246
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import optionsComponent from './options.component';
let options = angular.module( 'businessunitriroutingsoptions', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings.options', {
                //"abstract": true,
                "url":      '/options',
                "template": '<riroutingsoptions></riroutingsoptions>'
            } );
    } )
    .directive( 'riroutingsoptions', optionsComponent );
export default options;
