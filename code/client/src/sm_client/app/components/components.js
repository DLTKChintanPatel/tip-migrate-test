import '../../styles/devExTheme.css!';
import angular from 'angular';
import './nonconformance/nonconformance';
import './woList/woList';
import './auditprocess/auditprocess'
import './supplierCategory/supplierCategory'
import './codeMaintenance/codeMaintenance'
import './correctiveAction/correctiveAction'
import './nonconformance/nonconformance'
import './sourceInspection/sourceInspection'
import './processMonthlyResults/processMonthlyResults'
import './supplierMaster/supplierMaster'
<<<<<<< HEAD
=======
import './supplierMaster/supplierMaster'
import './supplierManagement/supplierManagement'
>>>>>>> 2884545b2b395bb5c3bf7e4882c33bed0f4a0501
import DataService from '../common/dataservice/dataService';
import error from './error/error';
import ComponentController from './components.controller';

export default angular.module('app.components', [
    'app.nonconformance',
    'app.auditprocess',
    'woList',
    "app.suppliercategory",
    'app.codemaintenance',
    'app.correctiveaction',
    'app.nonconformance',
    'app.sourceinspection',
    'app.processmonthlyresults',
    'app.suppliermaster',
    'app.suppliermanagement',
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
