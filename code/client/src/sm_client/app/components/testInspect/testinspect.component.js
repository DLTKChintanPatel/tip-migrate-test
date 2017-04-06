'use strict';

import template from './testinspect.html!text';

let testInspectComponent = function(){
    return {
        template,
        restrict: 'E',
        scope: {}
    };
};

export default testInspectComponent;
