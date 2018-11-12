// LINT_TAG B087F08BE63BFB966352B976CB934F300A2E5F2C9F232612C5DB50E36FC76920
'use strict';
import template from './RIInitiation.html!text';
import controller from './RIInitiation.controller';

let RIInitiationComponent = function(){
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

export default RIInitiationComponent;
