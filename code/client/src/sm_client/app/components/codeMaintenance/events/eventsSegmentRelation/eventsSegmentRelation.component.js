// LINT_TAG A3E5433DD881EE0F6366664A0D03CB057CC9C059FFD1AFE3559FAA7C019CA588
'use strict';
import template from './eventsSegmentRelation.html-modified.js';
import controller from './eventsSegmentRelation.controller';

let eventsSegmentRelationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default eventsSegmentRelationComponent;
