// LINT_TAG CF85094AEB3D8EA46E1CEC594EAC5F2F4439E37C7351AA1033F223DDCD2FD543
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmEscalationResultComponent from './dmEscalationResult.component';
import dmEscalationResultService from './dmEscalationResult.svc';
import Loginidfindform from '../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm';
import dmTypeFindForm from '../../../common/dmTypeFindForm/dmTypeFindForm';

let dmescalationresult = angular.module( 'dmescalationresult', [
    'ui.router',
    'ui.bootstrap',
    'infodrilldownform', dmTypeFindForm.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.dmescalation.dmescalationresult', {
                //"abstract": true,
                "url":      '/dmescalationresult',
                "template": '<dmescalationresult></dmescalationresult>'
            } );
    } )
    .directive( 'dmescalationresult', dmEscalationResultComponent )
    .factory( 'dmEscalationResultService', dmEscalationResultService.factory );
export default dmescalationresult;