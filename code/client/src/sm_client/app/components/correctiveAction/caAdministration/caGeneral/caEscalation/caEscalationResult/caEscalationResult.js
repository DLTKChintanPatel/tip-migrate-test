// LINT_TAG CF85094AEB3D8EA46E1CEC594EAC5F2F4439E37C7351AA1033F223DDCD2FD543
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caEscalationResultComponent from './caEscalationResult.component';
import caEscalationResultService from './caEscalationResult.svc';
import Loginidfindform from '../../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../../common/infoDrilldownForm/infoDrilldownForm';

let caescalationresult = angular.module( 'caescalationresult', [
    'ui.router',
    'ui.bootstrap',
    'infodrilldownform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.caescalation.caescalationresult', {
                //"abstract": true,
                "url":      '/caescalationresult',
                "template": '<caescalationresult></caescalationresult>'
            } );
    } )
    .directive( 'caescalationresult', caEscalationResultComponent )
    .factory( 'caEscalationResultService', caEscalationResultService.factory );
export default caescalationresult;