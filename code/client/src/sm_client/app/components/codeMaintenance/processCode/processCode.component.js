// LINT_TAG 43CB7AC6BD734377A5A115CC5F3D2A1C48DEF8FEF9E9A71E989AEB9F88E0FD34
'use strict';
import template from './processCode.html!text';
import controller from './processCode.controller';

let processCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default processCodeComponent;