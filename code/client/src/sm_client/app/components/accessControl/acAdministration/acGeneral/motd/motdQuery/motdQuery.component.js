// LINT_TAG EE47EC424AABA32663186381A8F70E06B4A2337D3A320CBBB05B6022F485A69A
'use strict';

import template from './motdQuery.html!text';
import controller from './motdQuery.controller';

let motdQueryComponent = function () {
    return {
        template,
        controller,
        'restrict':         'E',
        'controllerAs':     'vm',
        'scope':            {},
        'bindToController': true
	};
}

export default motdQueryComponent;