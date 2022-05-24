'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import tcMassDataEntryComponent from './tcMassDataEntry.component';
import tcMassDataEntryService from './tcMassDataEntry.svc';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let tcMassDataEntry = angular.module( 'tcMassDataEntry', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'tipqacomponent'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmassdataentry', {
                "url":      '/tcmassdataentry',
                "template": '<tcmassdataentry></tcmassdataentry>'
            } );
    } )
    .directive( 'tcmassdataentry', tcMassDataEntryComponent )
    .factory( 'tcMassDataEntryService', tcMassDataEntryService.factory );

export default tcMassDataEntry;