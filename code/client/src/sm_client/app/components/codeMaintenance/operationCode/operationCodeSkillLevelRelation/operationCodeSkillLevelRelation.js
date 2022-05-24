'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCodeSkillLevelRelationComponent from './operationCodeSkillLevelRelation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import operationCodeSkillLevelRelationService from './operationCodeSkillLevelRelation.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import InspectionSkillLevelFindForm from '../../../common/inspectionSkillLevelFindForm/inspectionSkillLevelFindForm';
// import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
// import TipqaUi from '../../common/tipqaui/tipqaUi';

let operationcodeskilllevelrelation = angular.module('operationcodeskilllevelrelation', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable','inspectionskilllevelfindform'
    // 'adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.operationcode.operationcodeskilllevelrelation', {
                url: '/operationcodeskilllevelrelation',
                template: '<operationcodeskilllevelrelation></operationcodeskilllevelrelation>'
            });
    })
.directive('operationcodeskilllevelrelation', operationCodeSkillLevelRelationComponent)
.factory('operationCodeSkillLevelRelationService', operationCodeSkillLevelRelationService.factory);

export default operationcodeskilllevelrelation;