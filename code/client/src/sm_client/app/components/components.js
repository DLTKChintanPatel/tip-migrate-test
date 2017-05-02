import '../../styles/devExTheme.css!';

import angular from 'angular';
import './nonconformance/nonconformance';
import './woList/woList';
<<<<<<< HEAD
import './auditprocessing/auditprocessing';
=======
import './auditprocess/auditprocess'
>>>>>>> ccb347639f51083cfcd3be37d714cd200b73908b
import DataService from '../common/dataservice/dataService';
import error from './error/error';
import ComponentController from './components.controller';

export default angular.module('app.components', [
    'app.nonconformance',
<<<<<<< HEAD
    'app.auditprocessing',
=======
    'app.auditprocess',
>>>>>>> ccb347639f51083cfcd3be37d714cd200b73908b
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
