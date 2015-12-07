import angular from 'angular';
import './ipinspection/ipinspection.component';
import traceableconfiguration from './traceableconfiguration/traceableconfiguration';
import WoStatus from './wostatus/wostatus';
import nonconformance from './nonconformance/nonconformance';

export default angular.module('app.components', [
    'app.ipinspection',
    nonconformance.name,
    traceableconfiguration.name,
    WoStatus.name
]);
