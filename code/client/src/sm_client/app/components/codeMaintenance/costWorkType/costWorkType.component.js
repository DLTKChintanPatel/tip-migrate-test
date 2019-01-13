// LINT_TAG 150FD2E68B70E20715758936C14AD9638C7A83DD07FC64FE3CABFA7717583460
'use strict';
import template from './costWorkType.html!text';
import controller from './costWorkTypeState.controller';

let costWorkTypeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default costWorkTypeComponent;