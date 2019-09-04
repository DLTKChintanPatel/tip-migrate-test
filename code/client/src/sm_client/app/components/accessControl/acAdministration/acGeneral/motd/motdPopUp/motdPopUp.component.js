// LINT_TAG 8DEDCF2394D9525DCB8AC402CF9F7BA70E6C82EB48F3FE5147367F06E4B0F09A
'use strict';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import template from './motdPopUp.html!text';
import controller from './motdPopUp.controller';

let motdPopUpComponent = function () {
    return {
        template,
        controller,
        'restrict':     'E',
        'controllerAs': 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '='
        },
        'bindToController': true
    };
};

export default motdPopUpComponent;