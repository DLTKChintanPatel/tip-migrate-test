'use strict';
import template from './ncDisposition.html!text';
import controller from './ncDisposition.controller';

let ncDispositionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncDispositionComponent;