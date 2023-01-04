// LINT_TAG EA193F9D28F3AE9F928F27FEDE01218C00E84E8A54A663365A7010F83E922C5B
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmTypeRelationsComponent from './cmTypeRelations.component';
import cmTypeRelationsService from './cmTypeRelations.svc';
import cmTypeRelApprovalGroup from './cmTypeRelApprovalGroup/cmTypeRelApprovalGroup';
import cmTypeRelCaType from './cmTypeRelCaType/cmTypeRelCaType';
import cmTypeRelProcessReport from './cmTypeRelProcessReport/cmTypeRelProcessReport';
import cmTypeRelTaskPlanTemplate from './cmTypeRelTaskPlanTemplate/cmTypeRelTaskPlanTemplate';

let cmTypeRelations = angular.module('cmTypeRelations', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    cmTypeRelApprovalGroup.name,
    cmTypeRelCaType.name,
    cmTypeRelProcessReport.name,
    cmTypeRelTaskPlanTemplate.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.cmtype.cmtyperelations', {
                "abstract": true,
                "url":      '/cmtyperelations',
                "template": '<cmtyperelations></cmtyperelations>'
            });
    })
    .directive('cmtyperelations', cmTypeRelationsComponent)
    .factory('cmTypeRelationsService', cmTypeRelationsService.factory);

export default cmTypeRelations;