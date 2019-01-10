// LINT_TAG 9A020D7AAD8D4D76ED9EF6B9B276DDB83EBA612D61667A6CAFCA5FA0FD136087
'use strict';
import template from './sampleMethodList.html!text';
import controller from './sampleMethodList.controller';

let sampleMethodListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodListComponent;
