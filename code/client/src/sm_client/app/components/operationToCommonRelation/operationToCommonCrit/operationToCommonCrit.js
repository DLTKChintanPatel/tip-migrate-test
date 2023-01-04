// LINT_TAG FB4104D5D8CE5C820944CC4EA2D37892B41C62B37323414365721402404CB068

'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import operationToCommonCritComponent from './operationToCommonCrit.component';
import operationToCommonCritService from './operationToCommonCrit.svc';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';
import commonCriteriaFindForm from '../../common/commonCriteriaFindForm/commonCriteriaFindForm';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let operationtocommoncrit = angular.module('operationtocommoncriteria', [
	'ui.router','dx','ngSanitize','app.common','ui.sortable', commonCriteriaFindForm.name, messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.operationtocommonrelation.operationtocommoncriteria', {
                url: '/operationtocommoncriteria',
                template: '<operationtocommoncriteria></operationtocommoncriteria>'
            });
    })
.directive('operationtocommoncriteria', operationToCommonCritComponent)
.factory('operationToCommonCritService', operationToCommonCritService.factory);

export default operationtocommoncrit;