// LINT_TAG 3E564180898007CBFCD717786BA7BABDAADB217DA354EC042CBAAC7B47A4A031
'use strict';
import template from './workShiftList.html-modified.js';
import controller from './workShiftList.controller';

let workShiftListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workShiftListComponent;
