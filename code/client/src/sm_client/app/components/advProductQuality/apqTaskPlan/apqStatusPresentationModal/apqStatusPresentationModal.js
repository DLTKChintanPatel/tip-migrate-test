// LINT_TAG E08713904D7B4ABAF3104BDD7E059D2234EC9C08B03ADF41C40B860ED7947872
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import Grid from '../../../grid/grid';
import * as dx from 'devextreme/dist/js/dx.all';
import apqStatusPresentationModal from './apqStatusPresentationModal.component';
import apqRiskStatusGanttChart from "./apqRiskStatusGanttChart/apqRiskStatusGanttChart";

let apqStatusPresentationModalModule = angular.module('apqStatusPresentationModal', [
    'dx',
    'ui.router',
    Grid.name,
    apqRiskStatusGanttChart.name
]).directive('apqStatusPresentationModal', apqStatusPresentationModal);

export default apqStatusPresentationModalModule;
