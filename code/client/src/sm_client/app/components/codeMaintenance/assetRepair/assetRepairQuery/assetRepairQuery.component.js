// LINT_TAG 6B6408A91BF970604750553CDA4DCF152B54793636817605E30A9DAEA868E40B
'use strict';
import template from './assetRepairQuery.html!text';
import controller from './assetRepairQuery.controller';

let assetRepairQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default assetRepairQueryComponent;
