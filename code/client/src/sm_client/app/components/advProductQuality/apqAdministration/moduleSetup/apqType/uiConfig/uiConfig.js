// LINT_TAG 2F576489B4E6A491034E77A3E3BF53B7CFE296DCAFFF71CAA27BB2376024C22E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigApqIdentification from './uiConfigApqIdentification/uiConfigApqIdentification';
import uiConfigApqProcessing from './uiConfigApqProcessing/uiConfigApqProcessing';
import uiConfigApqClosure from './uiConfigApqClosure/uiConfigApqClosure';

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
    uiConfigApqIdentification.name,
    uiConfigApqProcessing.name,
    uiConfigApqClosure.name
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