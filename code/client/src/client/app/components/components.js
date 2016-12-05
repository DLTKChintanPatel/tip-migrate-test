import '../../styles/devExTheme.css!';

import angular from 'angular';
import './ipinspection/ipinspection';
import './nonconformance/nonconformance';

import traceableconfiguration from './traceableconfiguration/traceableconfiguration';
import WoStatus from './wostatus/wostatus';
import './woList/woList';
import PartReplacement from './partReplacement/partReplacement';
import DataService from '../common/dataservice/dataService';
import waiting from './waiting/waiting';
import error from './error/error';
import ComponentController from './components.controller';

export default angular.module('app.components', [
    'app.ipinspection','app.nonconformance', 
    traceableconfiguration.name,
    WoStatus.name,
    'woList',
    PartReplacement.name,
    waiting.name,'ui.bootstrap',
    error.name
    ])
    .controller('ComponentController',ComponentController);
