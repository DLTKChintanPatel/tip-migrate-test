// LINT_TAG A2610CA837CC05D1CF737EB455FC0B8BDC38F3EE25173D8399BB862324637DD3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import template from './potentialAreasOfImpactFindForm.html-modified.js';
import controller from './potentialAreasOfImpactFindForm.controller';

let potentialAreasOfImpactFindFormComponent = function() {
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

export default potentialAreasOfImpactFindFormComponent;