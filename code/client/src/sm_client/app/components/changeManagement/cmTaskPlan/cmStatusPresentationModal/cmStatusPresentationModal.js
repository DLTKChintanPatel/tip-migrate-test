// LINT_TAG D64B49364CD020C676B876D251352782292E08AFC0384AA9A4C9CA73E6CEEFCF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import Grid from '../../../grid/grid';
import * as dx from 'DevExpress/dist/js/dx.all';
import cmStatusPresentationModal from './cmStatusPresentationModal.component';
import cmRiskStatusGanttChart from "./cmRiskStatusGanttChart/cmRiskStatusGanttChart";

let cmStatusPresentationModalModule = angular.module('cmStatusPresentationModal', [
    'dx',
    'ui.router',
    Grid.name,
    cmRiskStatusGanttChart.name
]).directive('cmStatusPresentationModal', cmStatusPresentationModal);

export default cmStatusPresentationModalModule;
