// LINT_TAG A4B8C27FA202368C46796E0DC0956FB1A26037B74466513202652F4CF8F789DB
'use strict';
import template from './acSecurityGroup.html!text';
import controller from './acSecurityGroupState.controller';

let acSecurityGroupComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default acSecurityGroupComponent;