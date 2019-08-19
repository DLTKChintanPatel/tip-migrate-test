// LINT_TAG EE47EC424AABA32663186381A8F70E06B4A2337D3A320CBBB05B6022F485A69A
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
        'restrict':         'E',
        'controllerAs':     'vm',
        "scope":        {
                "lang":      '=',
                "fieldname": '=',
                "pagescope": '='
            },
            'bindToController': true
	};
}

export default motdPopUpComponent;