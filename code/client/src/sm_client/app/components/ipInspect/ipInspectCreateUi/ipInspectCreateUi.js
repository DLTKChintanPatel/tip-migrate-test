// LINT_TAG CD90BA0695597579210570C50D38F2407C235991754D97C23C65388B9803F33
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import ipInspectCreateUiComponent from './ipInspectCreateUi.component';
import ipInspectCreateUiService from './ipInspectCreateUi.svc';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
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
