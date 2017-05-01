'use strict';

import template from './auditprocessing.html!text';

let auditProcessingComponent = function(){
    return {
        template,
        restrict: 'E',
        scope: {}
    };
};

export default auditProcessingComponent;



