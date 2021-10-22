// LINT_TAG A8D67DE5E6B1590C107A30B5D703DE8D18F794034CE9205E5AFF8B027351ED1B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import uiConfigCaIdentification from './uiConfigCaIdentification/uiConfigCaIdentification';
import uiConfigCaDiscrepancy from './uiConfigCaDiscrepancy/uiConfigCaDiscrepancy';
import uiConfigCaCauseCorrectiveAction from './uiConfigCaCauseCorrectiveAction/uiConfigCaCauseCorrectiveAction';
import uiConfigCaFollowup from './uiConfigCaFollowup/uiConfigCaFollowup';
import uiConfigCaClosure from './uiConfigCaClosure/uiConfigCaClosure';

import template from './uiConfig.html!text';
import controller from '../caTypeState.controller';

let caTypeUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let catypeuiconfig = angular.module( 'catypeuiconfig', [
    'ui.router',
    'ui.bootstrap',
    uiConfigCaIdentification.name,
    uiConfigCaDiscrepancy.name,
    uiConfigCaCauseCorrectiveAction.name,
    uiConfigCaFollowup.name,
    uiConfigCaClosure.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.catype.catypeuiconfig', {
                "abstract": true,
                "url":      '/catypeuiconfig',
                "template": '<catypeuiconfig></catypeuiconfig>'
            } );
    } )
    .directive( 'catypeuiconfig', caTypeUiConfigComponent );
export default catypeuiconfig;