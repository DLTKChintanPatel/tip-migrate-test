// LINT_TAG 935BBA2AF045282E128BA477A3B7458F6A36369EF1982AA9BC5C70DCA81CE264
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