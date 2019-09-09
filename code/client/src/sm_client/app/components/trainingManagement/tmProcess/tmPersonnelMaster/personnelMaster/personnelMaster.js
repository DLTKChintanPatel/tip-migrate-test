// LINT_TAG 4C92C40C9B7B099A09F07328B7B3B8035164B7E9092FFF3FDEFD67CF5F77F2DA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import personnelMasterComponent from './personnelMaster.component';
import personnelMasterService from './personnelMaster.svc';
import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';
import workCenterFind from '../../../../common/workCenterFind/workCenterFind';
import personnelTypeFindForm from '../../../../common/personnelTypeFindForm/personnelTypeFindForm';
import personnelClassFindForm from '../../../../common/personnelClassFindForm/personnelClassFindForm';

let personnelMaster = angular.module('personnelMaster', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    loginIdFindForm.name, 'workcenterfind', personnelTypeFindForm.name, personnelClassFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmpersonnelmaster.personnelmaster', {
                "url":      '/personnelmaster',
                "template": '<personnelmaster></personnelmaster>'
            });
    })
    .directive('personnelmaster', personnelMasterComponent)
    .factory('personnelMasterService', personnelMasterService.factory);

export default personnelMaster;
