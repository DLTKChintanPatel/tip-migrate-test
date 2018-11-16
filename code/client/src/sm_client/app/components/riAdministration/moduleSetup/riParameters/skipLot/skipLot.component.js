// LINT_TAG C5BEF12A741824E3E61E9052D991BBC1CA96D9B4CB78679C032FBEA8F7078B8F
'use strict';
import template from './skipLot.html!text';
import controller from './skipLot.controller';

let skipLotComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default skipLotComponent;
