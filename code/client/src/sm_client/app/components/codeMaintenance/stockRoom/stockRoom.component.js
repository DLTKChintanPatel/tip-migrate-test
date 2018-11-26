// LINT_TAG A8277AD8F77559180DB2CD99344BC8C52265BAA79439EFFE58CBC441A66C4013
'use strict';
import template from './stockRoom.html!text';
import controller from './stockRoom.controller';

let stockRoomComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default stockRoomComponent;
