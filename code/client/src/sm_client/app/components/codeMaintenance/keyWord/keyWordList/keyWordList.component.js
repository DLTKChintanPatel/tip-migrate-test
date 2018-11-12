// LINT_TAG 573F4E9AFE6A02739A74C249E3493EEA887B1ED4043C58FD3634444345BD02D0
'use strict';
import template from './keyWordList.html!text';
import controller from './keyWordList.controller';

let keyWordListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordListComponent;
