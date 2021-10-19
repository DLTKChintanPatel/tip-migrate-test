// LINT_TAG 9EE97B03436C5436B3FC860F5B4150FE5780F6F61B04BE4DD4DE8915B1DBB0C0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import cmEscalationResultComponent from './cmEscalationResult.component';
import cmEscalationResultService from './cmEscalationResult.svc';

let cmescalationresult = angular.module( 'cmescalationresult', [
    'ui.router',
    'ui.bootstrap',
    'infodrilldownform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.cmescalation.cmescalationresult', {
                "url":      '/cmescalationresult',
                "template": '<cmescalationresult></cmescalationresult>'
            } );
    } )
    .directive( 'cmescalationresult', cmEscalationResultComponent )
    .factory( 'cmEscalationResultService', cmEscalationResultService.factory );

export default cmescalationresult;