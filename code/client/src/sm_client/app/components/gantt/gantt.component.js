'use strict';
import template from './gantt.html-modified.js';
import controller from './gantt.controller';

let GanttComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "ganttcontainer": '=',
            "ganttconfig":    '=',
            "theme":          '<', // string, enums.TIP_GANTT_THEME
            "readonly":       '<'
        },
        "bindToController": true
    };
};

export default GanttComponent;
