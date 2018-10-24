// LINT_TAG B88CB103732CCB07061041433E061DD61DD70C7F27017806652489D9FCF2231B
'use strict';
import template from './partGroupQuery.html!text';
import controller from './partGroupQuery.controller';

let partGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupQueryComponent;
