'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import auditIdentificationComponent from './auditIdentification.component';
import auditIdentificationService from './auditIdentification.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let auditIdentification = angular.module('auditIdentification', [
	'ui.router', 'ui.bootstrap','grid','adminuidrawer','tipqauicomponent'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.auditprocess.auditidentification', {
                url: '/auditidentification',
                params: { 
                    auditDTO : null
                },
                template: '<auditidentification></auditidentification>'
            });
    })
.directive('auditidentification', auditIdentificationComponent)
.factory('auditIdentificationService',auditIdentificationService.factory);


export default auditIdentification;
