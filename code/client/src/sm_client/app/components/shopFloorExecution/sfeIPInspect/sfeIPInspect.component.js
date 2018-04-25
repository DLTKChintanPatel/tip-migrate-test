'use strict';

import template from './sfeipinspect.html!text';
import controller from './sfeIpInspectState.controller';

let sfeIPInspectComponent = function(){
    return {
        template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
    };
};

export default sfeIPInspectComponent;
