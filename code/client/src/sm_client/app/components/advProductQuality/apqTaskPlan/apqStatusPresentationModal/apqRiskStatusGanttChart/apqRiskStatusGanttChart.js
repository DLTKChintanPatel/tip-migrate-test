// LINT_TAG E08713904D7B4ABAF3104BDD7E059D2234EC9C08B03ADF41C40B860ED7947872
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import Gantt from '../../../../gantt/gantt';
import * as dx from 'devextreme/dist/js/dx.all';
import apqRiskStatusGanttChart from './apqRiskStatusGanttChart.component';

let ApqRiskStatusGanttChartModule = angular.module('apqRiskStatusGanttChart', [
    'dx',
    'ui.router',
    Gantt.name
]).directive('apqRiskStatusGanttChart', apqRiskStatusGanttChart);

export default ApqRiskStatusGanttChartModule;
