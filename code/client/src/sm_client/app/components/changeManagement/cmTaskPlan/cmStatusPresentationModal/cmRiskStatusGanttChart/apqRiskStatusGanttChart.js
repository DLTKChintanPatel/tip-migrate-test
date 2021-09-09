// LINT_TAG 6AF6C1DF1B65273E4B3E5F279508FB2DBACF740D6AD461874A997259B529F2A4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import Gantt from '../../../../gantt/gantt';
import * as dx from 'DevExpress/dist/js/dx.all';
import apqRiskStatusGanttChart from './apqRiskStatusGanttChart.component';

let ApqRiskStatusGanttChartModule = angular.module('apqRiskStatusGanttChart', [
    'dx',
    'ui.router',
    Gantt.name
]).directive('apqRiskStatusGanttChart', apqRiskStatusGanttChart);

export default ApqRiskStatusGanttChartModule;
