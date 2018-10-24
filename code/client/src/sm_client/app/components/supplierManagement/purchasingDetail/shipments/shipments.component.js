// LINT_TAG 332045FCB8B612014043E01D7FBE313A3A539414F2770E0AE72D7D2195A7D066
'use strict';
import template from './shipments.html!text';
import controller from './shipments.controller';

let shipmentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default shipmentsComponent;