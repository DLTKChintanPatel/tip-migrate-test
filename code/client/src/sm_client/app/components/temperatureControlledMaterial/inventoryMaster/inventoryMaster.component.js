import template from './inventoryMaster.html-modified.js';
import controller from './inventoryMasterState.controller';

let inventoryMasterComponent = function () {
    return {
        template,
        controller,
        'restrict': 'E',
        'controllerAs': 'vm',
        'scope': {},
        'bindToController': true
    };
};

export default inventoryMasterComponent;
