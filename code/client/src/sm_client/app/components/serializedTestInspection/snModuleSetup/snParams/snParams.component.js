// LINT_TAG A01AFEA493CDAC7C4D0B2613DA357E7251E33A0997424DB36CC7C2613AE926AC
'use strict';
import template from './snParams.html!text';
import controller from './snParamsState.controller';

let snParamsComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default snParamsComponent;
