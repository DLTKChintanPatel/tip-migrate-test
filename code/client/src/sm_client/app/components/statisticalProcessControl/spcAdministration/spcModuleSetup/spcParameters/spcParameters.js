// LINT_TAG 22C18A16B4F77354CC27C18A7E277C7A786E64CFAE0543C53255538D3E2E9650
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import spcParametersComponent from './spcParameters.component';
import spcParametersDomain from './spcParameters.domain';
import spcParametersService from './spcParameters.svc';
import spcParametersRevisionHistory from './spcParametersRevisionHistory/spcParametersRevisionHistory';
import spcParametersGeneral from './spcParametersGeneral/spcParametersGeneral';
import spcParametersControl from './spcParametersControl/spcParametersControl';
import spcParametersComments from './spcParametersComments/spcParametersComments';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let spcParameters = angular.module('app.statisticalprocesscontrol.spcParameters', [
    'ui.router',
    'ui.bootstrap',
    spcParametersRevisionHistory.name,
    spcParametersGeneral.name,
    spcParametersControl.name,
    spcParametersComments.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol.spcparameters', {
                abstract: true,
                url: '/spcparameters',
                template: '<spcparameters></spcparameters>'
            });
    })
.directive('spcparameters', spcParametersComponent)
.factory('spcParametersDomain', spcParametersDomain.factory)
.factory('spcParametersService', spcParametersService.factory);
export default spcParameters;
