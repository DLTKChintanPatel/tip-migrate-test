// LINT_TAG 527E4BB6D92AE9A943AAEDE5B7A4D9DE616C291F4191E49D8EF68AFC94DBDC4E
'use strict';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './apqSubscription.html-modified.js';
import controller from './apqSubscription.controller';

let apqSubscriptionComponent = function() {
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

export default apqSubscriptionComponent;