// LINT_TAG 99F3C6849EAD1475527E9A70C8D6DCAAC7432A0C265A030982D2C7B7AC0FC4DF
'use strict';
import template from './tcmHostInventoryList.html!text';
import controller from './tcmHostInventoryList.controller';

let tcmHostInventoryListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcmHostInventoryListComponent;
