'use strict';

import template from './dmTypeComments.html';
import controller from './dmTypeComments.controller';

let dmTypeCommentsComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTypeCommentsComponent;