// LINT_TAG 9C3BD7F6C5BC060AE7C2641CE3F09412EC36C40AF54FCBF0DACD011014D29292
'use strict';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './fmeSubscription.html-modified.js';
import controller from './fmeSubscription.controller';

let fmeSubscriptionComponent = function() {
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

export default fmeSubscriptionComponent;