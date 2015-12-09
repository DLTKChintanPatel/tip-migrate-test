import angular from 'angular';
import './ipinspection/ipinspection.component';
import traceableconfiguration from './traceableconfiguration/traceableconfiguration';
import WoStatus from './wostatus/wostatus';
import nonconformance from './nonconformance/nonconformance';
import error from './error/error';

export default angular.module('app.components', [
    'app.ipinspection',
    nonconformance.name,
    traceableconfiguration.name,
    WoStatus.name,
    error.name
]);
