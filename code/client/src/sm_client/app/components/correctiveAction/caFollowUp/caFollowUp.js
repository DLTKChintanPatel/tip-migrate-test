// LINT_TAG F6B42A3EEB3C9BC6F947B470F6EEBF0034069BA78FAACBA61D497594F83B583B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import caFollowUpComponent from './caFollowUp.component';
import caFollowUpService from './caFollowUp.svc';
import ReassigneeFindForm from '../../common/reassigneeFindForm/reassigneeFindForm';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import DataSegmentFindForm from './../../common/dataSegmentFindForm/dataSegmentFindForm';
import ca6mPopUp from '../ca6mPopUp/ca6mPopUp';

let caFollowUp = angular.module('caFollowUp', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'reassigneefindform', 'zoommemoform', 'infodrilldownform', 'datasegmentfindform', ca6mPopUp.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.cafollowup', {
                "url":      '/cafollowup',
                "template": '<cafollowup></cafollowup>'
            });
    })
    .directive('cafollowup', caFollowUpComponent)
    .factory('caFollowUpService', caFollowUpService.factory);

export default caFollowUp;