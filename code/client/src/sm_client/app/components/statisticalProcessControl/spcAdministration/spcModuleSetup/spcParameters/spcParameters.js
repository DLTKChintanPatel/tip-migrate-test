// LINT_TAG FAF4F303F6E7E050E767814EFDE23F985DC14148D09941676E630D503097D273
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

let spcParameters = angular.module('app.statisticalprocesscontrol.spcparameters', [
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
