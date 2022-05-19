// LINT_TAG D00CB028E985F3EE1E0689515990EBB7720696BC450C9484837EE9DD1252395A
'use strict';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './massUpdateRoute.html-modified.js';
import controller from './massUpdateRoute.controller';

let MassUpdateRouteComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {
            lang: '=',
            fieldname: '=',
            pagescope: '='
        },
        bindToController: true
    };
};

export default MassUpdateRouteComponent;
