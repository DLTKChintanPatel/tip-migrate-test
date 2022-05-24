// LINT_TAG BFA35A34AB51E86ECA0FB512EE7B19E6A3CC230CD898EEC51C2D4BA97480C974
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import dataSegmentFindForm from '../../../common/dataSegmentFindForm/dataSegmentFindForm';
import itemMasterRelatedSegmentsComponent from './itemMasterRelatedSegments.component';
import itemMasterRelatedSegmentsService from './itemMasterRelatedSegments.svc';


let itemMasterRelatedSegments = angular.module('itemMasterRelatedSegments', [
    'ui.router','dx','ngSanitize','app.common', 'grid', dataSegmentFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.itemmaster.itemmasterrelatedsegments', {
                url: '/itemmasterrelatedsegments',
                template: '<itemmasterrelatedsegments></itemmasterrelatedsegments>',
            });
    })
.directive('itemmasterrelatedsegments', itemMasterRelatedSegmentsComponent)
.factory('itemMasterRelatedSegmentsService', itemMasterRelatedSegmentsService.factory);

export default itemMasterRelatedSegments;