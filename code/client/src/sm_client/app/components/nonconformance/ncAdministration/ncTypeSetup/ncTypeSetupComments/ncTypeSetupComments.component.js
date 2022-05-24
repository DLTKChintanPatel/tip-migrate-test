'use strict';

import template from './ncTypeSetupComments.html-modified.js';
import controller from './ncTypeSetupComments.controller';

let ncTypeSetupCommentsComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupCommentsComponent;