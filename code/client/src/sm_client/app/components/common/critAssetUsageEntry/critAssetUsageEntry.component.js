// LINT_TAG A4E7772969372FFA66B1719C09CE0CDDC3FB576304C5FCF2DBF45366A9916A37
'use strict';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './critAssetUsageEntry.html-modified.js';
import controller from './critAssetUsageEntry.controller';

let critAssetUsageEntryComponent = function() {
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

export default critAssetUsageEntryComponent;
