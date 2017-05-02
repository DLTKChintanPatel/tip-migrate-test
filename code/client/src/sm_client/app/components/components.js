import '../../styles/devExTheme.css!';

import angular from 'angular';
import './nonconformance/nonconformance';
import './woList/woList';
import './auditprocessing/auditprocessing';
import DataService from '../common/dataservice/dataService';
import error from './error/error';
import ComponentController from './components.controller';

export default angular.module('app.components', [
    'app.nonconformance',
    'app.auditprocessing',
    'woList',
    'ui.bootstrap',
    error.name
    ])
    .filter('startFrom', function () {
        return function (input, start) {
            start = +start; //parse to int
            return input.slice(start);
        };
    })
    .controller('ComponentController',ComponentController);
