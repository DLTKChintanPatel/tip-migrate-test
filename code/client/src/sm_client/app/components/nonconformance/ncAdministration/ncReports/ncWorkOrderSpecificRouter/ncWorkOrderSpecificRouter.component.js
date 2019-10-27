// LINT_TAG 7456E3416D5FBA85561073672C6C4AA53C1981CAF5963B64E683A9864A4C5CCD
'use strict';

import template from './ncWorkOrderSpecificRouter.html!text';
import controller from './ncWorkOrderSpecificRouter.controller';

let ncWorkOrderSpecificRouterComponent = function () {
    return {
        template,
        controller,
        "restrict": 'E',
        "controllerAs": 'vm',
        "scope": {},
        "bindToController": true
    };
};

export default ncWorkOrderSpecificRouterComponent;