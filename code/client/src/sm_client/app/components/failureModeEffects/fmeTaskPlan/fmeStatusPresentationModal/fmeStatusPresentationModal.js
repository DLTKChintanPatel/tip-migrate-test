// LINT_TAG A7CFFEC476EC217E346F61497E49C1203E9D3979513D2BE1AAE808B74A821DC5
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import Grid from '../../../grid/grid';
import * as dx from 'DevExpress/dist/js/dx.all';
import fmeStatusPresentationModal from './fmeStatusPresentationModal.component';
import fmeRiskStatusGanttChart from "./fmeRiskStatusGanttChart/fmeRiskStatusGanttChart";

let fmeStatusPresentationModalModule = angular.module('fmeStatusPresentationModal', [
    'dx',
    'ui.router',
    Grid.name,
    fmeRiskStatusGanttChart.name
]).directive('fmeStatusPresentationModal', fmeStatusPresentationModal);

export default fmeStatusPresentationModalModule;
