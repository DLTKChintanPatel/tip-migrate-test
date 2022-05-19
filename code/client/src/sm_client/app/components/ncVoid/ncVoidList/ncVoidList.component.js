// LINT_TAG D1CFDFD986116F20D8A89D69D5C926E070F3D75395665FC4B6E07297ED936406
'use strict';

import template from './ncVoidList.html-modified.js';
import controller from './ncVoidList.controller';

let ncVoidListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncVoidListComponent;