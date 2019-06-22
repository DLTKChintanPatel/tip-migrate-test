// LINT_TAG CF85094AEB3D8EA46E1CEC594EAC5F2F4439E37C7351AA1033F223DDCD2FD543
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncEscalationResultComponent from './ncEscalationResult.component';
import ncEscalationResultService from './ncEscalationResult.svc';
import Loginidfindform from '../../../../../common/loginIdFindForm/loginIdFindForm';
import infoDrilldownForm from '../../../../../common/infoDrilldownForm/infoDrilldownForm';

let ncescalationresult = angular.module( 'ncescalationresult', [
    'ui.router',
    'ui.bootstrap',
    'infodrilldownform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncescalation.ncescalationresult', {
                //"abstract": true,
                "url":      '/ncescalationresult',
                "template": '<ncescalationresult></ncescalationresult>'
            } );
    } )
    .directive( 'ncescalationresult', ncEscalationResultComponent )
    .factory( 'ncEscalationResultService', ncEscalationResultService.factory );
export default ncescalationresult;