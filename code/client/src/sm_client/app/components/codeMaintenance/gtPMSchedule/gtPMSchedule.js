// LINT_TAG EF2EC7258031BECB9A7B34E95C1D77C2BCFEB459B6B3FF1AA5598B7A95F1C934
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gtPMScheduleComponent from './gtPMSchedule.component';
import gtPMScheduleService from './gtPMSchedule.svc';

import toolTypeFindForm  from '../../common/toolTypeFindForm/toolTypeFindForm';
import stockRoomFindForm  from '../../common/stockRoomFindForm/stockRoomFindForm';
import workCenterFind  from '../../common/workCenterFind/workCenterFind';
import procedureCodeFindForm  from '../../common/procedureCodeFindForm/procedureCodeFindForm';
import assetStatusFindForm  from '../../common/assetStatusFindForm/assetStatusFindForm';
import assetNumberFindForm  from '../../common/assetNumberFindForm/assetNumberFindForm';
import stockRoomLocFindForm  from '../../common/stockRoomLocFindForm/stockRoomLocFindForm';
import assetCategoryFindForm from '../../common/assetCategoryFindForm/assetCategoryFindForm';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let gtPMSchedule = angular.module( 'app.gtpmschedule', [
    'ui.router',
    'ui.bootstrap',
    toolTypeFindForm.name,
    stockRoomFindForm.name,
    workCenterFind.name,
    procedureCodeFindForm.name,
    assetStatusFindForm.name,
    assetNumberFindForm.name,
    stockRoomLocFindForm.name,
    assetCategoryFindForm.name,
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.codemaintenance.gtpmschedule', {
                //"abstract": true,
                "url":      '/gtpmschedule',
                "template": '<gtpmschedule></gtpmschedule>'
            } );
    } )
    .directive( 'gtpmschedule', gtPMScheduleComponent )
    .factory( 'gtPMScheduleService', gtPMScheduleService.factory );
export default gtPMSchedule;