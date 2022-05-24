// LINT_TAG EDB95460096D0E22BCBADA3F13BF9135A4BB0CE3A07D8034D65F6ABB24B26236
'use strict';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './rskSubscription.html-modified.js';
import controller from './rskSubscription.controller';

let rskSubscriptionComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "lang":      '=',
            "fieldname": '=',
            "pagescope": '=',
        },
        "bindToController": true
    };
};

export default rskSubscriptionComponent;