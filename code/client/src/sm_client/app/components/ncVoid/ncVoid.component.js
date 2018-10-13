'use strict';
import template from './ncVoid.html!text';
import controller from './ncVoidState.controller';

let NcVoidComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default NcVoidComponent;