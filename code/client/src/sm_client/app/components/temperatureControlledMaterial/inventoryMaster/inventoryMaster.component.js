import template from './inventoryMaster.html!text';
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
