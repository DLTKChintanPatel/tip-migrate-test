// LINT_TAG 96BD19639B329832F9AB254936DCE82404103EF316C88778FFB670831C0B3CAD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigApqIdentification from './uiConfigApqIdentification/uiConfigApqIdentification';

import template from './uiConfig.html!text';
import controller from '../apqTypeState.controller';

let apqTypeUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let apqtypeuiconfig = angular.module( 'apqtypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigApqIdentification.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.apqtype.apqtypeuiconfig', {
                "abstract": true,
                "url":      '/apqtypeuiconfig',
                "template": '<apqtypeuiconfig></apqtypeuiconfig>'
            } );
    } )
    .directive( 'apqtypeuiconfig', apqTypeUiConfigComponent );
export default apqtypeuiconfig;