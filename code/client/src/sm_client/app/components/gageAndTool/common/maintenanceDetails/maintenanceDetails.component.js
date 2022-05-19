// LINT_TAG 28FED57AB0A472836353E431181C4C47BF6D0D0E2A519D428134228642C1E55
'use strict';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './maintenanceDetails.html-modified.js'; 
import controller from './maintenanceDetails.controller'; 

let maintenanceDetailsComponent = function(){
    return{
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {
            lang: '=',
            pagescope: '='
        },
        bindToController: true
    };
};

export default maintenanceDetailsComponent;