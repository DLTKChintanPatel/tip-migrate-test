'use strict';
import template from './tcManageIndenture.html!text';
import controller from './tcManageIndenture.controller';
// import '../../../../../../node_modules/orgchart/dist/css/jquery.orgchart.min.css!';

let tcManageIndentureComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tcManageIndentureComponent;