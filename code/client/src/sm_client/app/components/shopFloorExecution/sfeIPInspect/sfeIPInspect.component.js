'use strict';

import template from './sfeipinspect.html!text';

let sfeIPInspectComponent = function(){
    return {
        template,
        restrict: 'E',
        scope: {}
    };
};

export default sfeIPInspectComponent;
