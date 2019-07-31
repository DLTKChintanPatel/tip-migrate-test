// LINT_TAG 60ED109DD0E0EF8DFE4763998AD51DD37F273687D930912D51FCB00592823A1F
'use strict';
import template from './customerMaster.html!text';
import controller from './customerMasterState.controller';

let customerMasterComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default customerMasterComponent;