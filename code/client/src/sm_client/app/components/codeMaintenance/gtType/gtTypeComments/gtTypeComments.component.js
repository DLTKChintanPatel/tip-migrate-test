'use strict';

import template from './gtTypeComments.html!text';
import controller from './gtTypeComments.controller';

let gtTypeCommentsComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default gtTypeCommentsComponent;