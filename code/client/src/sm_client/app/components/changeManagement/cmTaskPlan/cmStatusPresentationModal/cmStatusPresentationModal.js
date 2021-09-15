// LINT_TAG B1670D589232D2AEB63B06828CF2B9FD077AACB0B54EE5D7F289999C71DB895B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import Grid from '../../../grid/grid';
import * as dx from 'DevExpress/dist/js/dx.all';
import cmStatusPresentationModal from './cmStatusPresentationModal.component';
// import cmRiskStatusGanttChart from "./cmRiskStatusGanttChart/cmRiskStatusGanttChart";

let cmStatusPresentationModalModule = angular.module('cmStatusPresentationModal', [
    'dx',
    'ui.router',
    Grid.name,
    // cmRiskStatusGanttChart.name
]).directive('cmStatusPresentationModal', cmStatusPresentationModal);

export default cmStatusPresentationModalModule;
