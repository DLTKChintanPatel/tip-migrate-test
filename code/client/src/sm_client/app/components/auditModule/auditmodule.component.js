'use strict';

import template from './auditModule.html!text';

let auditModuleComponent = function(){
    return {
        template,
        restrict: 'E',
        scope: {}
    };
};

export default auditModuleComponent;



