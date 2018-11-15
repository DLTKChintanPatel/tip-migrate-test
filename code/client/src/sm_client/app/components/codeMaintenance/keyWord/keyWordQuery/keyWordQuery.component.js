// LINT_TAG A335124B1E4DBD80093973B9BC5293B3AE74EA5120AC4557433AAAA2216F7702
'use strict';
import template from './keyWordQuery.html!text';
import controller from './keyWordQuery.controller';

let keyWordQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordQueryComponent;
