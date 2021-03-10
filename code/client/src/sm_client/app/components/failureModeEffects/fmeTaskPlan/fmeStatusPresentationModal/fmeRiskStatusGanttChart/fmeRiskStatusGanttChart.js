// LINT_TAG EA63E20D625B680A4455E2901E734044B5D1E95E15396D0460BDBB0B8DA5A6C9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import Gantt from '../../../../gantt/gantt';
import * as dx from 'DevExpress/dist/js/dx.all';
import fmeRiskStatusGanttChart from './fmeRiskStatusGanttChart.component';

let FmeRiskStatusGanttChartModule = angular.module('fmeRiskStatusGanttChart', [
    'dx',
    'ui.router',
    Gantt.name
]).directive('fmeRiskStatusGanttChart', fmeRiskStatusGanttChart);

export default FmeRiskStatusGanttChartModule;
