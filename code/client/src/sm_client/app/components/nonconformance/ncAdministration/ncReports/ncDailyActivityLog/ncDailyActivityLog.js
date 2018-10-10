// LINT_TAG E59F456B76CB9817564E84FFF1875157FC7CCB319A49ECBB1DBFEF0136F29908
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