// LINT_TAG FD4E2A7DE7B85886D01C522A040FA408D5B3454DA5C745DA7A59FFFD6EE2303D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncDailyActivityLogComponent from './ncDailyActivityLog.component';
import ncDailyActivityLogService from './ncDailyActivityLog.svc';
import LocationFindForm from '../../../../common/locationFindForm/locationFindForm';
import partNumberFindForm from '../../../../common/partNumberFindForm/partNumberFindForm';
import ProgramFindForm from '../../../../common/programFindForm/programFindForm';
import FactoryFindForm from '../../../../common/factoryFindForm/factoryFindForm';
import ProjectFindForm from '../../../../common/projectFindForm/projectFindForm';
import ContractFindForm from '../../../../common/contractFindForm/contractFindForm';

let ncdailyactivitylog = angular.module( 'ncdailyactivitylog', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncreports.ncdailyactivitylog', {
                //"abstract": true,
                "url":      '/ncdailyactivitylog',
                "template": '<ncdailyactivitylog></ncdailyactivitylog>'
            } );
    } )
    .directive( 'ncdailyactivitylog', ncDailyActivityLogComponent )
    .factory( 'ncDailyActivityLogService', ncDailyActivityLogService.factory );
export default ncdailyactivitylog;