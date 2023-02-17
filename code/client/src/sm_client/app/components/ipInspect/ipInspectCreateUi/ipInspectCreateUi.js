// LINT_TAG 5CB97CED1D037D0484EE2E369EEBBD977C15464269876B8B9439D85C8B14375
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import ipInspectCreateUiComponent from './ipInspectCreateUi.component';
import ipInspectCreateUiService from './ipInspectCreateUi.service';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';

let IpInspectCreateUi = angular.module( 'ipinspectcreateui', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ipinspect.ipinspectcreateui', {
                "url":      '/ipinspectcreateui',
                "template": '<ipinspectcreateui></ipinspectcreateui>'
            } );
    } )
    .directive( 'ipinspectcreateui', ipInspectCreateUiComponent )
    .factory( 'ipInspectCreateUiService', ipInspectCreateUiService.factory );

export default IpInspectCreateUi;
