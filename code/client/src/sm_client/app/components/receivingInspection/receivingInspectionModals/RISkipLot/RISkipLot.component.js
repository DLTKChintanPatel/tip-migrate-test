// LINT_TAG 53920F26D672FED62DDB403DD9697EE2888C0F1E764B1E251C0603DA12F42A6A
'use strict';
import template from './RISkipLot.html-modified.js';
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