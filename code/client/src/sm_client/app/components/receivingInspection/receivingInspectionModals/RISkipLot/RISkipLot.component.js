// LINT_TAG 8201CA7DAAA7EEC25CD0E0ED7DCCDEC98014E7751C27D81B77C9DAA6B389D937
'use strict';
import template from './RISkipLot.html!text';
import controller from './RISkipLot.controller';

let RISkipLotComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
			okfunction: '@',
		},
		bindToController: true
	};
};

export default RISkipLotComponent;