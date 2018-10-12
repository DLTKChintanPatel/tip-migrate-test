// LINT_TAG D4AD3DF9AF094ED7016C91D0B7B233F4AC7A6696207D97D8831C02B55B2AE772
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