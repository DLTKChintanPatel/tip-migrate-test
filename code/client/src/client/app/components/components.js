import angular from 'angular';
import './ipinspection/ipinspection.component';
import './nonconformance/nonconformance';

import traceableconfiguration from './traceableconfiguration/traceableconfiguration';
import WoStatus from './wostatus/wostatus';
import nonconformance from './nonconformance/nonconformance';
import DataService from '../common/dataservice/dataService';
import error from './error/error';
import ComponentController from './components.controller';

export default angular.module('app.components', [
    'app.ipinspection','app.nonconformance',
    traceableconfiguration.name,
    WoStatus.name,
    error.name
    ])
    .controller('ComponentController',ComponentController);
