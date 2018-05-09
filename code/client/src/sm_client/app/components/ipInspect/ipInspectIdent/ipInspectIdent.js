'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ipInspectIdentComponent from './ipInspectIdent.component';
import ipInspectIdentService from './ipInspectIdent.svc';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import ProgramFindForm from '../../common/programFindForm/programFindForm.controller';
import LoginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm.controller';


let IpInspectIdent = angular.module('ipinspectident', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'programfindform', 'loginidfindform'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipinspect.ipinspectident', {
                url: '/ipinspectident',
                template: '<ipinspectident></ipinspectident>'
            });
    })
.directive('ipinspectident', ipInspectIdentComponent)
.factory('ipInspectIdentService', ipInspectIdentService.factory);

export default IpInspectIdent;