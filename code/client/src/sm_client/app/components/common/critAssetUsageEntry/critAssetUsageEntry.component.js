// LINT_TAG A796D7B0EEC78DC87CCB4F770DE59578218EDB474C699EF1559751C827AF35ED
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