// LINT_TAG B740DD2DAF8FF6CED8C874D583FC4B35711FF521CA8554D5899A3D1A8CEB8A93
'use strict';
import template from './sourceCodeQuery.html!text';
import controller from './sourceCodeQuery.controller';

let sourceCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCodeQueryComponent;
