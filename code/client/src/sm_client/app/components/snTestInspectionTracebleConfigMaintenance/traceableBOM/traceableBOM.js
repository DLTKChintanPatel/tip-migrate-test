// LINT_TAG B396F04FF2BC8E3B8E7E77424675F19F64AF8F17057482048C9F211D00067285
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import TraceableBOMComponent from './traceableBOM.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import TraceableBOMDomain from './traceableBOM.domain';
import TraceableBOMService from './traceableBOM.svc';

// Tabs
import TraceableBOMQuery from './traceableBOMQuery/TraceableBOMQuery';
import TraceableBOMUpperList from './traceableBOMUpperList/TraceableBOMUpperList';
import TraceableBOMLowerRel from './traceableBOMLowerRel/TraceableBOMLowerRel';

// Find forms
import partNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import partCriticalityFindForm from '../../common/partCriticalityFindForm/partCriticalityFindForm';
import workOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';

let TraceableBOMModule = angular.module('app.traceablebom', [
    'ui.router', 'ui.bootstrap',
    TraceableBOMQuery.name,
    TraceableBOMUpperList.name,
    TraceableBOMLowerRel.name,
    partNumberFindForm.name,
    partCriticalityFindForm.name,
    workOrderFindForm.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceablebom', {
                abstract: true,
                url: '/traceablebom',
                template: '<traceablebom></traceablebom>'
            });
    })
    .directive('traceablebom', TraceableBOMComponent)
    .factory('traceablebomdomain', TraceableBOMDomain.factory)
    .factory('traceableBOMService', TraceableBOMService.factory);

export default TraceableBOMModule;
