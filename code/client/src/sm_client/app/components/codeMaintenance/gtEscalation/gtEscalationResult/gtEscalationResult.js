// LINT_TAG CF85094AEB3D8EA46E1CEC594EAC5F2F4439E37C7351AA1033F223DDCD2FD543
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtEscalationResultComponent from './gtEscalationResult.component';
import gtEscalationResultService from './gtEscalationResult.svc';
import Loginidfindform from '../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';

let gtescalationresult = angular.module( 'gtescalationresult', [
    'ui.router',
    'ui.bootstrap',
    'infodrilldownform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gtescalation.gtescalationresult', {
                //"abstract": true,
                "url":      '/gtescalationresult',
                "template": '<gtescalationresult></gtescalationresult>'
            } );
    } )
    .directive( 'gtescalationresult', gtEscalationResultComponent )
    .factory( 'gtEscalationResultService', gtEscalationResultService.factory );
export default gtescalationresult;