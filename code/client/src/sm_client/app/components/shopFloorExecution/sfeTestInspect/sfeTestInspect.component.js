'use strict';

import template from './sfetestinspect.html!text';

let sfeTestInspectComponent = function(){
    return {
        template,
        restrict: 'E',
        scope: {}
    };
};

export default sfeTestInspectComponent;
