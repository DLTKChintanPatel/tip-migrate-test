// LINT_TAG 697E4A5DD0F0913E97BE4A50BE57BB94C10E9624B4692E547F4B5248C2D3D005
'use strict';
import template from './riMaintenanceDateDetail.html-modified.js';
import controller from './riMaintenanceDateDetail.controller';

let riMaintenanceDateDetailComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riMaintenanceDateDetailComponent;
