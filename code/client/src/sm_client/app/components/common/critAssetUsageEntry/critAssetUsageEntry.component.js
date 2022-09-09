// LINT_TAG 32F453933F4A3D58DEE4A1CEEEE0270ED09A8919C2432C48AC27D1AC029C0A2B
'use strict';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './critAssetUsageEntry.html!text';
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