'use strict';

import template from './gtTypeComments.html-modified.js';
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