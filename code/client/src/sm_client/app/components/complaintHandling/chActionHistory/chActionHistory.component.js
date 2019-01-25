// LINT_TAG 777B509AF86D2E0B98648F09236004B86FF2A3C7C56826ED04C7C53BB5ED263B
'use strict';
import template from './chActionHistory.html!text';
import controller from './chActionHistory.controller';

let chActionHistoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chActionHistoryComponent;