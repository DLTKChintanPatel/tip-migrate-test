// LINT_TAG C80D576A28D1D7C400F649B1F53B232DF66D9232F746FB732E6E169DA4A14D2A
'use strict';
import template from './cloneData.html!text';
import controller from './cloneDataState.controller';

let cloneDataComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cloneDataComponent;