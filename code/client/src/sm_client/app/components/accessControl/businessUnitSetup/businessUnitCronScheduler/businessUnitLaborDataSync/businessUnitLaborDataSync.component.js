// LINT_TAG DA5FD76204C779EAF3D56539E9C8C7009E4D4589531E7295A4E5CC219B2822E
'use strict';
import template from './businessUnitLaborDataSync.html!text';
import controller from './businessUnitLaborDataSyncState.controller';

let businessUnitLaborDataSyncComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitLaborDataSyncComponent;